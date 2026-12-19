import { expect, test } from 'bun:test'

import { createChatCompletionsProvider } from './chat-completions-provider'

test('sends the system prompt and conversation to a chat-completions endpoint', async () => {
  let request: { model: string; max_tokens: number; messages: unknown[] } | undefined
  const provider = createChatCompletionsProvider({
    apiKey: 'test-key',
    apiUrl: 'https://ai.example.test/v1/chat/completions',
    model: 'test-model',
    requestTimeoutMs: 1_000,
    systemPrompt: 'Ты консультант NIKASS.',
    fetchImpl: async (_input, init) => {
      request = JSON.parse(String(init?.body)) as typeof request
      return new Response(JSON.stringify({ choices: [{ message: { content: 'Подберу решение.' } }] }), { status: 200 })
    },
  })

  await expect(provider.respond([{ role: 'user', content: 'Нужна станция для дома.' }])).resolves.toBe('Подберу решение.')
  expect(request).toEqual({
    model: 'test-model',
    max_tokens: 1024,
    messages: [
      { role: 'system', content: 'Ты консультант NIKASS.' },
      { role: 'user', content: 'Нужна станция для дома.' },
    ],
  })
})

test('retries a truncated response and never exposes the incomplete text', async () => {
  const budgets: number[] = []
  const provider = createChatCompletionsProvider({
    apiKey: 'test-key', apiUrl: 'https://ai.example.test/v1/chat/completions', model: 'test-model',
    requestTimeoutMs: 1_000, systemPrompt: 'Консультант',
    fetchImpl: async (_input, init) => {
      budgets.push(JSON.parse(String(init?.body)).max_tokens)
      return Response.json({ choices: [{ finish_reason: budgets.length === 1 ? 'length' : 'stop', message: { content: budgets.length === 1 ? 'Обрезанный' : 'Полный ответ.' } }] })
    },
  })
  await expect(provider.respond([{ role: 'user', content: 'Помогите' }])).resolves.toBe('Полный ответ.')
  expect(budgets).toEqual([1024, 2048])
})

test('fails safely if the retry is also truncated', async () => {
  let calls = 0
  const provider = createChatCompletionsProvider({
    apiKey: 'test-key', apiUrl: 'https://ai.example.test/v1/chat/completions', model: 'test-model',
    requestTimeoutMs: 1_000, systemPrompt: 'Консультант',
    fetchImpl: async () => { calls++; return Response.json({ choices: [{ finish_reason: 'length', message: { content: 'Часть ответа' } }] }) },
  })
  await expect(provider.respond([{ role: 'user', content: 'Помогите' }])).rejects.toMatchObject({ kind: 'invalid_response' })
  expect(calls).toBe(2)
})

test('retries a truncated tool call before parsing its incomplete arguments', async () => {
  let calls = 0
  const provider = createChatCompletionsProvider({
    apiKey: 'test-key', apiUrl: 'https://ai.example.test/v1/chat/completions', model: 'test-model',
    requestTimeoutMs: 1_000, systemPrompt: 'Консультант',
    fetchImpl: async () => {
      calls++
      if (calls === 1) return Response.json({ choices: [{ finish_reason: 'length', message: { tool_calls: [{ id: 'partial', function: { name: 'calculate_energy_budget', arguments: '{' } }] } }] })
      if (calls === 2) return Response.json({ choices: [{ finish_reason: 'tool_calls', message: { tool_calls: [{ id: 'complete', type: 'function', function: { name: 'calculate_energy_budget', arguments: JSON.stringify({ stationCapacityWh: 5120, systemType: 'home_ess', devices: [{ name: 'нагрузка', powerW: 200, hours: 12 }] }) } }] } }] })
      return Response.json({ choices: [{ finish_reason: 'stop', message: { content: 'Расчёт готов.' } }] })
    },
  })
  await expect(provider.respond([{ role: 'user', content: 'Рассчитайте ESS' }], { useEnergyTool: true })).resolves.toBe('Расчёт готов.')
  expect(calls).toBe(3)
})

test('offers the energy calculator only for a routed energy question and uses its result', async () => {
  const requests: Array<Record<string, unknown>> = []
  const provider = createChatCompletionsProvider({
    apiKey: 'test-key',
    apiUrl: 'https://ai.example.test/v1/chat/completions',
    model: 'test-model',
    requestTimeoutMs: 1_000,
    systemPrompt: 'Ты консультант NIKASS.',
    fetchImpl: async (_input, init) => {
      const body = JSON.parse(String(init?.body)) as Record<string, unknown>
      requests.push(body)
      if (requests.length === 1) {
        return new Response(JSON.stringify({
          choices: [{
            message: {
              role: 'assistant',
              content: null,
              tool_calls: [{
                id: 'call_energy',
                type: 'function',
                function: {
                  name: 'calculate_energy_budget',
                  arguments: JSON.stringify({
                    stationCapacityWh: 205,
                    stationMaxOutputW: 300,
                    devices: [{ name: 'телевизор', powerW: 65 }],
                  }),
                },
              }],
            },
          }],
        }), { status: 200 })
      }
      return new Response(JSON.stringify({ choices: [{ message: { content: 'Хватит примерно на 2,3 часа.' } }] }), { status: 200 })
    },
  })

  await expect(provider.respond(
    [{ role: 'user', content: 'На сколько хватит станции 205 Wh для телевизора 65 Вт?' }],
    { useEnergyTool: true },
  )).resolves.toBe('Хватит примерно на 2,3 часа.')

  expect(requests[0]?.tools).toBeArray()
  expect(requests[0]?.tool_choice).toBe('auto')
  expect(requests[0]?.parallel_tool_calls).toBe(false)
  expect(requests[1]?.tools).toBeUndefined()
  expect((requests[1]?.messages as Array<{ role: string }>).at(-1)?.role).toBe('tool')
  expect((requests[1]?.messages as Array<{ role: string; content?: string }>).at(-1)?.content).toContain('runtimeHours')
  expect((requests[1]?.messages as Array<{ role: string; content?: string }>).at(-1)?.content).toContain('"fits":null')
})

test('sends audio to the Cloud.ru Whisper transcription endpoint', async () => {
  let request: { url: string; body: FormData } | undefined
  const provider = createChatCompletionsProvider({
    apiKey: 'test-key',
    apiUrl: 'https://foundation-models.api.cloud.ru/v1/chat/completions',
    model: 'deepseek-ai/DeepSeek-V4-Pro',
    requestTimeoutMs: 1_000,
    systemPrompt: 'Ты консультант NIKASS.',
    fetchImpl: async (input, init) => {
      request = { url: String(input), body: init?.body as FormData }
      return new Response('Подберите станцию для дачи.', { status: 200 })
    },
  })

  await expect(provider.transcribe(new File(['подскажи'], 'voice.webm', { type: 'audio/webm' })))
    .resolves.toBe('Подберите станцию для дачи.')
  expect(request?.url).toBe('https://foundation-models.api.cloud.ru/v1/audio/transcriptions')
  expect(request?.body.get('model')).toBe('openai/whisper-large-v3')
  expect(request?.body.get('response_format')).toBe('text')
  expect(request?.body.get('temperature')).toBe('0.5')
  expect(request?.body.get('language')).toBe('ru')
  expect(request?.body.get('file')).toBeInstanceOf(File)
})

test('extracts text from a JSON transcription response', async () => {
  const provider = createChatCompletionsProvider({
    apiKey: 'test-key',
    apiUrl: 'https://foundation-models.api.cloud.ru/v1/chat/completions',
    model: 'deepseek-ai/DeepSeek-V4-Pro',
    requestTimeoutMs: 1_000,
    systemPrompt: 'Ты консультант NIKASS.',
    fetchImpl: async () => new Response(JSON.stringify({ text: ' Хуй...', usage: { type: 'duration', seconds: 3 } }), { status: 200 }),
  })

  await expect(provider.transcribe(new File(['audio'], 'voice.wav', { type: 'audio/wav' }))).resolves.toBe('Хуй...')
})

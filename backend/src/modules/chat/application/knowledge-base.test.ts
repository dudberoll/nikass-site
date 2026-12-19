import { expect, test } from 'bun:test'

import { buildChatSystemPrompt } from './knowledge-base'

test('builds a grounded prompt with the energy formula and anti-guessing rules', () => {
  const prompt = buildChatSystemPrompt('Основной тон: дружелюбный.')

  expect(prompt).toContain('Основной тон: дружелюбный.')
  expect(prompt).toContain('требуемые Wh = сумма')
  expect(prompt).toContain('Не выдумывай характеристики')
  expect(prompt).toContain('два телефона по 15 Вт')
  expect(prompt).toContain('[Название товара](/catalog/точный-slug)')
  expect(prompt).toContain('/catalog/portativnaya-zaryadnaya-stantsiya-150-vt-48000-mah')
})

test('includes website payment, delivery and return terms with their conditions', () => {
  const prompt = buildChatSystemPrompt('')

  for (const term of [
    '/payment-and-delivery', 'Visa, MasterCard и Мир', 'СБП', 'если СДЭК поддерживает',
    'закрывающие документы', 'со склада в Москве', 'на следующий рабочий день',
    'Стоимость доставки рассчитывается автоматически на странице оформления заказа', 'После оформления заказа её также можно уточнить у менеджера', 'не входит в онлайн-оплату товаров',
    '/return-policy', 'в течение 7 дней с момента получения', 'полный комплект',
    'предварительного согласования', 'номер заказа и причину обращения',
    'доставку оплачивает покупатель', 'доставку оплачивает продавец',
    'не позднее 10 дней со дня предъявления соответствующего требования',
    'Не обещай', 'не принимает обращения',
  ]) expect(prompt).toContain(term)
})

test('grounds home ESS selection in all three models and the shared product card', () => {
  const prompt = buildChatSystemPrompt('')
  for (const fact of [
    'YG2.5-3.5: батарея LiFePO4 2560 Wh', 'YG5-6.2: 5120 Wh и 6200 W',
    'YG10-6.2: 10240 Wh и 6200 W', '/catalog/sistema-hraneniya-energii-ess-10-240-vt-ch-6-2-kvt',
    'пусковые параметры', 'home_ess', 'условный общий запас', 'назови конкретную модель',
  ]) expect(prompt).toContain(fact)
})

test('allows a clearly conditional product example before clarifying the customer’s needs', () => {
  const prompt = buildChatSystemPrompt('')
  expect(prompt).toContain('предварительный пример')
  expect(prompt).toContain('условный сценарий')
  expect(prompt).toContain('карточку даже до завершения уточнений')
  expect(prompt).toContain('не подтверждай совместимость')
  expect(prompt).not.toContain('На этапе уточнений не добавляй ссылки на товары')
})

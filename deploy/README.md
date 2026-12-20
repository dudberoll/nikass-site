# NIKASS: сайт на Beget VPS

## Уведомления Авито — 2026-12-20

Отдельная служба `avito-telegram.service` на текущем VPS получает сообщения Авито
через HTTPS и отправляет их прежним ботом в личный Telegram-чат владельца. Она
включена при запуске системы и автоматически перезапускается при сбое. Исходники
также находятся на Mac в `/Users/dudberoll/prj/авито/`: прежняя служба
`ru.local.avito-telegram` на Mac остановлена и отключена от автозапуска.

Служба работает от отдельного системного пользователя; закрытые настройки,
идентификатор чата, путь webhook и SQLite-очередь хранятся в
`/var/lib/avito-telegram` с ограниченным доступом. База содержит историю
уведомлений, поэтому её резервные копии требуют защиты персональных данных.
Секретный адрес webhook и ключи не записывать в документацию и логи.
Nginx передаёт `/avito-webhook/` на локальный порт `18765` через
`/etc/nginx/snippets/avito-webhook.conf`, подключённый в доменном vhost
`/etc/nginx/sites-available/nikass-domain-preview`; при замене vhost нужно
сохранить это подключение и отключённое журналирование адресов webhook.
Состояние и журнал: `systemctl status avito-telegram` и
`journalctl -u avito-telegram`. После переноса тестовое уведомление доставлено
в личный чат, повторный запуск службы и готовность API проверены. Отдельное
реальное входящее сообщение Авито ещё не проверялось.

## Beget VPS: подготовка — 2026-12-19

После изменения DNS все шесть авторитетных NS Beget ответили адресом
`185.225.35.83` для обоих доменов; на публичных резолверах сохранялся старый
ответ в кэше. `certbot reconfigure` переключил `nikass.ru` на HTTP-01 webroot
`/var/www/html`: пробное продление с deploy hook успешно, таймер активен.
Проверены HTTPS, TLS 1.2, отказ TLS 1.3, главная, каталог, API и WooCommerce.

Первый production rebuild завершился ошибкой `EXDEV`: Astro пытался переместить
файлы из слоя контейнера на отдельный bind mount. В `cutover/domain.yml` команда
builder перед запуском указывает `/app/website/.astro` через символьную ссылку
на `/var/www/nikass/.astro`, чтобы временные файлы и releases находились на
одном монтировании. Повторная сборка опубликована, desired и published revision
совпадают. При пересоздании builder сохранять этот override.

По решению владельца переключение идёт без остановки старого магазина и без
повторной синхронизации: оба сервера временно работают с разными копиями БД.
На новом VPS включены открытый доменный vhost, API и website-builder (он также
выполняет фоновые задачи); домен всё ещё указывает на старый VPS. Проверены
главная, каталог, API и WooCommerce через `--resolve`, TLS 1.2 и отказ TLS 1.3.
Новый builder запустил сборку; её завершение следует проверить после DNS.
Заказы и другие изменения на старом сервере после снимка в новую БД не попадут;
владелец проверит их самостоятельно. После DNS-переключения проверить платежи,
уведомления, публикацию каталога и настроить HTTP-01 автопродление сертификата.

Свежая копия действующей БД сохранена на новом VPS как
`/srv/nikass/backups/precutover-e527825-20261219191518.dump` и восстановлена в
`nikass_snapshot_e527825`; штатный deploy-скрипт проверил миграции, роль и
администратора. На момент проверки было 20 записей оформления без ожидающих или
создающихся платежей. Настройки `/srv/nikass/cutover/e527825.env`,
`runtime.e527825.env` и `production.yml` подготовлены и включены на новом VPS.
Владелец отказался от повторной синхронизации: изменения, возникшие на старом
сервере после снимка, на новый сервер не попадут.

Проверка Telegram: сохранённый адрес группы устарел, и две тестовые отправки
по нему отклонены Telegram с HTTP 400. Бот `@nikass_orders_bot` является
администратором группы «Nikass.ru сайт»; Telegram принял тестовое сообщение в
неё. Адрес группы обновлён в подготовленных настройках нового сервера.
В старой базе числятся семь завершившихся ошибкой задач уведомлений: шесть по
заявкам о поступлении и одна по подтверждённому оплаченному заказу. Не
переотправлять их автоматически без согласования с владельцем.

На новом VPS сертификат Let's Encrypt для `nikass.ru` и `www.nikass.ru`
действителен до 2027-03-19. Закрытый доменный vhost включён для проверки через
`curl --resolve`, DNS не переключён. Проверены TLS 1.2, отказ TLS 1.3, сертификат,
главная, каталог, API и доступ к WooCommerce. На HTTP проверена выдача файла
ACME для webroot. Сертификат получен вручную через DNS-01: после переключения
настроить HTTP-01 и проверить пробное продление с reload Nginx.

Подготовка из `0b9c1e3`: собраны API и `nikass-website:0b9c1e3`, доменная
сборка в `releases/domain-0b9c1e3` используется закрытым vhost. В
`/srv/nikass/cutover/` сохранены неактивные боевые настройки и черновик
доменного Nginx. ЮKassa и бот Telegram проверены без платежа и уведомления;
AI в preview отвечает. Автопубликация запущена на отдельной preview-базе:
первая сборка опубликована, marker совпадает с БД. Preview override лежит в
`/srv/nikass/preview.yml`; открытым оставлен только marker для проверки сборки.
Позднее preview-builder переключён на скопированную базу; его образ также
запускает обработчики заказов. Временная параллельная работа старого VPS
согласована владельцем, который отказался от остановки старого магазина.

С действующего Beget перенесён закрытый снимок БД и восстановлен отдельно в
`nikass_migration_snapshot`: проверены миграции и 20 записей оформления. Снимок
устаревает, пока работает магазин; к нему не подключены обработчики. Перед
переключением нужны согласованная остановка старых обработчиков, повторная
проверка незавершённых оплат и безопасное переключение; владелец отказался от
дополнительной синхронизации. Не менять DNS до согласованного выполнения cutover.
На старом сервере файловое хранилище пусто; WooCommerce остаётся на своём хостинге.

На `185.225.35.83` подготовлен закрытый preview коммита `0b9c1e3`: сайт, API
и отдельная пустая PostgreSQL. Логин preview `tester`, пароль на Mac в
`~/.ssh/nikass-new-preview-access.txt`. Действующий домен не переключён.
Заказы и платежи выключены; builder выполняет расписание на отдельной preview-БД,
а финальный перенос данных ещё не выполнен. Каталог читается из WooCommerce.
При сборке часть изображений взята из кэша из-за ошибок 503 источника. Это не
готовый производственный релиз.

Установлены Docker и Compose из репозитория Ubuntu, Nginx и Certbot; создан
пользователь `deploy`, UFW разрешает 22, 80 и 443. IP-сертификат Let's Encrypt
действует до 2026-12-26, пробное продление прошло. Nginx принимает только TLS 1.2:
TLS 1.2 проверен, TLS 1.3 отклонён. Будущие HTTPS vhost не должны переопределять
это правило. Preview защищён паролем и отдаёт `X-Robots-Tag: noindex, nofollow`.

## Yandex VPS: изолированный preview — 2026-12-19

На `153.51.35.227` подготовлен закрытый preview NIKASS из отправленного
`origin/main` коммита `ecbb18d470e0afc60d83c3f4b9d50ad56d09d490`. SSH:
`ssh -i ~/.ssh/nikass-yandex adminikass@153.51.35.227`; для сети с VPN может
понадобиться `ProxyCommand /usr/bin/nc -b en0 -G 8 %h %p`. Действующий домен
по-прежнему на Beget; WooCommerce остаётся на прежнем хостинге.

Preview `https://153.51.35.227/` закрыт Basic Auth; логин и пароль сохранены
на Mac в `~/.ssh/nikass-yandex-preview-access.txt`. IP-сертификат Let's Encrypt
действует до 2026-12-26; тест автоматического обновления Certbot прошёл. Статика собрана
однократно из опубликованного снимка каталога в `releases/preview`, поэтому её
содержимое не обновляется автоматически. API читает WooCommerce по существующему
API. На preview отдельная пустая PostgreSQL; заказы, YooKassa, email, AI, scheduler
и автоматический publisher выключены. Это не готовый производственный релиз.

Отдельно в `releases/main-ecbb18d470e0-configured` подготовлена статическая сборка
для домена из того же снимка каталога и текущих production-переменных website.
В `/srv/nikass/cutover/` лежат неактивные настройки с Beget; DATABASE_URL заранее
указывает на нового пользователя БД. Настройки содержат боевые секреты и не должны
попадать в вывод, репозиторий или работающий preview. Перед выпуском перепроверить
их актуальность и повторно снять каталог. Черновая сборка без production-переменных
в `releases/main-ecbb18d470e0` не предназначена для публикации.

В `/srv/nikass/backups/` есть первоначальный дамп PostgreSQL с Beget; его
восстановление проверено в отдельной временной базе. Он не включает WordPress и
устаревает, пока действующий магазин принимает заказы. Для завершения переноса
нужны свежая согласованная копия и проверка незавершённых оплат, безопасное
переключение обработчиков и домена, корректные боевые настройки, проверка TLS,
платежей и уведомлений, а также внешние резервные копии. Старый сервер и DNS не
менялись. На этапе подготовки роль `nikass_app` создана вручную после ошибки
прав доступа init-скрипта; миграции и повторный штатный `deploy-database.ts`
завершились успешно.

Проверка сети нового VPS: HTTPS к API YooKassa отвечает, но соединение с
`api.telegram.org` по IPv4 завершилось по тайм-ауту. Перед переключением нужно
найти работоспособный способ доставки уведомлений и проверить его: наличие
боевого токена само по себе не подтверждает доступность Telegram.

## DNS переключён, HTTPS продлевается автоматически — 2026-11-18

Владелец переключил A-записи `nikass.ru` и `www` на `141.133.198.25`.
Авторитетный `ns1.beget.com`, Cloudflare и Google возвращают новый VPS;
публичный запрос с VPS подтверждает HTTP 200 с Beget. MX остались на Beget,
AAAA-записей нет. Обычный запрос с проверочного Mac завершился таймаутом
до соединения; проверка с `curl --resolve` проходит с полной проверкой TLS.
Кэш DNS и сетевой путь отдельных клиентов могут обновляться отдельно.

На новом VPS выпущен независимый Let's Encrypt сертификат `nikass.ru`/`www`,
действует до **2027-02-16**. Оба доменных HTTPS vhost используют
`/etc/letsencrypt/live/nikass.ru/`. `snap.certbot.renew.timer` включён и активен;
deploy hook проверяет `nginx -t` и перезагружает Nginx. Команда
`certbot renew --cert-name nikass.ru --dry-run --no-random-sleep-on-renew --run-deploy-hooks`
завершилась успешно, включая HTTP-01 и deploy hook. Перенесённый ранее сертификат
из `/etc/nginx/ssl/nikass.ru/` больше не используется доменными vhost.

Главная, каталог, корзина, checkout, API наличия и marker отвечают 200 с проверкой
TLS; `www` перенаправляется на основной домен, WordPress отдаёт форму входа.
Автоматическая публикация синхронизирована. Новые заказы и платежи не создавались:
в новой БД по-прежнему 0 checkout attempts. История прежних оплат не импортирована.
Настройку URL уведомлений ЮKassa владелец подтвердил в чате; доставку уведомлений
и реальное оформление он проверяет самостоятельно. Cloud.ru не отключён.

Основной сайт открыт без Basic Auth. IP `https://141.133.198.25` остаётся закрытым
предварительным сайтом в `preview-site`; пароль хранится в защищённом локальном
файле, указанном ниже. Для актуальной версии использовать основной домен.

## Домен на новом Beget подготовлен — 2026-11-18

На Friendly Silva `141.133.198.25` подготовлены HTTPS для `nikass.ru` и `www`,
редирект `www` на основной домен, API и WordPress `/wp-admin/`. DNS остаётся
на Cloud.ru `194.113.34.112`; MX/TXT не менялись. Проверки выполнялись через
`curl --resolve`, без переключения публичного трафика.

Доменный vhost `/etc/nginx/sites-available/nikass-domain` использует
`nginx-domain.conf.example`, но сертификат пока читается из
`/etc/nginx/ssl/nikass.ru/`. Действующий сертификат перенесён с Cloud.ru по SSH,
покрывает оба имени и истекает **2027-02-02**. После согласованного переключения
DNS выпустить независимый сертификат на Beget через существующий Certbot:

```bash
certbot certonly --webroot -w /var/www/html --cert-name nikass.ru -d nikass.ru -d www.nikass.ru --non-interactive --agree-tos
```

Затем заменить пути сертификата в доменном vhost на
`/etc/letsencrypt/live/nikass.ru/`, выполнить `nginx -t`, reload и
`certbot renew --cert-name nikass.ru --dry-run --no-random-sleep-on-renew`.
Автопродление доменного сертификата на новом VPS пока не подтверждено.

На сервере `beget-domain.compose.yml` сохранён как `/srv/nikass/domain.yml`.
Все Compose-команды нового VPS теперь требуют трёх файлов:
`--env-file .env --env-file release.env -f compose.yml -f preview.yml -f domain.yml`.
Имена домена внутри API, scheduler и builder направлены через `host-gateway`
на Nginx этого VPS. Это позволяет читать WooCommerce и проверять marker новой
публикации независимо от публичного DNS; сам WordPress остаётся на `87.236.16.43`.

`PUBLIC_API_URL`, `WEBAPP_ORIGIN`, публичный URL storage и
`YOO_KASSA_RETURN_URL` используют `https://nikass.ru` (возврат — `/checkout`).
CORS разрешает основной домен и закрытый IP-preview. Store/REST endpoints
WooCommerce используют основной домен. Адрес уведомлений ЮKassa —
`https://nikass.ru/api/orders/payment/webhook`; настройки кабинета провайдера
не изменялись, доставку уведомлений без платежа не проверяли.

После смены build-origin выполнена новая сборка из приложения `1bb2973`.
`current` обслуживает доменную версию, автоматическая публикация включена.
IP-preview закреплён в `/var/www/nikass/preview-site`, остаётся под Basic Auth
и не обновляется publisher. При будущих публикациях сохранять оба vhost и
три Compose-файла; старый `deploy.sh` не учитывает эту конфигурацию.

Проверено на новом VPS: TLS, 61 страница, 20 статей, 176 изображений, origin API
в HTML, API наличия, CORS preflight и форма WordPress. Магазин ЮKassa отвечает
`enabled`, `test=false` на чтение `/v3/me`; в новой БД нет checkout attempts.
Заказы и платежи не создавались. Перед DNS остаются сверка прежних оплат/данных,
проверка URL уведомлений в кабинете ЮKassa и решение владельца о переключении.

## Новый Beget VPS: предварительное развёртывание — 2026-11-17

Friendly Silva: `141.133.198.25`, Ubuntu 26.04 LTS, x86_64, 2 ГБ RAM и 2 ГБ swap.
Домен `nikass.ru` остаётся на Cloud.ru; DNS, почта и старый WordPress не изменяются.
Предварительный сайт — `https://141.133.198.25`, под Basic Auth и с `X-Robots-Tag: noindex, nofollow`.
Данные входа хранятся только в защищённом локальном файле `~/.ssh/nikass-beget-preview-access.txt`.
SSH: `ssh -F deploy/beget-ssh.conf nikass-beget-vps`. Root-доступ не отключён; основной
пользователь развёртывания — `deploy`, с существующим ключом Mac и доступом Docker.

Docker CE/Compose установлены из официального репозитория Docker; Nginx и firewall —
через `server-setup.sh`. HTTPS на IP выпущен через `setup-site.sh` и Certbot Snap 5.10;
тест продления сертификата прошёл. Открыты 22/80/443, API опубликован только на
`127.0.0.1:8080`. Данные и релизы имеют ту же структуру, что на Cloud.ru:
`/srv/nikass`, `/var/www/nikass/releases` и атомарная ссылка `current`.

Это новая база PostgreSQL, без импорта истории Cloud.ru или локальных оплат.
Перед окончательным переключением домена отдельно сверить незавершённые оплаты
в прежних базах. Во время развёртывания новые заказы и платежи не создаются.
Начальная резервная копия — `/srv/nikass/backups/initial-deployment.dump`.

На сервере `beget-preview.compose.yml` хранится как `/srv/nikass/preview.yml`.
На этапе IP-preview Compose-команды запускались из `/srv/nikass` с аргументами:
`--env-file .env --env-file release.env -f compose.yml -f preview.yml`.
API, scheduler и website-builder используют один release tag из `release.env`;
полный SHA исходников и проверенный релиз записываются в `deployment-info.txt`.
Первоначально `website.env` и runtime использовали HTTPS-origin IP для preview; WooCommerce
остаётся на `https://nikass.ru/wp-json`. Реквизиты ЮKassa — актуальные боевые,
проверялись только чтением `/v3/me`, а return URL указывал на IP `/checkout`.

Override размещает Astro cache на том же filesystem, что и результат сборки:
`/app/website/.astro` указывает на `/var/www/nikass/.astro`; ссылка
`/var/www/nikass/node_modules` внутри builder ведёт на `/app/node_modules`.
Это необходимо для `rename` prerender assets без EXDEV и разрешения зависимостей
сгенерированного SSR-кода. Каталоги находятся выше публичного `current` и не раздаются.
Публичный `/catalog-revision.txt` освобождён от Basic Auth только для проверки публикации.

Подготовка доменных URL описана выше; согласованная сверка данных и переключение
DNS ещё не выполнены. Cloud.ru сохраняется рабочим до отдельного решения владельца.

## Актуальный VPS Cloud.ru — 2026-11-04

Основной домен `https://nikass.ru`, `www` перенаправляется на него. VPS —
`194.113.34.112`, SSH — `ssh -F deploy/cloud-ru-ssh.conf nikass-cloud-vps`.
На том же VPS работает NailsProfi: его vhost, файлы и сертификат не изменяем.
Все действия выполняются существующим пользователем `nikass`; Docker запускается
через `sudo -n docker`. Пользователь `deploy` не создаётся, права SSH/Docker не расширяются.
Приведённые ниже старые команды Beget с `deploy@93.188.186.9` относятся к прежнему серверу;
`deploy.sh` рассчитан на этот прежний доступ и сейчас для Cloud.ru не используется.

Профиль NIKASS: Astro-статика в `/var/www/nikass/releases/<release>`, атомарная ссылка
`/var/www/nikass/current`, Compose-проект `nikass` в `/srv/nikass`, PostgreSQL 18,
API на `127.0.0.1:8080` и scheduler. Соседний сайт использует свой каталог.
`/srv/nikass/.env` и `runtime.env` имеют права `600`; ключи интеграций берутся из
актуального локального `backend/.env`, пароли новой БД и JWT создаются отдельно.
Первичный администратор — `shop@nikass.ru`; его случайный пароль доступен только
оператору в защищённом `.env` на VPS. База создаётся с нуля; данные старого VPS
не импортируются и старый VPS не очищается.

**WooCommerce и онлайн-оплата не используются.** На сервере задаются
`CATALOG_PROVIDER=snapshot`, `ORDERS_ENABLED=false`, `YOO_KASSA_ENABLED=false`,
`YOO_KASSA_FULFILLMENT_MODE=disabled`; переменные `WOOCOMMERCE_*` и старые
платёжные ключи не передаются runtime. Данные для сайта, API наличия и проверки
заявок на поступление общие: `packages/contracts/src/catalog-snapshot.ts`.
Правки цен/наличия публикуются новой сборкой backend и сайта. Заказ у менеджера
открывает прямые телефонные ссылки и мессенджеры. Заявки на поступление по-прежнему
проходят через PostgreSQL/outbox и Telegram; тестовые уведомления без запроса не отправлять.
После применения `nginx-domain.conf.example` вход и ресурсы WordPress направляются
на старый хостинг Beget с проверкой TLS-сертификата `beget.com`. Адрес админки —
`/wp-admin/`; каталог витрины по-прежнему берётся из локального снимка.

Порядок следующей публикации через текущий SSH-профиль:

1. Проверить чистую, отправленную в `origin/main` ветку `main`; сохранить тег
   `<UTC-время>-<12 символов commit>` для образа и каталога статики.
2. Локально выполнить проверки backend/website и собрать образ:
   `docker buildx build --platform linux/amd64 --load -f backend/Dockerfile -t nikass-api:<release> .`.
3. Передать образ через `docker save | gzip -1 | ssh ... 'sudo -n docker load'`.
   Все команды Compose выполняются в `/srv/nikass` с `APP_IMAGE_TAG=<release>`:
   `sudo -n env APP_IMAGE_TAG=<release> docker compose --env-file .env -f compose.yml ...`.
4. Запустить `up -d --wait db`, затем `run --rm --no-deps --interactive=false
   -e ADMIN_SEED_EMAIL= -e ADMIN_SEED_PASSWORD= migrate bun scripts/deploy-database.ts`
   (для уже созданной БД), затем `up -d --force-recreate api scheduler`.
   Проверить `http://127.0.0.1:8080/health/ready` через SSH.
5. Собрать сайт с `PUBLIC_API_URL=https://nikass.ru`, `PUBLIC_TEST_MODE=false`,
   `CATALOG_DEMO_DISCOUNTED=false`, HTTPS-адресами политики и условий.
   Передать `website/dist/` через rsync в новый каталог релиза и атомарно
   переключить `current`; записать тег в `/srv/nikass/release.env`.
6. Проверить HTTPS обоих доменов, каталог, наличие, запрет онлайн-заказов и
   работоспособность NailsProfi. При откате вернуть прежний тег API/scheduler
   и прежнюю ссылку `current`; БД автоматически не откатывать.

Сертификат `nikass.ru` / `www.nikass.ru` выпускается отдельно от NailsProfi:
`sudo certbot certonly --webroot -w /var/www/html --cert-name nikass.ru
-d nikass.ru -d www.nikass.ru --non-interactive --agree-tos`.
HTTP-01 открыт только в `/.well-known/acme-challenge/`; прочий HTTP ведёт на HTTPS.
За продление отвечает `snap.certbot.renew.timer`, hook
`/etc/letsencrypt/renewal-hooks/deploy/nikass-nginx.sh` проверяет и перезагружает Nginx.
Проверка: `sudo certbot renew --cert-name nikass.ru --dry-run`.

### Проверка опубликованного релиза

Релиз `20261104125652-6e02a9c11db0` опубликован 2026-11-04 из чистого,
отправленного в `origin/main` коммита `6e02a9c`. Применены 9 штатных миграций.
Главная, каталог, контакты, политика и чат отвечают 200; HTTP и `www` ведут на
основной HTTPS-домен. Внешняя TLS-проверка и TLS 1.2/1.3 проходят. API возвращает
наличие 53 товаров из локального снимка, корректный запрос создания заказа
отклоняется с 503, AI-консультант ответил 200 с новым ключом. В браузере проверены
карточка и четыре прямых контакта менеджера; ошибок консоли и битых загруженных
изображений нет. Конфигурация NailsProfi не изменилась, его HTTPS отвечает 200.

Сертификат действителен до **2027-02-02**. Таймер продления включён и активен,
HTTP-01 на обоих доменах доступен извне. `certbot renew --cert-name nikass.ru
--dry-run` не подтвердил продление: staging CA сначала вернул DNS query timeout,
повтор без случайной задержки — `rateLimited / Service busy; retry later`.
После восстановления тестового сервиса повторить команду с
`--no-random-sleep-on-renew`; успешный dry-run пока не зафиксирован.
Реальные заявки в Telegram при проверке не отправлялись.

## Восстановление WooCommerce — подготовлено 2026-11-17

Этот раздел описывает восстановленный выпуск; текущий опубликованный на Cloud.ru manager-only релиз не переключается автоматически при изменении репозитория. Новый Beget VPS развёрнут отдельно, как описано выше. Заказы, платежи, заявки и уведомления для проверки не отправлять: проверены только каталог, статьи, изображения, добавление в корзину и изменение количества.

Перед выпуском сверить чистую `main`, `origin/main` и действующий релиз. Применить миграцию `website_publication` штатным `migrate`-сервисом до старта обновлённых процессов. Настройки API и scheduler: `CATALOG_PROVIDER=woocommerce`, HTTPS `WOOCOMMERCE_PRODUCTS_ENDPOINT=https://nikass.ru/wp-json/wc/v3/products`, существующие ключи, `WOOCOMMERCE_STORE_ENDPOINT=https://nikass.ru/wp-json/wc/store/v1`. Включение существующего checkout требует `ORDERS_ENABLED=true`, `YOO_KASSA_ENABLED=true`, `YOO_KASSA_FULFILLMENT_MODE=woocommerce` и проверенных реквизитов/настроек чеков из `docs/ORDERS.md`. Их наличие не означает успешной контрольной покупки — её проводит владелец.

Website собирается с доступом к обновлённому backend; локальный снимок больше не подставляется при ошибке. Порядок: миграция → backend → первая ручная сборка/публикация → builder. Сохранить прежний API image и `current` до ручной проверки владельцем.

Для автоматических обновлений дополнительно собрать отдельный образ:

```bash
docker buildx build --platform linux/amd64 --load -f deploy/website-builder.Dockerfile --build-arg SOURCE_REVISION=<полный-SHA-чистого-коммита> -t nikass-website:<release> .
```

Передать образ на VPS штатным `docker save | gzip | ssh ... docker load`. Скопировать `website.env.example` в `/srv/nikass/website.env`, сохранив публичные ключи карт из текущей конфигурации website. Builder использует runtime.env для БД и WooCommerce; ключи никогда не попадают в статический DTO и браузерный bundle. Только builder получает `WEBSITE_PUBLISH_ROOT`, остальные процессы не должны иметь эту переменную. Никакого Docker socket или SSH-доступа контейнеру не требуется.

Сборщик запускает Astro с `NODE_ENV=production`, чтобы React собирался в режиме публикации.
Режим самого контейнера может оставаться `staging`.

UID 1000 внутри builder должен иметь права записи только в каталог NIKASS: `releases`, `.builds` и замену `current` в `/var/www/nikass`. Проверить фактических владельцев перед выдачей прав; каталог NailsProfi не затрагивать. В `runtime.env` не задавать `WEBSITE_SOURCE_REVISION`: точный SHA закреплён в образе. Запуск после доставки обновлённого compose и обоих env-файлов:

```bash
sudo -n docker compose --env-file .env --env-file release.env -f compose.yml --profile website up -d website-builder
```

Существующий scheduler продолжает outbox/платёжные задачи; повторный scheduler безопасен благодаря PostgreSQL job locks. Job `website:rebuild:reconcile` раз в минуту читает только публичные товары WooCommerce. Изменение DTO или SHA исходников записывает desired revision и outbox wake-up в одной транзакции. Reconcile запускает один дочерний build (не более пяти минут), не ждёт его внутри outbox и при следующем проходе принимает готовый marker. Потерянный запуск или прерванный build повторяется после шести минут. Готовая сборка переключается атомарно и проверяется по `https://nikass.ru/catalog-revision.txt`; при ошибке проверки возвращается прежняя ссылка. Отставшие сборки предыдущего SHA не публикуются. Обычно изменение видно после следующего polling, сборки и следующего reconcile; уже открытая вкладка получает новые цены после обновления страницы. Наличие продолжает обновляться отдельно через API.

Диагностика: логи `website-builder`, строка `website_publications` (desired/published/active revision, last_error), публичный marker. Последний рабочий сайт сохраняется при ошибке WooCommerce или сборки. Builder сохраняет три последних автоматических релиза и предыдущий активный релиз; каталоги ручных релизов не очищаются автоматически. При откате к прежнему коду сначала остановить только `website-builder`, затем вернуть прежние image и `current`; БД назад не откатывать.

## История прежнего развёртывания Beget


Этот вариант публикует Astro storefront, Bun API, PostgreSQL 18 и планировщик на одном VPS. С 2026-10-07 включён боевой магазин YooKassa и создание оплаченных заказов в WooCommerce. По запросу владельца витрина открыта на `https://nikass.ru` без пароля; YooKassa webhook проверяется backend через API YooKassa. Контрольную реальную покупку владелец проверяет самостоятельно.

Нужны VPS Beget с Ubuntu и установленными Docker/Compose (образ Docker), 2 ГБ RAM как минимум, публичный IPv4, SSH-ключ, WooCommerce REST/Store API, Shop ID и ключ YooKassa выбранного магазина. Certbot устанавливается из Snap, поскольку сертификаты Let's Encrypt для IP требуют версии 5.4+ и профиля `shortlived`; сертификат действует около шести дней и обновляется автоматически. Для оформления нужны реальные опубликованные HTTPS-адреса политики конфиденциальности и условий покупки. Без этих документов форма специально не отправляет персональные данные.

## SSH-доступ к текущему VPS

Подключение к Beget-серверу `93.188.186.9` с Mac:

```bash
ssh -i ~/.ssh/id_ed25519 root@93.188.186.9
```

## Доступ к новой VM Cloud.ru

Для подключения к VM `194.113.34.112` используйте проектный SSH-профиль:

```bash
ssh -F deploy/cloud-ru-ssh.conf nikass-cloud-vps
```

Профиль закрепляет проверенный ключ сервера, логин `nikass` и прямой маршрут через Wi-Fi
`en0`, который нужен при включённом VPN. Приватный ключ хранится отдельно от репозитория в
`~/.ssh/nikass-cloud-vps`. Сам профиль даёт SSH-доступ для администрирования; публикация сайтов
потребует отдельной настройки deploy-доступа и доменов.

Приватный ключ остаётся на Mac и в репозиторий не копируется. До запуска `server-setup.sh` подключайтесь как `root`; после него для обычной работы используйте `deploy@93.188.186.9`.

### Если VPN мешает подключению на Mac

7 октября 2026 года SSH зависал с `Connection timed out during banner exchange`, а HTTPS — с таймаутом TLS. Соединение шло через VPN-интерфейс `utun4`; напрямую через Wi-Fi `en0` оба подключения работали. В этом случае проверка SSH-ключа ещё не началась. Прежняя ошибка `Permission denied` была связана со склеившимися строками ключей в `authorized_keys` и исправлялась отдельно.

Проверьте прямое подключение, оставив VPN включённым:

```bash
ssh -i ~/.ssh/id_ed25519 \
  -o 'ProxyCommand=/usr/bin/nc -b en0 -G 8 %h %p' \
  -o BatchMode=yes -o ConnectTimeout=10 \
  deploy@93.188.186.9 'printf "SSH OK\n"'

curl --interface en0 --silent --show-error --output /dev/null \
  --write-out 'HTTPS=%{http_code}\n' --connect-timeout 5 --max-time 10 \
  https://93.188.186.9/
```

Ожидаемые результаты: `SSH OK` и `HTTPS=401` — сайт требует пароль. `en0` — активный Wi-Fi-интерфейс этого Mac; при другом подключении найдите имя интерфейса через `networksetup -listallhardwareports` и замените `en0` в командах. SSH остаётся зашифрованным, используется существующий ключ. Настройки VPN и сервера не меняются.

Для **полного деплоя** нужны прямые подключения SSH, `rsync` и финальной HTTPS-проверки. Из корня проекта вместо обычной команды публикации выполните блок ниже. Требования чистой, синхронизированной с GitHub ветки `main` сохраняются; временные обёртки удаляются при завершении. Проверки локального API через SSH-туннель идут обычным способом.

```bash
bash <<'DIRECT_DEPLOY'
set -Eeuo pipefail
deploy_net_tmp=$(mktemp -d /tmp/nikass-deploy-net.XXXXXX)
trap 'rm -f "$deploy_net_tmp/ssh" "$deploy_net_tmp/curl"; rmdir "$deploy_net_tmp"' EXIT

cat > "$deploy_net_tmp/ssh" <<'SSH_WRAPPER'
#!/bin/bash
exec /usr/bin/ssh -i "$HOME/.ssh/id_ed25519" \
  -o 'ProxyCommand=/usr/bin/nc -b en0 -G 8 %h %p' "$@"
SSH_WRAPPER

cat > "$deploy_net_tmp/curl" <<'CURL_WRAPPER'
#!/bin/bash
for arg in "$@"; do
  case "$arg" in
    https://93.188.186.9|https://93.188.186.9/*|https://nikass.ru|https://nikass.ru/*)
      exec /usr/bin/curl --interface en0 --resolve nikass.ru:443:93.188.186.9 "$@" ;;
  esac
done
exec /usr/bin/curl "$@"
CURL_WRAPPER

chmod 700 "$deploy_net_tmp/ssh" "$deploy_net_tmp/curl"
export PATH="$deploy_net_tmp:/opt/homebrew/bin:$HOME/.bun/bin:$PATH"
export RSYNC_RSH="\"$deploy_net_tmp/ssh\""
DEPLOY_HOST=93.188.186.9 \
SITE_URL=https://nikass.ru SITE_ACCESS=public \
PUBLIC_PRIVACY_URL=https://nikass.ru/privacy-policy \
./deploy/deploy.sh publish
DIRECT_DEPLOY
```

Этот способ проверен публикацией доменного релиза `20261007153551-4febe3f1a753`. `--resolve` обходит подмену DNS локальным VPN только для выбранного домена, с полной проверкой TLS. Если прямое подключение тоже не работает, проверьте состояние VPS в Beget и доступность SSH/HTTPS; таймаут сам по себе не доказывает проблему с ключом.

При обрыве передачи большого Docker-образа можно сохранить `docker save` в
временный файл, передать его через `rsync --partial --bwlimit=512` и выполнить
`docker load --input` на VPS. Затем повторите обычный деплой: он найдёт образ
среди образов `nikass-api`, сверит платформу, конфигурацию и слои, затем присвоит
ему тег нового релиза. Меняющийся ID сборочной метаинформации этому не мешает.
Временные архивы после успешной публикации удалите с компьютера и VPS.

## 1. Подготовка VPS

Из корня репозитория скопируйте скрипты на сервер и выполните подготовку. `DEPLOY_PUBLIC_KEY` — **публичный** SSH-ключ компьютера, с которого будете выкладывать сайт.

```bash
scp deploy/server-setup.sh root@VPS_IP:/root/nikass-server-setup.sh
ssh root@VPS_IP "DEPLOY_PUBLIC_KEY='ssh-ed25519 ВАШ_ПУБЛИЧНЫЙ_КЛЮЧ' bash /root/nikass-server-setup.sh"
ssh deploy@VPS_IP
```

Скрипт создаёт пользователя `deploy`, открывает только SSH/HTTP/HTTPS и сохраняет существующий вход root. `deploy` входит в группу `docker`, что даёт ему фактически права администратора VPS; используйте отдельный SSH-ключ и не передавайте его другим.

Скопируйте файлы конфигурации:

```bash
scp deploy/compose.yml deploy/init-app-role.sh deploy/nginx-site.conf.example deploy/setup-site.sh deploy/.env.example deploy/runtime.env.example deploy@VPS_IP:/srv/nikass/
ssh deploy@VPS_IP 'cp /srv/nikass/.env.example /srv/nikass/.env && cp /srv/nikass/runtime.env.example /srv/nikass/runtime.env && chmod 600 /srv/nikass/.env /srv/nikass/runtime.env'
```

На VPS заполните `/srv/nikass/.env` и `/srv/nikass/runtime.env`. Для `POSTGRES_PASSWORD` и `POSTGRES_APP_PASSWORD` создайте **разные** значения командой `openssl rand -hex 24`. Подставьте первое в `MIGRATION_DATABASE_URL`, второе — в `DATABASE_URL`; `JWT_SECRET` создайте командой `openssl rand -hex 32`. В runtime-конфигурации уже указаны IP VPS и WooCommerce API для `nikass.ru`; задайте WooCommerce ключи и YooKassa Shop ID/secret выбранного магазина и одноразовые `ADMIN_SEED_EMAIL`/`ADMIN_SEED_PASSWORD` для первого запуска БД. Пароль администратора не короче 12 символов. Не сохраняйте заполненные файлы в Git и не присылайте их в чат. API и scheduler получают только `runtime.env`, пароль владельца БД им недоступен.

WooCommerce Store API должен быть доступен извне, иметь российскую зону доставки и `free_shipping` с названием «СДЭК»; остальные требования описаны в [docs/ORDERS.md](../docs/ORDERS.md). YooKassa webhook задайте как `https://ДОМЕН/api/orders/payment/webhook`.

AI-чат включается в `runtime.env` только при наличии ключа провайдера (`AI_PROVIDER=chat-completions`, `AI_API_URL`, `AI_API_KEY`, `AI_MODEL`). Подсказки адресов включаются публичным `PUBLIC_YANDEX_SUGGEST_API_KEY` при запуске сборки; без него адрес можно ввести вручную. Отправка email в этом тестовом профиле отключена.

Для Beget AI Gateway задайте `AI_API_URL=https://api-llm.beget.com/v1/chat/completions`
и `AI_MODEL=gpt-6-luna`, а ключ Beget храните только в серверном `AI_API_KEY`.
Голосовое распознавание остаётся на Cloud.ru: сохраните его адрес в
`AI_TRANSCRIPTION_URL` и прежний ключ Cloud.ru в `AI_TRANSCRIPTION_API_KEY`.
Сначала публикуйте код, поддерживающий отдельный ключ распознавания, затем меняйте
runtime-конфигурацию и пересоздавайте API и scheduler командой ниже. При неудачном
переключении восстановите защищённую копию `runtime.env` и пересоздайте оба сервиса.

Telegram-уведомления о заказах и заявках на поступление отправляются только в чат
из `ORDER_TELEGRAM_CHAT_ID`. Для общей группы добавьте туда `@nikass_orders_bot`,
затем задайте **оба** значения `ORDER_TELEGRAM_BOT_TOKEN` и `ORDER_TELEGRAM_CHAT_ID`
в серверном `/srv/nikass/runtime.env`, используя уже настроенную группу из локального
`backend/.env`. При отсутствии любого значения API отвечает «Заявки пока недоступны».
`deploy.sh publish` проверяет оба значения до сборки и переключения релиза;
при отсутствии настройки сообщает её имя, не раскрывая значение.
Заявка содержит товар, вариант, SKU и контакт покупателя; менеджеры связываются с ним сами.
На VPS примените изменение к API и scheduler с текущим образом; обычный `restart`
не перечитывает `env_file`:

```bash
cd /srv/nikass
docker compose --env-file .env --env-file release.env -f compose.yml up -d --force-recreate api scheduler
```

Все участники выбранной группы видят уведомления, включая контакты из заявок на поступление.
Витрина использует обычные тексты оформления и подтверждения оплаты. Платёжный режим
задаётся отдельно на backend. Внутренние Telegram-уведомления о тестовых платежах
сохраняют пометку для менеджеров.

### Закрытая проверка боевого магазина по IP

Владелец активировал этот этап 2026-10-07: сначала проверить реальную оплату на
`https://93.188.186.9`, затем подключить домен и открыть сайт покупателям.
На VPS применены боевые Shop ID/ключ, проверенные через `/v3/me`, и настройки:

```env
YOO_KASSA_TEST_MODE=false
YOO_KASSA_FULFILLMENT_MODE=woocommerce
YOO_KASSA_TEST_FULFILLMENT_ENABLED=false
YOO_KASSA_RETURN_URL=https://93.188.186.9/checkout
YOO_KASSA_RECEIPT_VAT_CODE=7
```

Для включённых «Чеков от ЮKassa» владелец подтвердил НДС 5% (код `7`).
Платёж передаёт email покупателя и товарные позиции чека по серверному расчёту;
правила и ограничения описаны в [docs/ORDERS.md](../docs/ORDERS.md#yookassa-fiscal-receipts).

В боевом кабинете HTTP-уведомления направлены на
`https://93.188.186.9/api/orders/payment/webhook`; включены `payment.succeeded`,
`payment.waiting_for_capture` и `payment.canceled`. API и scheduler пересозданы
на существующем релизе `20261007011019-01fe3f471f76`; оба получают Telegram-настройки
группы менеджеров. `NODE_ENV=staging` и пароль на сайте сохранены: это закрытая
проверка с реальными списаниями, а не публичный production-релиз.

Проверено: API готов, `/v3/me` сообщает `enabled` и `test=false`, группа Telegram
доступна серверу, сайт отвечает 401 без пароля, webhook принимает запрос без пароля
и отклоняет некорректное тело с 400. Реальная покупка и создание оплаченного заказа
ещё не подтверждены. Контрольную оплату завершает владелец со своими данными;
после неё проверить заказ в WooCommerce и сообщение в Telegram.
Когда сайт переедет на домен, обновить `YOO_KASSA_RETURN_URL`, HTTP-уведомления,
`PUBLIC_API_URL`, CORS и HTTPS вместе. Адрес возврата должен совпадать с origin
оформления, чтобы браузер восстановил оплату.

## 2. HTTPS и пароль

После подготовки VPS запустите от root:

```bash
sudo SITE_IP=93.188.186.9 bash /srv/nikass/setup-site.sh
```

Certbot выпустит короткоживущий сертификат на IP, затем `htpasswd` попросит придумать пароль для пользователя `tester`. HTTP переводится на HTTPS, пароль запрашивается только по HTTPS. Автоматическое обновление обеспечивает таймер Certbot; проверьте `sudo certbot renew --dry-run`.

### Переход на nikass.ru

Применён 2026-10-07: релиз `20261007153551-4febe3f1a753`, DNS корня и `www`
указывают на VPS, пароль снят. Главная, checkout, каталог, availability и WooCommerce
Store API отвечают 200. `www` и прежний IP перенаправляются на основной домен.
Прежний webhook по IP сохранён; новая настройка кабинета ЮKassa подтверждена.
Резервная копия настроек: `/srv/nikass/domain-transition-backup-20261007`, доступна
только root. Временные DNS-проверки и файлы выпуска сертификата удалены.
HTTP-01 автопродление прошло проверку, таймер активен.

Домен витрины и API — `https://nikass.ru`; `www.nikass.ru` перенаправляется на него.
В DNS Beget изменяются только A-записи корня и `www` на `93.188.186.9`; MX, TXT
и почтовые поддомены сохраняются. Прежний WooCommerce остаётся на `87.236.16.43`.
Конфигурация `nginx-domain.conf.example` направляет туда `/wp-json`, админку,
страницу входа и WordPress-ресурсы с прежним Host и проверкой сертификата.
Это сохраняет текущие API-ключи, изображения, товары и заказы без переноса базы.
Не отключайте прежний хостинг. Если его IP меняется, обновите upstream Nginx.

301-редиректы со старых публичных адресов WordPress также заданы в
`nginx-domain.conf.example`. `deploy.sh publish` обновляет статику, но не меняет
конфигурацию Nginx. Для их включения перенесите эти правила в действующий
`/etc/nginx/sites-available/nikass`, затем проверьте `nginx -t` и только после
успешной проверки перезагрузите Nginx. Старые страницы и товары, у которых нет
прямой замены, ведут в ближайшую подходящую категорию или каталог.

Статические страницы публикуются как `.../маршрут/index.html`. В Nginx используйте
`try_files $uri $uri/index.html =404`, чтобы адреса без завершающего слеша,
которые указаны в canonical, sitemap и внутренних ссылках, открывались без лишнего
перехода.

На VPS вместе обновляются `CORS_ORIGINS`, `WEBAPP_ORIGIN`,
`PRIVATE_STORAGE_LOCAL_PUBLIC_URL` и `YOO_KASSA_RETURN_URL=https://nikass.ru/checkout`.
Боевые ключи, НДС 5% (`YOO_KASSA_RECEIPT_VAT_CODE=7`), WooCommerce и Telegram сохраняются.
В кабинете ЮKassa URL уведомлений — `https://nikass.ru/api/orders/payment/webhook`,
события — `payment.succeeded`, `payment.waiting_for_capture`, `payment.canceled`.
Старый webhook по IP сохраняется для уже созданных платежей.

Сертификат для `nikass.ru` и `www.nikass.ru` можно получить заранее через DNS-01;
после переключения DNS переведите его на автоматическое обновление HTTP-01:
`certbot reconfigure --cert-name nikass.ru --webroot -w /var/www/html --preferred-challenges http`.
Проверьте таймер `snap.certbot.renew.timer`. Применяйте Nginx только после `nginx -t`.
На время подготовки оставьте пароль, опубликуйте витрину с новым `PUBLIC_API_URL`,
проверьте HTTPS, каталог и API, затем снимите `auth_basic` только с витрины.
Пользовательская авторизация API и WooCommerce остаётся включённой.

Следующие публикации открытого сайта:

```bash
DEPLOY_HOST=93.188.186.9 SITE_URL=https://nikass.ru SITE_ACCESS=public \
PUBLIC_PRIVACY_URL=https://nikass.ru/privacy-policy ./deploy/deploy.sh publish
```

`SITE_ACCESS=protected` остаётся значением по умолчанию для закрытых проверок.
`NODE_ENV=staging` сохраняется из-за текущего filesystem storage; публичный домен
не включает отсутствующие загрузки и не меняет платёжный режим. Его перевод в
`production` требует отдельно подготовленного S3, а не отключения этой проверки.

## 3. Публикация

Публикуйте только после commit/push в `main`: скрипт требует чистый Git и точное совпадение с `origin/main`. Команда запускается на компьютере из корня проекта:

```bash
DEPLOY_HOST=93.188.186.9 \
SITE_URL=https://nikass.ru SITE_ACCESS=public \
PUBLIC_PRIVACY_URL=https://nikass.ru/privacy-policy \
./deploy/deploy.sh publish
```

Условия покупки открывают текущую страницу `/payment-and-delivery`, политика — `/privacy-policy`. Сборка backend выполняется локальным Docker для Linux amd64, образ передаётся по SSH, миграция проходит до переключения API, Astro собирается через SSH-туннель к API на VPS, статика переключается на новый каталог. При ошибке скрипт пытается восстановить предыдущую версию. Первое включение требует `ADMIN_SEED_*`; последующие публикации игнорируют эти значения при миграции. После первого успешного запуска удалите `ADMIN_SEED_EMAIL` и `ADMIN_SEED_PASSWORD` из `/srv/nikass/.env`.

Обычная публикация сохраняет серверные `.env`, `runtime.env`, HTTPS и текущий режим доступа сайта.
Если платформа, конфигурация и слои собранного API-образа совпадают с текущим,
скрипт использует существующий образ под новым тегом; изменённый образ передаёт
через gzip. Неизменённые файлы витрины связываются с предыдущим релизом через
`rsync --link-dest`, поэтому по сети передаются только изменения. Предыдущий
каталог остаётся доступным для отката.

```bash
DEPLOY_HOST=VPS_IP ./deploy/deploy.sh list
DEPLOY_HOST=VPS_IP ./deploy/deploy.sh rollback ИМЯ_ВЕРСИИ_ИЗ_LIST
```

Перед переключением статики скрипт выставляет на VPS права `755` для каталогов и `644` для публичных файлов. Это позволяет Nginx читать изображения даже после передачи с Mac: встроенный `openrsync` может игнорировать `--chmod`.

Миграция запускается без интерактивного stdin, чтобы Docker Compose не забирал следующие команды SSH-скрипта и обновление API/планировщика выполнялось после миграции.

Откат переключает API и статику, но **не откатывает миграции PostgreSQL**. Перед публикацией несовместимой миграции нужна отдельная резервная копия и план. Данные БД находятся в Docker volume `nikass_postgres_data`, загрузки — в `/srv/nikass/storage`; оба места требуют внешних резервных копий. Сервер также нуждается в обновлениях Ubuntu, Docker и мониторинге диска. Старые образы и релизы не удаляются автоматически.

После публикации проверьте доступ без пароля на домене, каталог, корзину, quote, переход на страницу YooKassa, возврат и отображение статуса платежа. Если форма сообщает об отсутствующих документах, проверьте `PUBLIC_PRIVACY_URL` при сборке. «Условия покупки» открывают страницу `/payment-and-delivery` на текущем сайте и не требуют отдельной настройки.

Проверки доменного релиза: backend/website typecheck, 4 проверки deploy-config и
4 теста checkout/restock прошли; сборка создала 46 страниц. Старые build-contracts
каталога не прошли: ожидают 9 карточек и товар 300 W, отсутствующий в текущей
выборке из 20 карточек. Прямая проверка подтвердила наличие всех 20 маршрутов
и соответствие актуальному API; старый тест требует отдельного обновления.

До изменения TLS внешняя проверка после переключения была частичной: все 6 авторитетных DNS-серверов,
Cloudflare и Google возвращают VPS; HTTP с компьютера отдаёт правильный redirect.
HTTPS из VPS работает, но с текущего Mac и встроенного браузера после переключения
наблюдается таймаут TLS. UFW разрешает 80/443, Fail2ban защищает только SSH.
Владелец подтвердил неполную загрузку через мобильный интернет без VPN.
Сравнительная проверка: имя `nikass.ru` на прежнем хостинге отвечает 200;
на VPS публичная страница полностью отдаётся через HTTPS по IP с `Host: nikass.ru`
(сертификат IP проверяется), но TLS с именем `nikass.ru` и `www` зависает до HTTP.
В трассировке входящее TLS-сообщение объявляет 1495–1509 байт, но до сервера
доходит лишь первый сегмент; точная причина потери не установлена. Пробные MSS 1024
и HTTP/2 не устранили зависание, оба изменения отменены. Требуется проверка маршрутов
и фильтрации на стороне провайдера. См. [официальное сообщение Beget о сбоях сети](https://beget.com/ru/news/2026/chto-proishodit-s-dostupnostyu-servisov-i-kak-vernut-stabilnuyu-rabotu).
Эти проверки не подтверждали публичный запуск. Настройки оплаты и DNS оставались
доменными; результат последующей проверки владельца приведён ниже.

2026-10-07 владелец разрешил отправку диагностики в Beget. Создано обращение
[№3055092](https://cp.beget.com/support/3055092), передано технической поддержке.
Проверка маршрутов ожидается; секреты и данные покупателей в обращение не включены.

По ответу поддержки и с разрешения владельца временно применён
`ssl_protocols TLSv1.2;` в блоке `http` файла `/etc/nginx/nginx.conf`.
Настройка охватывает основной домен, `www` и IP, включая первый SSL-сервер:
для выбора протокола до SNI недостаточно менять только доменный блок `server`.
`nginx -t` прошёл, Nginx перезагружен. Проверка из VPS подтверждает TLS 1.2,
действительный сертификат домена и шифр ECDHE-ECDSA-AES256-GCM-SHA384;
TLS 1.3 отклоняется. API `/health/ready` и WooCommerce Store API отвечают 200,
`www` перенаправляет на основной домен.

С Mac обычное, прямое через `en0` и принудительное TLS 1.2 соединения с доменом
по-прежнему заканчиваются таймаутом TLS; встроенный браузер тоже не загрузил сайт.
HTTPS по IP с `Host: nikass.ru` отдаёт полную страницу (200, 165975 байт).
После запроса проверить сайт с телефона владелец 2026-10-07 подтвердил:
«всё работает». TLS 1.2 оставлен как рабочая настройка; при следующих публикациях
сохраняйте `ssl_protocols TLSv1.2;` в глобальном блоке `http` Nginx.
Сбой с проверочного Mac не устранён, поэтому подтверждение относится к проверке
владельца, а не ко всем сетям. Настройки приложения, оплаты, DNS и сертификаты
при этой пробе не менялись; подтверждение загрузки не заменяет проверку оплаты.
Прежняя конфигурация сохранена в закрытой резервной копии
`/srv/nikass/domain-transition-backup-20261007/nginx-before-tls12.conf`.

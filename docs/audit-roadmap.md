# План улучшений по аудиту SerboTalk

## 02.12.2026 — выравнивание текста карточек

- [x] По центру рабочего поля выровнены сообщение о пустой очереди, дата следующего повторения, сербский пример и его перевод. [PR #214](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/214). Три компонентных и четыре браузерных сценария, ESLint и production build прошли.
- [x] 02.12.2026 [рабочий веб-деплой](https://vercel.com/suezerguts-projects/serbian-speaking-trainer/HVpdgMgNJChLJMuDeHR4eRS2DPHX) READY на `ee6b831`. `/app` и `/api/health` ответили 200. Четыре сценария RU/EN на опубликованном клиенте подтвердили центрирование на настольном и Android-макетах.
- [ ] Включить в согласованный выпуск Android. [Список Android](android-release-backlog.md).

## 02.12.2026 — оформление повторения слов по референсу

- [x] Обе стороны используют общий заголовок, счётчики и шкалу остатка. Кнопка раскрытия и цветные оценки расположены под полем, картотека доступна ниже. [PR #212](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/212). Прошли 382 компонентных теста, ESLint, typecheck, production build и 12 локальных сценариев RU/EN.
- [x] 02.12.2026 в 19:12 МСК [веб-деплой](https://vercel.com/suezerguts-projects/serbian-speaking-trainer/7MHW5HToMTxWiC9TabWx7jptcvxt) READY на `25083b1`. `/app` и `/api/health` ответили 200. Восемь сценариев на опубликованном JS с синтетическим API прошли в RU/EN на настольном и Android-макетах.
- [ ] Отдельный Android-релиз и ручная приёмка. [Список Android](android-release-backlog.md).

## 01.12.2026 — подсветка слова в сербском примере

- [x] Подсвечивается форма из подсказки в исходном сербском примере. Сохранены оба алфавита и знаки препинания.
- [x] [PR #208](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/208) влит. Web/API READY на `3795fe0`, миграция PostgreSQL и четыре браузерных сценария на опубликованном клиенте прошли. [Доказательства](word-cards-direct-review-2026-12-01.md#подсветка-слова-в-примере).
- [ ] Подписанный AAB и описание для Google Play.
- [ ] Публикация в Google Play и приёмка.

## 01.12.2026 — оформление ответа карточки

- [x] Сербское написание после раскрытия крупнее и жирнее значения RU/EN.
- [x] [PR #205](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/205) влит. Web READY на `ba9a7f5`, четыре сценария после публикации прошли. [Доказательства](word-cards-direct-review-2026-12-01.md#оформление-ответа).
- [ ] Следующий согласованный APK и проверка на телефоне.

## 01.12.2026 — рабочее поле карточек слов

- [x] Тёмное поле заполняет пространство между верхней и нижней панелями. Загрузка по центру, тексты RU/EN обновлены.
- [x] [PR #203](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/203) влит. Web READY на `afc1301`. Проверены четыре браузерных сценария RU/EN на опубликованной сборке. [Доказательства](word-cards-direct-review-2026-12-01.md#рабочее-поле-карточки).
- [ ] Перенос в согласованный Android APK.

## 01.12.2026 — прямой запуск карточек и центрированная новость

- [x] Убран промежуточный экран, плитка неактивна при нуле, окно «Слова» и новость центрированы. [Проверки](word-cards-direct-review-2026-12-01.md).
- [x] [PR #201](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/201) влит. Web и API READY на `8af8433`; миграция PostgreSQL и восемь браузерных сценариев прошли. [Доказательства](word-cards-direct-review-2026-12-01.md#выпуск-web).
- [ ] Приёмка на реальном аккаунте владельца.
- [ ] Включение в согласованный Android-релиз и проверка на телефоне.

## 01.12.2026 — направление карточек RU/EN → сербский

- [x] Изменён порядок показа карточек, обновлены RU/EN строки и проверки. [Описание](word-cards-2026-12-01.md).
- [x] [PR #199](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/199) влит. Web READY на `77abd58`, четыре браузерных сценария на production прошли. [Доказательства](word-cards-2026-12-01.md#смена-направления-в-web).
- [ ] Перенос в согласованный Android APK и приёмка на телефоне.

## 01.12.2026 — карточки слов

- [x] Реализованы явное добавление, пустая картотека, раздел «Слова», четыре оценки FSRS и лимиты 20/100. Проверены SQLite upgrade/downgrade и четыре браузерных сценария на RU/EN. [Доказательства](word-cards-2026-12-01.md).
- [x] Изменения и доказательства опубликованы в [PR #196](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/196).
- [x] PR #196 влит. Web и backend в production READY на `28d9cf9`. Миграция PostgreSQL, маршруты с авторизацией, вход и восемь браузерных сценариев на опубликованной сборке проверены. [Доказательства выпуска](word-cards-2026-12-01.md#выпуск-web).
- [ ] Отдельный Android-релиз с картотекой.
- [ ] Ручная приёмка с реальным аккаунтом и на Android-устройстве.

## 02.11.2026 — открытый тест опубликован, ссылка на лендинге

- [x] В Console подтверждены доступные1.45/55,178 стран/unlimited; opt-in страница работает. Две CTA/инструкция RU/EN на лендинге,2component/8browser scenarios. [Доказательства](landing-open-testing-2026-11-02.md).
- [x] ESLint src/typecheck/build,PR #194 merged; web READY/alias/SHA d7b45fe,HTTP200,8 production browser scenarios и настоящая owner-страница с обеими ссылками проверены, runtime errors0. [Доказательства](landing-open-testing-2026-11-02.md).
- [ ] Приёмка установки из Play/внешних пользователей и production release отдельно.

## 01.11.2026 — Android1.45/Review access

- [x] Номер1.45/code55 отдельно согласован; парольный вход восстановлен по новой команде, старые credentials/права сохранены. Backend543/9skips,frontend375,lint/typecheck/build,24+4 browser scenarios; APK/AAB,metadata/API/10assets/signatures/Downloads проверены. [Доказательства](android-1.45-release.md).
- [x] PR #192 merged,c1cffbc; GitHub v1.45 APK/AAB digests, backend/web READY/alias/SHA и28 production browser mocks, HTTP/errors проверены. Настоящий прежний password sign-in/Premium/v1.45 прошёл. AAB55 принят Open Testing release2, instruction обновлена без смены credentials, Console подтвердил «Изменения на проверке». [Доказательства](android-1.45-release.md).
- [x] Google выпустил Open Testing1.45/55: доступен unlimited testers/178 стран, Console проверена02.11.2026.
- [ ] Последующая Play-install приёмка владельцем/внешними пользователями.
- [ ] Приёмка устройства/установки из Play.

## 01.11.2026 — Open Testing1.44

- [x] Production access одобрен и проверен в Console. Подготовлен Open Testing release1/AAB54, RU/EN notes,178 стран,unlimited testers,продолжение канала; отправка не выполнялась. [Доказательства](open-testing-2026-11-01.md).
- [x] AAB hash/packaged Premium claim и11 backend+6frontend Android Premium tests прошли. Пересборка для Premium/скрытия оплаты не нужна.
- [ ] Владелец выбирает и заполняет выделенный Google-аккаунт проверяющих; старая Review access instruction не работает. Затем актуализировать instruction/проверить pre-review/send; дождаться review и принять установку из Play.

## 01.11.2026 — короткие коды оплаты

- [x] Новые web-заявки:6 символов без0/O/1/I; уникальность PK, bounded collision retry/savepoint; старые номера и owner/admin проверки сохранены. [Доказательства](short-payment-codes-2026-11-01.md).
- [x] 36 backend payment/config/migration tests,14 RU/EN component tests,4 production-bundle browser scenarios с mock API, ESLint src/typecheck/build; PR #189 merged, backend READY/alias/SHA `dd0bdc1`, health200/auth401 и error logs=0. [Результаты и границы проверки](short-payment-codes-2026-11-01.md).
- [ ] Ручная приёмка владельцем при следующей настоящей оплате. Android не пересобирается; изменение серверное, новых UI-строк нет.

## 31.10.2026 — сбой проверки и классификация ошибок

- [x] Owner text-only диагностика: внешний ответ200/completed, затем отклонение пунктуационного issue при grounding; аудио не извлекалось. [Диагноз](failure-diagnostics-2026-10-31.md).
- [x] Три класса/этапы/причины/retryable/UUID, безопасные API/platform/owner diagnostics; post-model ошибки, STT, persistence/serialization и client network различаются. Prompt v5 и ограниченный retry с причиной; защита проверки сохранена.
- [x] Backend518/9skips, frontend366, lint/typecheck/build; новые unit/integration tests с mock AI.
- [x] PR #187 merged; backend/web production READY на `ed642fe`, alias/SHA/health/request-ID/Android CORS подтверждены; 12/12 production browser mock scenarios. [Доказательства](failure-diagnostics-2026-10-31.md).
- [x] Ручные реальные AI-пробы исходного ответа: последний полный analyzer вернул correct/issues0 без DB writes; предыдущий всё ещё дал non_lexical_correction после retry. Диагностика готова, полного устранения недетерминированности не заявляем.
- [ ] Приёмка владельцем через production API/устройство и дальнейший контроль отклонённых модельных ответов.
- [ ] Отдельный будущий APK для новых UI-текстов/ID;1.44/code54 и Play не меняются.

## 31.10.2026 — production access: заявка отправлена

- [x] По прямой команде владельца заполнены все три шага и отправлена заявка; Console подтвердила получение, дата31.10.2026 13:51 МСК. Точные ответы и screenshot сохранены, лимиты300символов проверены. [Доказательства](google-play-production-application-2026-10-30.md).
- [ ] Ожидается решение Google по доступу; публичная рабочая версия ещё неактивна.
- [ ] После одобрения актуализировать App access, подготовить production из AAB54 и отправить выпуск на проверку/опубликовать отдельно.

## 31.10.2026 — финальный набор Android 1.44

- [x] Убраны новые ALTA EUR/RSD оплаты; Россия — СБП/RUB, остальные — PayPal, история и обработка уже оплаченных заявок сохранены.
- [x] Проверочный вход отключён; Android Google-only, web сохраняет email-код. Номер 1.44/code54 отдельно согласован владельцем. [Доказательства и статусы](android-1.44-release.md).
- [x] 502 backend/9 skips, 358 frontend, 16 browser scenarios, lint/typecheck/build/5 Node guards; APK/AAB metadata/API/assets/подписи и Downloads проверены. [PR #183](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/183), GitHub v1.44 и оба production deployment Ready на `9cb113d`, HTTP и настоящая owner-сессия RU/EN проверены. [Доказательства](android-1.44-release.md).
- [x] Доказательства сохранены в [PR #184](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/184). Все 12 копий проверены чистыми на runtime `9cb113d`; после merge evidence выполняется повторный финальный контроль SHA/status. Recovery не потребовалось, прежние ветки сохранены.
- [x] 31.10 владелец подтвердил работоспособность APK; AAB54/1.44 принят Console и сохранён в черновике Alpha release5 с RU/EN notes. Hash/metadata/«Изменения сохранены» проверены. [Доказательства](android-1.44-release.md).
- [ ] Актуализация App access, production access application, отправка на проверку и rollout отдельно. Черновик1.44 не опубликован, действующий Alpha1.43 не остановлен.

## 30.10.2026 — материалы заявки на production access

- [x] Сохранены подтверждения владельца: личное многократное тестирование/доработки и приглашение друзей в веб-версию, повторявшую Android; платный Testers Community и два отчёта учтены отдельно.
- [x] История 1.30–1.43 и последнего языкового исправления сверена с release-документами/Git; подготовлены короткие ответы всех трёх шагов. [Материалы для продолжения 31.10](google-play-production-application-2026-10-30.md). Проверки: лимиты 300 символов, ссылки, полнота версий и diff check; runtime не менялся.
- [ ] Свежая Android-сборка, приёмка и актуализация заключения о готовности — отдельный следующий этап.
- [ ] По прямому указанию владельца заявку сейчас не отправлять; заполнение/согласование продолжить 31.10.2026. Production access и публичный выпуск не выполнены.

## 30.10.2026 — соответствие языка задания интерфейсу

- [x] Read-only аудит210 общих фраз,9 личных и сегодняшнего текстового debug input владельца, без аудио. Причина: локальный EN-каталог переводил общие фразы, личные оставались русскими.
- [x] Две версии/подсказки в подготовке и кэше, owner/canonical guards, API source_text/source_language, web guard и RU/EN preview. Миграция f0e065fafe11. [Документ](source-language-consistency-2026-10-30.md).
- [x] Backend508 passed/9skipped, frontend358 и137 targeted, lint/typecheck/build, 8 browser scenarios, migration roundtrip.
- [x] PR#180 merged, backend/web Ready на `3195882`; alias/SHA/migration/HTTP проверены30.10.2026. [Доказательства](source-language-consistency-2026-10-30.md).
- [x] Backfill9/9, исходники/каноны/прогресс подтверждены равенством digests; owner production RU/EN общий/личный сценарий проверен, исходный RU восстановлен. [Доказательства](source-language-consistency-2026-10-30.md).
- [ ] Отдельный Android-релиз и аппаратная приёмка; версия1.43/code53 не меняется.

## 30.10.2026 — Android 1.43, карточка Play и данные

- [x] Реализация: постоянный Android Premium account-wide, текущие квоты, web-payment без изменения, RU/EN без Android-покупки.
- [x] Проверки: backend 489 passed/9 skipped, frontend 351, browser 24+2; 14 финальных целевых backend tests. [Доказательства](android-1.43-release.md).
- [x] APK/AAB 1.43/code53 собраны, metadata/production API/assets/подписи проверены, Downloads готовы.
- [x] Privacy/terms/delete-account RU/EN и operator deletion workflow; synthetic cascade/stale-token/failure/retry tests.
- [x] [PR #178](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/178) merged; production backend/web Ready на `f45fada`, миграция `8fd7172bc955`, RLS, public URLs и авторизованный web каталог проверены 30.10.2026.
- [x] Карточка RU/EN, 4 screenshots на язык, Data Safety, privacy URL и AAB53 в Alpha сохранены; pre-review checks завершились без блокирующих проблем. 30.10.2026, [доказательства](android-1.43-release.md), PR #179.
- [x] 30.10.2026 владелец завершил отправку; Console submission№5 «Опубликовано», Alpha53/карточка/Data Safety приняты. Историческая неопределённость закрыта. [Доказательства](source-language-consistency-2026-10-30.md).
- [ ] Отдельная физическая Android-приёмка и разрешённая live Auth deletion проверка.
- [ ] Заявка на production access и production rollout — отдельный этап; аудит [30.10](google-play-production-readiness-2026-10-30.md).

## 26.10.2026 — Ekavica во всём учебном материале

- [x] AGENTS.md, общий versioned prompt, проверка generated output и защита от загрязнённого канона; RU/EN, latinica/ćirilica, дословный transcript. [Доказательства](ekavica-standard-2026-10-26.md).
- [x] Аудит 2001 production-записи: 210 общих фраз, 78 повторений (8 личных), 1127 упражнений, 507 сессий, 1 preparation receipt, 78 слов. Исправлена одна личная фраза `dvije → dve` и пять exercise snapshots; повторное применение 0/0.
- [x] 78 целевых tests, полный backend/scripts 459 passed/9 skipped, 5 Node guards; AI mocked.
- [x] Финальный frontend gate: 339 tests, lint/typecheck/production build passed.
- [x] Код/правила/проверки отправлены в [PR #167](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/167), source `2753fb1`; Actions workflows отсутствуют, локальный quality gate успешен.
- [x] После явного разрешения владельца PR #167 merged; backend READY/production/main на runtime `7470be6`, alias/SHA/build/seed/health/auth/runtime logs проверены. Авторизованный production web загружает личный каталог с исправленной фразой. [Выпуск](ekavica-standard-2026-10-26.md).
- [ ] Реальная речевая приёмка с AI отдельно; проверки не расходовали API budget.
- [x] Android 1.40/code50 и APK не менялись; серверное правило не требует новой сборки.

## 26.10.2026 — Telegram о платёжной заявке и Premium

- [x] After-commit уведомление через существующий канал владельца: аккаунт/номер/страна/способ/суммы, факт включения Premium, поступление ещё не подтверждено.
- [x] 30 целевых payment/notification tests: no notification до commit, rollback/retry, DI API, сбой отправки, отсутствующая конфигурация и одновременные report без дублей. [Доказательства](premium-payment-telegram-2026-10-26.md).
- [x] Полный backend/scripts gate: 435 passed, 9 skipped.
- [x] [PR #164](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/164) merged, backend READY/production/main на `0da6382`; aliases/SHA/HTTP/auth/runtime logs проверены, build/seed успешны. Frontend остаётся fceb203, APK не менялся. [Доказательства](premium-payment-telegram-2026-10-26.md).
- [x] Telegram принял одно явно помеченное тестовое уведомление после commit локальной in-memory заявки, повтор не отправил дубль; production данные не менялись.
- [ ] Настоящая заявка проверяется владельцем отдельно.
- [x] Frontend/Android не меняются: это backend-уведомление, APK/sync не выполняются.

## 26.10.2026 — ручная оплата бессрочного Premium

- [x] Форма RU/EN, выбор страны/метода, отключение неполных настроек, локальные официальные логотипы, копирование и восстановление заявки.
- [x] Модель/Alembic/API/service/repository, owner-scoped заявки, идемпотентность и сериализация; по окончательному указанию владельца «Я оплатил» сразу выдаёт предварительный Premium, подтверждение/отклонение с отзывом — только admin.
- [x] 339 frontend component tests, lint/typecheck/production build, 18 browser scenarios RU/EN desktop/320px/shared Android-layout, 5 Node guards; visual review RU/EN. [Доказательства и настройка](manual-premium-payments-2026-10-26.md).
- [x] Финальный backend/scripts quality gate: 430 passed, 9 skipped (isolated PostgreSQL test DB unavailable); 18 payment/API/concurrency/migration tests, безопасный downgrade и upgrade старого testlab проверены.
- [x] Код и доказательства отправлены в [PR #162](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/162), source `b7e06b1`, PR MERGEABLE; GitHub Actions workflows отсутствуют, check rollup пуст.
- [x] По команде владельца PR #162 merged, backend sensitive environment подключён, PostgreSQL migration/seed прошли. Backend/frontend READY/production/main на runtime `fceb203`, aliases/HTTP/OpenAPI/logs проверены; 18 production frontend mock scenarios passed. [Доказательства](manual-premium-payments-2026-10-26.md).
- [x] Получены суммы/реквизиты; окончательное правило — немедленный Premium после сообщения, настройка сохранена в ignored backend .env.
- [x] Настройка production environment выполнена.
- [ ] Настоящий аккаунт и реальное поступление/подтверждение/отзыв: browser-control остановлен защитой из-за невозможности определить текущий URL. Обход не выполнялся.
- [ ] Android-релиз по отдельной команде; 1.40/code50 не меняется.

## 26.10.2026 — личные темы, Premium и общий релиз

- [x] Домашний каталог Premium/admin: основные темы, тонкий разделитель, личные темы в два столбца по отображаемому названию RU/EN.
- [x] Компактные карточки действий, тем и фраз в Premium, сохранены формы, квоты и подтверждение удаления. [Доказательства](premium-topic-cards-2026-10-26.md).
- [x] Quality gate: 411 backend/scripts, 329 frontend, 5 Node guards, lint/typecheck/production build; RU/EN 18 Premium/grouping + 18 result + 8 settings browser scenarios. [Доказательства](premium-topic-cards-2026-10-26.md).
- [x] PR #160 merged, production frontend/backend Ready на `4adbe2f` с #159; 26 production browser scenarios и реальный аккаунт RU/EN проверены. [Выпуск](android-1.40-release.md).
- [x] Отдельное согласование версии владельцем: 1.40 / code50.
- [x] Production APK 1.40/code50 со всем накопленным набором: API/assets/metadata/подпись/Downloads/GitHub latest/digest/обратная загрузка проверены. [Выпуск](android-1.40-release.md).
- [ ] Физическая приёмка Android.

## 26.10.2026 — ошибки фраз без учебных навыков

- [x] Разделены языковые замечания и учебные цели: nullable skill_key, сохранение ErrorEvent без skill_id, prompt v4, строгая проверка evidence/verdict и прежний запрет неизвестных ключей. [Доказательства](untargeted-answer-issues-2026-10-26.md).
- [x] 19 component tests, включая RU/EN × два алфавита; 18 browser scenarios desktop/mobile/shared Android-layout с подсветкой замечаний без ключа навыка.
- [x] Полный quality gate: 411 backend/scripts passed, 9 skipped; 321 frontend, 5 Node guards, lint/typecheck/production build. [Доказательства](untargeted-answer-issues-2026-10-26.md).
- [x] Изменения и доказательства отправлены в [PR #159](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/159), source commit `479ab62`.
- [x] PR #159 merged и опубликован в backend/web `4adbe2f`, nullable-контракт production OpenAPI и browser-подсветка подтверждены; включён в APK 1.40. [Выпуск](android-1.40-release.md).
- [ ] Реальная речь/live AI-приёмка и физическая Android-проверка.

## 25.10.2026 — предложение Premium до активации

- [x] RU/EN shared UI: большая золотая корона, точные лимиты, компактная кнопка, однократный платёж 5 евро, две чашки кофе и пояснение об API OpenAI. Активный Premium и disabled покупки сохранены. [Доказательства](premium-offer-2026-10-25.md).
- [x] 5 component / 12 browser scenarios RU/EN × desktop/mobile/shared Android × free/premium; screenshot review desktop и 320px.
- [x] Полный quality gate: 393 backend/scripts, 317 frontend, 5 Node guards, lint/typecheck/production build.
- [x] Web через PR #157: runtime aaaa90b, Ready/production/main; alias/SHA, HTTP app/image/API и 20/20 production browser scenarios Premium/settings подтверждены. [Выпуск](premium-offer-2026-10-25.md).
- [x] Включено в опубликованный APK 1.40/code50. [Выпуск](android-1.40-release.md).
- [ ] Физическая Android-приёмка.

## 25.10.2026 — карточки настроек

- [x] Реализация общего RU/EN UI: парные выборы, адаптивные 3/2+1 действия, флаги, колокольчик, смысловые SVG и официальный OpenAI icon. Клавиатура, состояния сохранения/ошибки и admin-доступ сохранены. [Проверки и выпуск](settings-cards-2026-10-25.md).
- [x] 8/8 browser scenarios RU/EN desktop/mobile/320px/shared Android-layout; component checks настроек и дочерних форм.
- [x] Web опубликован через PR #155: runtime f285c6f, Vercel Ready/production; alias/SHA, 8/8 production browser scenarios и авторизованный Chrome RU/EN подтверждены. Полный gate: 393 backend/scripts, 317 frontend, 5 Node guards, lint/typecheck/build. [Доказательства](settings-cards-2026-10-25.md).
- [x] Включено в опубликованный APK 1.40/code50. [Выпуск](android-1.40-release.md).
- [ ] Физическая Android-приёмка.

## 24.10.2026 — общий релиз web и Android 1.39

- [x] Собраны email OTP, ShareApp, личный каталог из опубликованного web и накопленные регрессии/документы; номер 1.39/code49 подтверждён. 377 backend/scripts, 299 frontend, 5 Node guards и 20 browser scenarios. [Доказательства](android-1.39-release.md).
- [x] APK production build/sync 1.39/code49, metadata/API/signature/assets и Downloads проверены.
- [x] GitHub v1.39 latest, tag/target/digest/size/обратная загрузка APK подтверждены.
- [x] Web Ready/production на `35dfddc`, alias/SHA/API и 20 production browser scenarios подтверждены.
- [ ] Физическая приёмка телефона; P0/P1/P2 целиком не закрываются.


## 24.10.2026 — Resend SMTP и вход по email

- [x] Настроены домен Resend/DNS, ограниченный sending key и Supabase SMTP, RU/EN шаблоны для регистрации и входа. Реальное письмо доставлено во Входящие, владелец вошёл с прежним прогрессом. [Доказательства](email-otp-2026-10-24.md).
- [x] Общий RU/EN UI, cooldown/busy/errors, feature flag, правовые тексты; frontend/backend/component/browser проверки зафиксированы в отчёте.
- [x] Web и APK 1.39 опубликованы; production-флаг включён, публичный bundle и авторизованная сессия проверены. [Выпуск](android-1.39-release.md).
- [x] По команде выполнены Android 1.39 sync/build и публикация.
- [ ] Физическая приёмка телефона; P0/P1/P2 целиком не закрываются.


## 22.10.2026 — описания Google Play и «Поделиться приложением»

- [x] Подготовлены [RU/EN черновики названия, краткого и полного описания](google-play-descriptions-2026-10-22.md); длины проверены, функции сверены с 1.38. По уточнению владельца материалы предназначены для публикации 1.38 или новее; 1.30 — только история трека. Ничего не сохранено в Console и не опубликовано.
- [ ] Проверка текущей версии закрытого трека и фактических текстов Console не завершена: Computer Use остановлен из-за невозможности достоверно определить URL Chrome. Исторический Alpha 1.30 и текущий APK 1.38 не отождествляются; требуется повторная проверка доступа в отдельном сеансе.
- [x] Локально реализовано «Поделиться» в общих настройках RU/EN: публичный web URL, native/web share, clipboard/manual fallback, loading/error/cancel. 269 frontend tests, 6 browser scenarios, lint/typecheck/production build. [Доказательства](share-app-checkpoint-2026-10-22.md).
- [x] Web/ShareApp опубликованы в общем релизе 1.39.
- [ ] Одобрение текстов владельцем и отдельная публикация Google Play.
- [x] Android 1.39/code49 sync/build и публикация выполнены по отдельной команде.
- [ ] Физическая приёмка; P0/P1/P2 не закрываются целиком.

## 21.10.2026 — квадратные награды и Android 1.38

- [x] Квадратные внешние рамки всех наград, ещё +15% размера, адаптация к ширине/высоте, центр и RU/EN. 348 backend/scripts / 258 frontend / 5 Node tests, lint/typecheck/build прошли; AI замокан. [Доказательства](android-1.38-release.md).
- [x] Browser matrix 20/20 RU/EN и production APK 1.38/code48: API/assets/подпись/metadata/Downloads проверены; номер подтверждён владельцем.
- [x] Web READY/production на b9273dd через PR #141, 4 production browser checks RU/EN; APK v1.38 опубликован, tag/target/digest/size и обратная загрузка проверены. [Доказательства](android-1.38-release.md).
- [ ] Физическая приёмка телефона. P0/P1/P2 целиком не закрываются.

## 20.10.2026 — актуальность старого Android-отчёта Testers Community

- [x] Выполнен только согласованный пункт 1: сопоставлены 7 основных и 5 дополнительных рекомендаций PDF с текущими исходниками и существующим APK 1.37/code47. Учтено уточнение владельца: отчёт относится к старой Android-версии для Google Play. Точная версия PDF не установлена; Alpha 1.30 и APK 1.37 не отождествляются. [Таблица, доказательства и ограничения](testers-feedback-review-2026-10-20.md).
- [x] Подтверждены уже реализованные Google-вход, выделение активного раздела и обратная связь; сценарий отдельной email-регистрации отсутствует. Проверены SHA-256 и 9 packaged public files APK без build/sync. Существующие 5 frontend suites: 118 tests passed, внешние сервисы замоканы. Runtime не менялся; публикация и новая Android-сборка не требуются.
- [ ] Одобрение владельцем каждого следующего пункта уточнённой очереди; реализации не начаты.
- [ ] Физическая приёмка уже реализованных Android-сценариев и проверка фактической версии/описаний в Play Console отдельно. Публичные RU/EN URL через web-инструмент недоступны; это не оценка качества карточки. P0/P1/P2 целиком не закрываются.

## 17.10.2026 — проверка неподсвеченного Da вместо Može

- [x] По owner-scoped production debug и сохранённой попытке 22:21 МСК подтверждено: анализатор признал `Da, naravno` допустимым; issues содержат вставку начального `Da` и порядок `lepo je`. [Доказательства](answer-da-debug-check-2026-10-17.md).
- [x] Регрессии отображения RU/EN × latinica/кириллица: 15 targeted / 239 full frontend tests, lint/typecheck/build. Runtime и prompt не менялись, публикация и APK не требуются.
- [ ] Приёмка вывода владельцем; физическая Android-проверка не выполнялась.

## 17.10.2026 — ширина статистики, звезда и страницы фраз

- [x] Desktop-статистика использует ширину панели упражнения; звезда 18px; страницы фраз 20 по умолчанию с выбором 20/50. API принимает 20 и сохраняет старые параметры. [Доказательства](statistics-layout-2026-10-17.md).
- [x] 7 API integration, 231 component tests, 8 browser checks RU/EN web/native; typecheck, production build и lint.
- [x] 17.10.2026, 21:58 МСК: web/backend READY/main/production на `70e1292`, [PR #127](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/127); 8 production browser checks RU/EN, реальные API-данные, HTTP smoke и пустые error logs. [Доказательства](statistics-layout-2026-10-17.md).
- [ ] Приёмка владельцем.
- [ ] Перенос общего UI в будущий Android-релиз по отдельной команде; текущий APK 1.35/code45 прежний.

## 17.10.2026 — публикация накопленного набора и APK 1.35

- [x] Согласованы 1.35/code45, объединён локальный набор с опубликованными улучшениями лендинга/каталога; production Telegram-env настроены. [Доказательства](android-1.35-release.md).
- [x] Quality gate 315 backend/scripts / 229 frontend / 5 Node / 70 browser; production APK/API/metadata/signature/assets; PR #125 merged, Vercel backend/web READY на bd54041, 6 production browser checks и реальный технический отзыв. [Доказательства](android-1.35-release.md).
- [x] GitHub v1.35 latest: tag/target/digest/size и обратная загрузка совпали; Downloads готов. [Доказательства](android-1.35-release.md).
- [ ] Физическая приёмка телефона и реальная речь; P0/P1/P2 целиком не закрываются.

## 17.10.2026 — обратная связь, исходная тема и Telegram

- [x] Центрирование web-загрузки и исходная тема повторяемой фразы в общем UI RU/EN; форма текстовой/голосовой обратной связи, отдельная таблица и миграция; Telegram после commit для регистрации, отзыва и достижения 20 проверок. [Доказательства и ограничения](feedback-activity-checkpoint-2026-10-17.md).
- [x] Backend и UI regression-тесты, typecheck, production build, lint; локальная миграция и реальная тестовая доставка Telegram. Тесты распознавания используют mocks.
- [x] Web/backend опубликованы в 1.35; production Telegram-env и миграция подтверждены. [Выпуск](android-1.35-release.md).
- [x] Android production sync/build 1.35 и проверки упаковки завершены. [Выпуск](android-1.35-release.md).
- [ ] Физическая приёмка и реальное голосовое распознавание. P0/P1/P2 целиком не закрываются.

## 13.10.2026 — release AAB 1.30

- [x] Production Android sync/build и bundleProdRelease, отдельная upload-подпись, bundletool validate/dump, jarsigner verify и 7 public assets проверены; 1.30/code40 без изменения функций. [Доказательства](android-1.30-release.md).
- [x] AAB загружен в Alpha, заполнены название/русские примечания, все страны закрытого трека сохранены. Выпуск сохранён с подтверждением Console; блокирующих ошибок выпуска нет.
- [x] Декларация Advertising ID «Нет» проверена по packaged manifest и сохранена. 13 изменений отправлены, Console показывает «Изменения на проверке»; common-issues precheck ещё выполняется. [Доказательства](android-1.30-release.md).
- [x] Google опубликовал Alpha 1.30/code40. По отдельному поручению владельца заявка Testers Community Starter отправлена, списан 1 оплаченный кредит; добавлены Google-группа и feedback контакт, изменения отправлены на проверку. Владелец разрешил все страны при требованиях сервиса. [Доказательства](android-1.30-release.md).
- [ ] Одобрение группы, фактическое присоединение 12+ участников и 14 дней подряд по Google Play; сервис сейчас 0/15 участников, старт ожидается примерно через 6 часов. Физическая приёмка и все P0/P1/P2 не закрыты.

## 12.10.2026 — скриншоты и завершение настройки Google Play

- [x] Получены 4 реальные Android-скриншота: темы, тренировка, результат, статистика. Оригиналы 1280×2772 JPEG приняты Console без кадрирования, добавлены в указанном порядке и сохранены; карточка «Готово к отправке на проверку».
- [x] Сохранены credentials serbotalkreview с английской инструкцией, аудитория 18+ (необязательная блокировка несовершеннолетних не включена) и ранее заполненная Data Safety по 8 типам данных. Dashboard убрал завершённый блок настройки и открыл 5 задач закрытого тестирования; [доказательства](google-play-setup-2026-10-12.md).
- [ ] Release AAB / signing, страны, тестировщики, выпуск и отправка в Google. Скриншоты не подтверждают номер установленного APK или всю физическую приёмку; P0/P1/P2 целиком не закрыты.

## 12.10.2026 — логин ревьюера и выпуск 1.30

- [x] Владелец подтвердил web/Android публикацию 1.30/code40. Backend alias без email в bundle, стандартная сессия Supabase и совместимость email-входа реализованы; 15 backend и 8 targeted frontend tests прошли. [Доказательства](android-1.30-release.md).
- [x] Полный gate: backend/scripts 278 passed / 8 skips, Node guards 5, frontend 200 / 19 suites, lint/typecheck/build. Cloud APK 1.30/code40, API/подпись/metadata/7 assets и Downloads проверены; [доказательства](android-1.30-release.md).
- [x] PR #92 merged на 461c5d5; backend/web READY production/main/SHA/aliases проверены. HTTP smoke и существующая review-сессия (темы, профиль без лимита, v.1.30) прошли. GitHub release v1.30: tag/target, server digest/size и Downloads совпали; [доказательства](android-1.30-release.md).
- [x] Реальный production alias-вход подтверждён владельцем; темы/практика и настройки v.1.30 проверены после входа.
- [x] Получены и сохранены 4 скриншота реального Android UI; [статус Console](google-play-setup-2026-10-12.md).
- [ ] Физическая приёмка APK 1.30, включая alias-вход и страницу удаления. Выпуск Google Play и P0/P1/P2 целиком не закрыты.

## 12.10.2026 — подготовка Google Play

- [x] В Console сохранены 7 из 11 пунктов настройки, русский текст карточки, иконка 512×512 и баннер 1024×500; [доказательства и ограничения](google-play-setup-2026-10-12.md).
- [x] Реализованы обычный Supabase email/password вход ревьюера, публичная инструкция удаления и ссылка из настроек; frontend 196 tests / 18 suites, lint/typecheck/build и diff check прошли.
- [x] PR #91 merged, web dpl_EYLugi2rYY7sZxiNwdy6anmugjh6 Ready / production, main SHA 941bf5b/alias подтверждены. Публичная страница/ссылка из настроек и реальный email/password вход проверены; тестовый аккаунт user/premium без лимита и admin-доступа.
- [x] Доступ, аудитория 18+, Data Safety и карточка с 4 скриншотами сохранены; dashboard открыл задачи закрытого теста 12.10.2026.
- [ ] Release AAB/signing и публикация закрытого теста отдельно.
- [x] По отдельному поручению владельца собран Android 1.29/code39; 19 metadata/environment/settings tests, 5 Node guards, APK API/подпись/assets прошли. [Доказательства](android-1.29-release.md).
- [ ] Публикация Android 1.29, физическая приёмка и скриншоты с телефона; P0/P1/P2 целиком не закрыты.

## 12.10.2026 — аудио отладки

- [x] Сравнены последние три записи; настройки одинаковы, посторонние буквы в первых двух и допустимая сербская кириллица в третьей. Реализовано временное owner-scoped хранение аудио только debug-admin с лимитами, очисткой и generation fence; [доказательства](debug-audio-checkpoint-2026-10-12.md).
- [x] Backend/scripts 263 passed / 8 skips, Node guards 5 passed, frontend 192 passed / 17 suites; [доказательства](debug-audio-checkpoint-2026-10-12.md).
- [x] Lint/typecheck/production build и diff check прошли.
- [x] Миграция 2e89c4f8a7b2 и публикация backend/web через PR #89 завершены; оба Vercel READY на a8d9a26, aliases/SHA, HTTP 200/401 и авторизованный smoke подтверждены. [Доказательства](debug-audio-checkpoint-2026-10-12.md).
- [ ] Android-релиз и физическая/реальная речевая приёмка отдельно.


## 11.10.2026 — неактивная премиум-карточка фразы и выпуск

- [x] Обе мобильные карточки отключены и отмечены PremiumBadge; mobile-форма удалена. Targeted 2 component tests и полный frontend suite 192 tests / 17 suites прошли; 8 Chrome mobile/native-layout сценариев прошли. [Доказательства](premium-phrase-checkpoint-2026-10-11.md).
- [x] Web опубликован через PR #85: Vercel READY на 582bf44; production alias/SHA, HTTP и авторизованный smoke 320/390px подтверждены. [Доказательства](premium-phrase-checkpoint-2026-10-11.md).
- [x] Production Android assets синхронизированы через pnpm android:sync со всем backlog после 1.27; без APK и изменения metadata.
- [x] Владелец отдельно подтвердил Android 1.28/code38 11.10.2026.
- [x] APK 1.28/code38 собран, metadata/API/signature/assets проверены, опубликован на GitHub и скопирован в Downloads. Web 1.28 Vercel READY на 670ad80; авторизованный smoke подтверждён. [Доказательства](android-1.28-release.md).
- [ ] Физическая приёмка и реальная речь. P0/P1/P2 целиком не закрыты.

## 10.10.2026 — предупреждение STT и мобильные карточки

- [x] Реализованы предупреждение после 3 записей с несербскими буквами подряд, карточки добавления темы/фразы в общей мобильной сетке, disabled тема с премиум-короной, звезда от 20 попыток и версия справа от заголовка. [Доказательства](mobile-premium-stt-checkpoint-2026-10-10.md).
- [x] Targeted component suite 109 passed; Chrome mobile web 320/390px и native layout 393px — 3 passed. Полный scripts/check.ps1: backend/scripts 257 passed / 8 skips, Node guards 5 passed, frontend 192 passed / 17 suites, lint/typecheck/production build и diff check прошли. [Доказательства](mobile-premium-stt-checkpoint-2026-10-10.md).
- [x] Web опубликован через PR #83: Vercel READY на beb5018, production alias/SHA и авторизованный smoke 390/320px подтверждены; [доказательства](mobile-premium-web-publication-2026-10-10.md).
- [ ] Android sync/APK и следующая версия по отдельной команде; 1.27/code37 сохранены.
- [ ] Реальная речь и физическая приёмка. P0/P1/P2 целиком не закрыты.

## 10.10.2026 — повторная диагностика языка/алфавита STT

- [x] Read-only production-логи: два распознавания и два повтора возвращают смешанную кириллицу несмотря на `languages=["sr"]` и prompts v2. HTTP 200, метка ответа `sr`; [время, ID и доказательства](transcription-script-diagnosis-2026-10-10.md).
- [x] Mock-воспроизведение обеих пар: два вызова, исходный второй текст и `review_required=true`. Adapter/API suite 29 passed, внешних AI-вызовов нет; README/decisions проверены.
- [ ] Улучшение качества STT и проверка новых реальных записей; текущая ручная проверка не решает качество распознавания.
- [ ] Ручная production-приёмка голосового сценария. Изменений runtime/публикации/Android-сборки в диагностике нет; контрольный APK 1.27/code37 сохранён.

## 08.10.2026 — выпуск Android и web 1.27

- [x] Владелец подтвердил 1.27/code37; весь текущий backlog перенесён, cloud APK собран. 18 metadata/environment/settings tests, предыдущий frontend suite 186 passed, lint/typecheck/build; [доказательства](android-1.27-release.md).
- [x] PR #81 merged, production web READY на release SHA; alias, API smoke, авторизованные настройки и 4 production-asset Chrome mock e2e прошли.
- [x] APK API/signature/metadata, 7 dist/6 production assets и Downloads проверены; GitHub release v1.27, tag/target, server digest/size подтверждены.
- [ ] Физическая Android-приёмка, обновление установленного APK и реальная речь. P0/P1/P2 целиком не закрыты.

## 08.10.2026 — подсказки у края экрана и подписи тренировки

- [x] Portal, viewport margin 12 px, увеличенный шрифт и перенос длинных переводов; счётчик текущей фразы убран, штраф подписан в %. [Доказательства и PR #81](word-hints-layout-checkpoint.md).
- [x] 186 tests / 17 files passed, lint/typecheck/build; 4 Chrome mock e2e web/Android layout 320/390 px и визуальная проверка web 320.
- [x] Production web 1.27 READY, опубликованные assets/версия и mock e2e проверены; [доказательства](android-1.27-release.md).
- [ ] Ручная приёмка на физическом телефоне.
- [x] По команде владельца выпущен APK 1.27/code37; API/signature/assets и GitHub digest/size проверены. [Доказательства](android-1.27-release.md).
- [ ] Физическая Android-приёмка.

## 08.10.2026 — версия приложения в настройках

- [x] Добавлен номер из package metadata в формате Android `major.minor`, первоначально 1.26 (после выпуска — 1.27); component regression и 184 frontend tests прошли. [Доказательства](settings-version-checkpoint.md).
- [x] Lint, typecheck и production build прошли; [результаты](settings-version-checkpoint.md).
- [x] Web 1.27 READY, авторизованный Chrome показывает версию 1.27; [доказательства](android-1.27-release.md).
- [x] Android sync/APK 1.27/code37 по отдельной команде; build/signature/API и GitHub asset проверены. [Доказательства](android-1.27-release.md).
- [ ] Физическая Android-приёмка.

Актуальное состояние: 8 октября 2026 года. Текущий контрольный APK — Android 1.27/code 37. Часть P1 опубликована; P1/P2 полностью открыты из-за production-проверок, physical phone/manual acceptance и незавершённых требований разделов. Веб-срезы продолжаются без ожидания ручных телефонных проверок; физические Android-тесты остановлены владельцем, см. [checkpoint](p1-physical-android-checkpoint.md).

Цель: приложение быстро открывает фразу, принимает ответ и показывает понятный результат. Пользователь сосредоточен на изучении фраз, а не на настройках, переходах и технических ошибках.

## Правила ведения плана

- Этот файл — основной актуальный список задач аудита. Исходная постановка и состав команды: [audit-improvement-plan.md](audit-improvement-plan.md).
- `[x]` означает, что конкретный пункт выполнен и проверен; `[ ]` — осталось сделать или подтвердить. Реализация, публикация, сборка и ручная приёмка отмечаются отдельно.
- После каждой завершённой задачи исполнитель или оркестратор обновляет отметки, кратко записывает результат проверок, дату и ссылку на PR/коммит либо документ с доказательствами. Если выполнена только часть, пункт разделяется на завершённую и оставшуюся задачи.
- Весь раздел не считается закрытым, пока не завершены его обязательные проверки, контрольный выпуск и ручная приёмка владельцем. Отсутствие ошибки в тестах не заменяет проверку на телефоне.
- Новые замечания владельца добавляются в соответствующий раздел. Повторно обнаруженный дефект открывается отдельным пунктом со ссылкой на исходную задачу; история выполненных работ сохраняется.
- Следующий большой раздел начинаем после приёмки предыдущего либо прямого поручения владельца; от 30.09.2026 владелец разрешил начать P1, открытая ручная приёмка P0 сохраняется. Номер Android-релиза согласуется отдельно до повышения версии и сборки. Версии 2.x требуют отдельного указания.

## Состояние разделов

| Раздел | Состояние | Следующее действие |
| --- | --- | --- |
| P0 — надёжность и удобство практики | Основные исправления опубликованы, новое замечание прав Supabase открыто | Исправить RLS/grants отдельным срезом; получить ручную приёмку |
| P1 — скорость и мобильная устойчивость | P1.2, счётчик P1.3 и часть P1.4 опубликованы; телефонная приёмка приостановлена | Продолжать независимые веб-срезы; вернуться к телефону после возобновления владельцем |
| P2 — рост данных и сопровождение | Начат веб-срез отложенной загрузки и компактных выборок; веб-срез опубликован и проверен; остальные требования открыты | Продолжить оставшиеся выборки/историю и замеры роста данных |

## P0 — непрерывная и надёжная практика

### Уже сделано

- [x] Объединить исходную фразу, ответ, результат и переход дальше в общей области практики.
- [x] Свернуть второстепенные формы и сохранить учебное состояние при переходах между панелями.
- [x] Показывать результат сразу после сохранения попытки, не ожидая фонового обновления счётчиков и статистики.
- [x] Подготавливать следующую фразу в фоне после сохранённой оценки; сохранить корректное поведение при ошибке подготовки.
- [x] Добавить отмену запросов и защиту от поздних ответов, повторной отправки и перезаписи нового состояния.
- [x] Обеспечить идемпотентность попытки и следующего упражнения: повтор запроса не создаёт дубликат и не расходует лимит повторно.
- [x] Завершать обычную серию по проверенным упражнениям; разделить длину серии и дневной лимит; показать понятные пустые состояния.
- [x] При сбое AI возвращать безопасную ошибку без выдуманной оценки, изменения прогресса или расходования дневного лимита.
- [x] Подсвечивать фрагменты, подтверждённые замечаниями, вместо произвольных отличий от эталона.
- [x] Проверять обоснованность замечаний модели; отклонять исправления вроде «i → i» и неподтверждённые фрагменты; ограничить повтор анализа.
- [x] Учитывать Unicode NFC и сербскую кириллицу при сравнении; проверять точный эталон без AI, даже при неполном списке допустимых вариантов.
- [x] Строить пояснения близких замен слов по проверенным исправлениям, исключая выдуманное объяснение о другой букве.
- [x] Показывать расшифровку в текущем выбранном алфавите, включая смену настройки во время STT.
- [x] Нормализовать похожие русские буквы в преимущественно латинских словах после ручного редактирования. Сохранить сербскую кириллицу, различия `c`/`č`/`ć` и настоящие лишние буквы.
- [x] Убрать процентные бары отдельных навыков из оценки; сохранить общую оценку, разбор и серверное обновление навыков.
- [x] Выполнить автоматические проверки и независимое ревью. Последняя проверка: 107 backend-тестов, 54 frontend-теста, lint, typecheck и production build.
- [x] Опубликовать web/backend с последними исправлениями: оба Ready, commit `6526f318c9a9d6bfec344bc746cb94a6d048e01d`.
- [x] Собрать контрольный APK 1.13 и последующий APK 1.14 (`versionCode 24`) со всем актуальным клиентом; проверить версии, подпись и соответствие bundle опубликованному web.
- [x] Проверить загрузку production web в авторизованном Chrome после обновления: вход сохранился, темы загрузились. Это не проверка полного голосового сценария.

Доказательства: [PR #24](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/24), [PR #28](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/28), [PR #29](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/29), [контрольная точка P0](p0-checkpoint.md), [Android 1.14](android-1.14-release.md). Последнее обновление: 30.09.2026.

### Осталось подтвердить

- [ ] Установить APK 1.14 поверх предыдущей версии; проверить сохранение входа и алфавита.
- [ ] Пройти полный голосовой цикл в web и Android: запись → расшифровка → ручная правка → оценка → следующая фраза.
- [ ] Проверить обе исходные фразы: `Platiću bankovnom karticom.` и `Alergičan sam na neke antibiotike.` в латинице и кириллице; убедиться в отсутствии ложных замечаний.
- [ ] Проверить ручную смешанную раскладку, например русскую `а` вместо `a` и `kartiсom` с русской `с`; убедиться, что настоящая ошибка, например лишняя буква или `c` вместо `ć`, остаётся различием.
- [ ] Проверить повторное нажатие, плохую сеть, отмену и возвращение к практике: нет двойного списания, пропавшего ответа или устаревшей оценки.
- [ ] Проверить конец обычной серии, пустую тему, повторение и дневной лимит согласно чек-листу P0.
- [ ] Проверить обновлённый экран результата на телефоне: нет баров навыков; общая оценка, разбор и следующее действие доступны без лишних переходов.
- [ ] Зафиксировать ручную приёмку владельца и закрыть контрольную точку P0. Владелец отдельно разрешил начать P1 до этой приёмки 30.09.2026; автоматические тесты её не заменяют.

### Новое замечание: права Supabase — 01.10.2026

- [x] Проверить RLS/grants: 13 public tables без RLS, anon/authenticated имеют права чтения/записи; HEAD Data API вернул 503, строки не загружались. [Доказательства](p1-pooler-android-checkpoint.md).
- [ ] Проверить Data API exposure и backend role; закрыть прямой доступ безопасной Alembic migration, проверить owner isolation и production backend. Remediation пока не применена.

## P1 — скорость и мобильная устойчивость

### P1.1 — измерения и оставшиеся задержки

- [x] Реализовать изолированный локальный testlab: отдельные данные и обычная проверка подписанной сессии; никакого обхода production-входа. Инструкция и границы: [testlab.md](testlab.md).
- [x] Добавить опциональные клиентские таймеры и backend Server-Timing для SQL cursor execution/count и OpenAI SDK duration/count. Проверки и выпуск фиксируются отдельно в [контрольной точке](p1-testlab-checkpoint.md).
- [x] Подтвердить автономный полный цикл в testlab web и Android API 36/WebView 133 с настоящим локальным backend и mock AI/STT. 30 измеряемых browser mock-прогонов после 9 прогревов сохранены отдельно; production OAuth/STT не закрываются этим пунктом.
- [x] Снять локальную серию backend до/после первого среза: три прогрева и 20 повторов, одинаковый логический снимок SQLite, fake AI. Число SQL старта снизилось 13 → 12; уменьшение p50/p95 времени не подтверждено.
- [x] Выпустить первую контрольную точку P1: [PR #31](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/31), web/backend Ready, APK 1.15 собран и установлен в AVD без очистки данных. [Доказательства](p1-testlab-checkpoint.md); авторизованный production голосовой сценарий и ручная приёмка остаются открытыми.

- [ ] Снять актуальные замеры web и Android: загрузка тем, первая фраза, завершение STT, проверка ответа, следующая фраза, переключение панелей и статистика.
- [ ] Разделить время клиента, сети, backend, БД и внешнего AI; отдельно измерить холодные и тёплые запросы. Не писать пользовательское аудио или секреты в диагностические материалы.
- [ ] Записать число SQL/HTTP-запросов, объём ответов, p50/p95 и условия замеров; определить целевые показатели по фактической исходной базе.
- [ ] Устранить подтверждённые последовательные зависимости и конкуренцию фоновых запросов с текущей фразой. Существующие объединённый старт, подсказки в payload, отложенную статистику и prefetch сохранить.

Приёмка: сопоставимые замеры до/после, подтверждённое уменьшение задержек и отсутствие новых лишних запросов. Задержку AI не приписывать работе интерфейса.

### P1.2 — короткие транзакции вокруг AI

- [x] Реализовать двухфазный путь: краткое резервирование с commit, ожидание AI вне транзакции, атомарная финализация с fencing token. Lease ограничен минимумом 60 секунд и формулой `2 × timeout × (max_retries + 1) + 30` секунд для двух анализов. Ошибка освобождает резерв, исторические записи поддерживаются nullable-полями миграции `e926b83f4d10`.
- [x] Сохранить повторное использование client request ID, защиту от другого payload, дневной лимит и резервирование уникальных упражнений сессии. Реальная квота отвечает `429`; конфликт активной резервации — `409 attempt_in_progress`, `Retry-After: 1`.
- [x] Добавить автоматические проверки SQLite и отдельный запуск на PostgreSQL 17.11 с изолированной схемой на тест: целевой набор резервирований/миграции после UTC-коррекции — 15 passed; полный backend-набор — 120 passed, 7 skipped. Миграция проверена для старой, актуальной и новой базы с сохранением истории; неизвестная revision отвергается.
- [x] Снять парный конкурентный benchmark на одинаковой SQLite фикстуре: writer p50/p95 изменился с 1105,23/1118,25 мс до 8,40/9,62 мс; competing writer успевал во время AI в 20/20 (было 0/20), открытых транзакций во время AI — 0/20 (было 20/20). Это измеряет независимую запись в БД, не общую скорость проверки ответа. Условия и отчёты: [контрольная точка](p1-concurrency-checkpoint.md).
- [x] Исправить и проверить расчёт квоты на границе UTC-суток под обеими блокировками; SQLite и PostgreSQL регрессии прошли, независимое ревью GPT-6.1 Sol / medium принято без замечаний.
- [x] Опубликовать этот срез через [PR #33](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/33): web/backend READY на `fafdcbe7b72064e6ef0845db87e1bd37d6e99b80`, production миграция выполнена. [Доказательства и границы проверки](p1-concurrency-checkpoint.md).
- [x] 01.10.2026: bounded concurrency на production Supavisor проекта: три connection probes, legacy/idempotent AI wait, quota reservation, fencing и parallel finalization прошли на isolated mock fixtures; cleanup подтверждён. [Доказательства](p1-pooler-android-checkpoint.md).
- [ ] Выполнить репрезентативную нагрузку и проверить deployed HTTP concurrency; bounded private-schema прогон не закрывает стресс-тест.

Приёмка: конкурентные проверки подтверждают отсутствие двойного расходования лимита и дубликатов; ожидание AI не удерживает прежнюю блокировку БД.

- [x] 01.10.2026: подготовить guarded Supavisor runner с private schema fixtures; 16 guard tests прошли. [Доказательства](p1-pooler-android-checkpoint.md).
- [x] 01.10.2026: prepared runner через настоящий DATABASE_URL/Supavisor выполнен, все пять mock checks прошли; секрет остался в ignored файле. [Доказательства](p1-pooler-android-checkpoint.md).

### P1.3 — запросы и компактные данные

- [x] 01.10.2026: убрать N+1 админских счётчиков: 1+N → 2 SELECT; 1 и 6 пользователей дают одинаковые два запроса. UTC и JSON контракт сохранены. [Доказательства](p2-web-checkpoint.md).

- [x] Убрать подсчёт попыток только что созданной пустой сессии; сохранить актуальный подсчёт для существующих сессий. Интеграционный SQL-тест и локальное сравнение подтверждают удаление одного запроса. Публикация отмечается отдельно.

- [x] 30.09.2026: убрать N+1 названий тем из списка повторения через JOIN с сохранением видимости и порядка; SQL 85 → 3 на одинаковой фикстуре. [Проверки и замеры](p1-review-summary-checkpoint.md).
- [x] 01.10.2026: исследовать темы и статистику: SQL внутри Python-циклов не найден; счётчики тем уже используют GROUP BY, список статистики — COUNT и страницу.
- [x] 01.10.2026: месячная статистика получает только date/score и mastered_at; HTTP JSON совпал, локальный paired SQLite benchmark: ORM rows 950→0, p50 17,188→6,540 мс. Опубликовано через PR #43, web/backend READY. [Доказательства](p1-word-highlights-statistics-checkpoint.md).
- [x] 01.10.2026: owner-scoped stats OUTER JOIN и stale foreign-topic regression без раскрытия title реализованы; свои/публичные темы и HTTP контракт сохранены. [Доказательства](p1-word-highlights-statistics-checkpoint.md).
- [x] 30.09.2026: web получает счётчик повторения агрегатом, без загрузки фраз; поздние ответы и повторное добавление покрыты тестами. [Доказательства](p1-review-summary-checkpoint.md).
- [ ] Проверить остальные счётчики тем и статистики.
- [x] 30.09.2026: ответ для счётчика повторения сокращён с 31 325 до 20 байт; прежний список и установленный Android lab 1.15 совместимы. [Доказательства](p1-review-summary-checkpoint.md).
- [ ] Измерить и сократить другие избыточные payload.
- [x] 30.09.2026: проверить SQLite EXPLAIN списка/счётчика повторения; используются существующие индекс статуса и PK темы, новый индекс не добавлялся.
- [x] 01.10.2026: проверить production PostgreSQL планы месячной статистики, mastered dates, active count и owner-scoped stats page на текущем небольшом объёме. [Доказательства](p1-pooler-android-checkpoint.md).
- [ ] Проверить рост данных и сопоставимые PostgreSQL замеры; однократный EXPLAIN не закрывает нагрузку.
- [x] 30.09.2026: опубликовать срез счётчика через [PR #35](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/35); web/backend READY на `edb0b74dc1ab4daf8711c9cd4d77c535f14ad875`, публичные production проверки прошли. Авторизованная практика и ручная приёмка открыты. [Контрольная точка](p1-review-summary-checkpoint.md).

Приёмка: зафиксированы число запросов и размер ответов до/после; счётчики соответствуют реально доступным фразам и правилам повторения.

### P1.4 — подсказки и плохая сеть

- [x] 01.10.2026: повтор загрузки месячной статистики/страницы фраз и защита от устаревшего ответа после отмены; component/browser checks прошли. [Доказательства](p2-web-checkpoint.md).

- [x] В web немедленно отображать hint и дедуплицировать POST одного слова; попытка сохраняет валидированный список открытых слов при финализации, включая гонку фонового сохранения.
- [x] Во время проверки блокировать ответ и hints; сетевой retry повторяет тот же текст и client request ID. Backend-маркер упражнения/слова не допускает повторного учёта штрафа за hint.
- [x] Проверить локальный web-сценарий с задержанным POST подсказки, двойным нажатием и поздним HTTP 503: оценка и следующая фраза доступны до завершения фонового сохранения. Компонентные тесты покрывают сохранение ответа/ID при ошибке проверки и игнорирование поздней следующей фразы.
- [x] 01.10.2026: проверить контролируемые отказы запросов тем, старта, STT, оценки и prefetch, а также позднюю следующую фразу в web; mock network 6/6, local web 3/3 включая replay потерянного ответа без второй попытки/квоты. [Доказательства](p1-network-checkpoint.md).
- [x] Исправить повтор каталога, ручной ввод после ошибки STT, сохранение draft, защиту от позднего transcript и повтор prefetch первым нажатием с прежним ID; публикация отмечается отдельно.
- [x] 01.10.2026: AVD/1.16: настоящее выключение Wi-Fi/data на 120 секунд, Home/resume, draft и retry с прежним ID; expired signed fixture JWT 401 и refresh прошли. [Доказательства](p1-pooler-android-checkpoint.md).
- [ ] Проверить длительное отключение сети и expiry/refresh реальной Supabase-сессии на физическом телефоне.
- [x] 01.10.2026: web-исправления опубликованы через [PR #37](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/37), SHA `51f9f49868210ae7b246123883f991b60890022a`, READY, публичные production проверки прошли. Авторизованный цикл и Android-перенос остаются открытыми. [Доказательства](p1-network-checkpoint.md).
- [x] 01.10.2026: APK 1.16: Android lab full flow, native lifecycle и задержанный/неудачный hint-save прошли. [Доказательства](android-1.16-release.md).
- [ ] Проверить остальные Android network failure/late-response/expiry сценарии с новым bundle.

Приёмка: текущая фраза и текст ответа сохраняются; пользователь видит доступное действие для продолжения; нет двойных штрафов или попыток.

### P1.5 — устойчивость Android и удобство переходов

- [x] После длинного разбора возвращать новую фразу в видимую область; проверено полным local E2E в web и Android. Ручная приёмка физического телефона остаётся открытой.
- [x] 01.10.2026: исправить скрытую запись при переходе web-панелей и native pager/header; component tests подтверждают остановку mic и сохранение текста. [Доказательства](p1-lifecycle-checkpoint.md).
- [x] 01.10.2026: AVD/1.16: native swipe и header возврат сохраняют draft; найден Back, сворачивающий app из settings. Back исправлен в исходниках, component regression прошёл. [Доказательства](p1-pooler-android-checkpoint.md).
- [ ] Перенести Back в новый отдельно заказанный APK и проверить системный Back/IME/settings/stats на нём и телефоне.
- [x] 01.10.2026: реализовать и проверить синтетическими component/browser тестами background/resume при mic connection/recording/STT и сохранение выполняющейся оценки; tracks освобождены, поздний transcript игнорируется. [Доказательства](p1-lifecycle-checkpoint.md).
- [x] 01.10.2026: AVD API 36 / APK 1.16: native Home/resume, App events, synthetic recorder/track stop ровно один раз, draft и retry проверены. [Доказательства](android-1.16-release.md).
- [x] 01.10.2026: AVD/1.16: native Home/resume при connecting, удержанном STT и grading; поздний track освобождён, draft сохранён, grade отправлен один раз. [Доказательства](p1-pooler-android-checkpoint.md).
- [ ] Проверить connecting/STT/grade interruptions и поздние ответы на физическом Android с настоящим mic/STT; synthetic AVD не закрывает эти случаи.
- [x] 01.10.2026: lifecycle опубликован через [PR #39](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/39), web READY на `428109f2850ef65a2827dcebfd05e5256275049f`, публичный smoke прошёл. [Доказательства](p1-lifecycle-checkpoint.md).
- [x] 01.10.2026: AVD/1.16: synthetic upload сверх 1 MB даёт 413, draft/manual input сохраняются. [Доказательства](p1-pooler-android-checkpoint.md).
- [x] 01.10.2026: AVD/1.16: OS RECORD_AUDIO denial → native NotAllowedError → кнопка ручного ввода; восстановление permission/radio подтверждено. Полный native-прогон прошёл, пять cleanup/version guards и независимое ревью завершены. [Доказательства](p1-pooler-android-checkpoint.md).
- [ ] Проверить отказ/отзыв mic и прерывание настоящей записи на телефоне; определить необходимость ограничения длительности/размера на клиенте.
- [ ] Проверить появление клавиатуры при ручной правке, прокрутку и доступность кнопок на небольшом экране.
- [x] 01.10.2026: исправить слишком широкую подсветку и убрать quick chooser домика; component/browser native-layout проверки прошли. [Доказательства](p1-word-highlights-statistics-checkpoint.md).
- [ ] Проверить общий фокус учебного действия и эти изменения на новом APK/физическом телефоне; secondary UI не мешает практике.

Приёмка: сценарии проверены на Android-устройстве; после прерывания есть понятный путь продолжения, без скрытой записи, потерянного текста и недоступных кнопок.

### P1.6 — контрольный выпуск

- [ ] Выполнить регрессионные тесты, production PostgreSQL проверки конкуренции и сравнение производительности. Локальные проверки реализации P1.2/P1.4, paired benchmark и завершённое независимое ревью: [контрольная точка](p1-concurrency-checkpoint.md); публикация и ручная приёмка остаются отдельными шагами.
- [x] 01.10.2026: обновить README, decisions, план и Android backlog для завершённых срезов и согласованного 1.16. [Доказательства](android-1.16-release.md).
- [x] 01.10.2026: завершённые срезы web/backend опубликованы через PR #33/#35/#37/#39 и Ready; публичные проверки прошли. [Доказательства](android-1.16-release.md).
- [x] 01.10.2026: метаданные/артефакт 1.16 опубликованы через [PR #41](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/41) и [release v1.16](https://github.com/suezergut-sys/serbian-speaking-trainer/releases/tag/v1.16); frontend READY на `bc59c25519313cdaf2213392579fa54015bc5235`, production smoke прошёл. [Доказательства](android-1.16-release.md).
- [ ] Проверить авторизованные production-сценарии с настоящим STT и получить ручную приёмку.
- [x] 01.10.2026: отдельно согласовать 1.16/code 26, перенести завершённые срезы P1.2–P1.5 и собрать production/lab APK; metadata и подпись проверены. [Доказательства](android-1.16-release.md).
- [x] 01.10.2026: release SHA, deployment/production URL, APK/hash/signature, выполненные проверки, ссылки на прежние сопоставимые замеры и ручной сценарий зафиксированы в [android-1.16-release.md](android-1.16-release.md).
- [ ] Дополнить контрольную точку оставшимися production PostgreSQL и физическими Android замерами; текущий smoke не является benchmark.
- [ ] Получить ручную приёмку владельца перед переходом к P2.

## P2 — рост данных и сопровождение

### P2.1 — статистика и история

- [x] 01.10.2026: новый UI запрашивает страницы 10/50, выбор «Все» убран. Legacy API `page_size=all` сохранён для совместимости; это не ограничение всех серверных запросов. [Доказательства](p2-web-checkpoint.md).

- [ ] Реализовать или уточнить выборку диапазона дат вместо избыточной загрузки статистики; сохранить локальные календарные границы пользователя.
- [ ] Добавить серверную пагинацию и компактные выборки для растущих списков фраз/попыток; не загружать весь каталог без необходимости.
- [ ] Проверить достоверность истории освоений, повторений и переходов между статусами, включая повторные запросы и границы периода.

Приёмка: тесты дат/часовых поясов и истории проходят; объём ответа и время загрузки остаются ограниченными при росте данных.

### P2.2 — клиентский bundle и шрифты

- [x] 01.10.2026: выделить Statistics/Admin в лениво загружаемые chunks; сборка показала Stats 10.14 KB / 3.07 KB gzip и Admin 2.19 KB / 0.96 KB gzip.
- [x] 01.10.2026: удалить внешнюю загрузку Google Font и использовать системный шрифт.
- [x] 01.10.2026: измерить размер основного JS bundle до/после: 529.55 KB / 157.54 KB gzip → 519.35 KB / 155.32 KB gzip. Измерен только build size; main chunk всё ещё больше 500 KB.
- [ ] Измерить время первой доступной практики и загрузку на медленной сети до/после; текущие build-size числа не являются latency benchmark.
- [x] Исправлен distinct React component key для прямого перехода Stats ↔ Admin; reviewer финально одобрил fix.

Приёмка: основной учебный экран получает меньше ненужного кода/запросов; латиница и кириллица читаемы; отложенные панели открываются без потери состояния.

### P2.3 — администрирование и сопровождение

- [x] 01.10.2026: объединить admin user counts с 1+N в два запроса; UTC границы и JSON contract не менялись.
- [ ] Проверить планы SQL на объёмах, близких к ожидаемому росту; подготовить необходимые индексы и безопасные миграции.
- [ ] Обновить эксплуатационные заметки и воспроизводимые проверки, не добавляя новую инфраструктуру без подтверждённой необходимости.
- [ ] Выполнить итоговые проверки, ревью и публикацию по правилам проекта; изменения клиента включить в следующий явно заказанный Android-релиз.

## Web-срез P2.2/P2.3 — 01.10.2026

- [x] Реализация lazy Statistics/Admin, страниц фраз 10/50 без значения `all` в UI, retry месячной статистики/страниц и stale-response guard; backend сохраняет legacy `page_size=all` и прежний UTC/JSON контракт.
- [x] Admin counts сокращены с 1+N на два запроса.
- [x] Backend 125 passed, 8 PostgreSQL cases skipped; полный прогон exit 0.
- [x] Frontend 88 tests; focused App + DeferredPanel 63; lint и production build прошли.
- [x] Browser 15/15 passed: изолированный выбор network/lifecycle/mock сценариев, lazy panels, result navigation, direct Stats↔Admin, chunk failure/retry и practice на латинице/кириллице/смешанном тексте.
- [x] Reviewer финально одобрил исправленный distinct React component key для прямого перехода Stats↔Admin.
- [x] 01.10.2026: web/backend опубликованы через PR #50; оба READY на `9f243ee857f0fc37513031c0d55cf360dc6ce155`, authorized IAB и API smoke прошли. [Доказательства](p2-web-checkpoint.md).
- [ ] Передавать накопленные клиентские изменения в Android только по отдельной команде на Android-релиз; текущий APK остаётся 1.17/code 27.

Сопоставимые build sizes: main JS 529.55 KB / 157.54 KB gzip → 519.35 KB / 155.32 KB gzip; Statistics 10.14 KB / 3.07 KB gzip; Admin 2.19 KB / 0.96 KB gzip. Отдельный build с production environment дал main JS 519.43 KB / 155.38 KB gzip и chunks `index-uZqMQ3LK.js`, `StatisticsView-CbyNHLmJ.js`, `AdminUsersView-DiffH-kH.js`; не сравнивать его напрямую с paired build из-за различия конфигурации. Main chunk всё ещё больше 500 KB. Это не latency/performance benchmark.

## Ограничения для всех разделов

- Голосовой сценарий, выбор алфавита, мгновенные подсказки и существующие правила освоения сохраняются. Ускорение не меняет методику и лимиты скрытым образом.
- Аудио не сохраняется; постоянный OpenAI API key остаётся на backend; model IDs задаются через env; AI-output валидируется схемой.
- Автоматические тесты используют mock AI. Миграции и конкурентность проверяются по реально затронутым данным и окружениям.
- Несвязанные пользовательские изменения сохраняются. Реализация продолжается небольшими завершёнными срезами, после которых приложение остаётся запускаемым.

## Текущий срез 01.10.2026 после APK 1.16

- [x] Реализация точной подсветки/домика и P1.3 проекций/owner join; проверки и локальный benchmark зафиксированы.
- [x] 01.10.2026: срез опубликован через [PR #43](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/43), runtime SHA `bd7e9fb1f7e13644e16182d6cdab3f713c56948c`; web/backend READY, production aliases/public smoke подтверждены. [Доказательства](p1-word-highlights-statistics-checkpoint.md).
- [ ] Android-перенос и ручная приёмка; текущий APK 1.16 не пересобирался.

[Контрольная точка](p1-word-highlights-statistics-checkpoint.md).

## Контрольная точка без физического телефона — 01.10.2026

- [x] Read-only PostgreSQL планы, guarded pooler runner, source Back fix и полный native AVD resilience; пять cleanup/version guards и независимое ревью GPT-6.1 Sol/medium. [Доказательства](p1-pooler-android-checkpoint.md).
- [x] Публикация через [PR #45](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/45), runtime `0e3e72dddaefe7d3ff80d64f039892e35940aaf3`; web READY и публичный Chrome/API smoke прошли. Backend runtime не менялся.
- [x] 01.10.2026: bounded Supavisor concurrency проверен, private DATABASE_URL настроен локально. [Доказательства](p1-pooler-android-checkpoint.md).
- [ ] Сопоставимые замеры роста данных, репрезентативная нагрузка и deployed HTTP concurrency.
- [ ] Физический телефон, новый отдельно заказанный APK, авторизованная production практика и ручная приёмка.
- [ ] Исправление RLS/grants Supabase отдельной миграцией; P0/P1 полностью не закрыты.

- [x] 01.10.2026: авторизованный production navigation smoke во встроенном браузере: темы, активность, список фраз, настройки и возврат; console errors 0. Полный голосовой цикл остаётся открытым. [Доказательства](p1-pooler-android-checkpoint.md).

## Контрольный Android 1.17 — опубликован и развернут

- [x] Версия `1.17` / `versionCode 27` отдельно согласована владельцем 01.10.2026.
- [x] Production/lab APK собраны, metadata/guards/подпись проверены, обе установки на AVD API 36 успешны. Python 163 passed / 8 skipped, frontend 82, isolated browser 13, Node guards 5; lint/typecheck/`tsc -b` и Gradle обеих сборок прошли.
- [x] Reviewer diff без блокеров и syntax runner passed. AVD 1.17 прошёл radio-off/retry, IME и Settings/Stats Back, home → topics с сохранённым draft, swipe, connecting/STT background, 413 recovery, grading Home/resume и однословную подсветку в обоих алфавитах.
- [x] Полный AVD resilience exit 0 после QEMU relaunch; permission revoke/denial, expired 401 refresh, native exit и cleanup прошли. `android-lifecycle.mjs` lifecycle/hint-race smoke passed.
- [x] Production APK 1.17 login-surface smoke: Google login visible, testlab login absent, app data preserved; OAuth не завершён. Public Chrome 154 smoke: bundle `index-DQeRzqzh.js`, privacy/terms 200, testlab 404, page errors 0. Full fixture-based resilience/lifecycle suite passed.
- [ ] Обычный Android practice flow не подтверждён: до 15 s bounded-polling patch UiAutomator получил transient `device.info=null` после auth/topics/transcription 200; после patch повтор потерял AVD при QEMU crash. AVD retries приостановлены.
- [ ] Свежих Android performance metrics в этом release slice нет.
- [x] Опубликован [GitHub release v1.17](https://github.com/suezergut-sys/serbian-speaking-trainer/releases/tag/v1.17), PR #48, release SHA `eba91beb4532f2f2d8dd14afa699d42648d34d05`; asset digest/size совпали.
- [x] Vercel frontend deployment `dpl_4JsuVfsmSLj9nWSkyhvj1cRWjzYw` READY/production на release SHA; deployment URL и production alias подтверждены. Post-Ready Chrome 154, authorized IAB navigation и API smoke прошли. [Доказательства](android-1.17-release.md).
- [ ] Обычный Android practice UI flow, Google OAuth, настоящий STT и физическая ручная приёмка не подтверждены. Свежих Android performance metrics нет.
- [ ] Физическая ручная приёмка, полный voice цикл и остальные открытые P0/P1/RLS пункты остаются открытыми независимо от выпуска.

- 01.10.2026: владелец разрешил продолжать независимые задачи P1/P2 до телефонных замеров и ручной приёмки. Текущий web-срез: [PR #50](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/50).

## Замечания владельца — 02.10.2026: готовый старт и выбор недели

- [x] P1.5: скрыть поэтапную загрузку тем/summary/первой фразы; default review либо первая тема с неизученными фразами, готовая практика при переходе в центр без повторного нажатия.
- [x] P2.1: «Неделя · даты» по центру, предыдущая неделя, следующая только до текущей; границы месяцев/годов и stale responses проверены.
- [x] Frontend 99 component tests и 17 браузерных регрессий прошли; отдельный delayed startup scenario также прошёл.
- [x] Финальное независимое ревью, lint/typecheck/build прошли; [checkpoint](ready-practice-week-checkpoint.md).
- [x] 02.10.2026: [PR #52](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/52) merged; frontend READY на `d4a9e629973dcc7d70ac9e1225c1376cfcd56fff`, авторизованный startup и выбор недель прошли. Финальный browser suite 18/18, console errors 0. [Доказательства](ready-practice-week-checkpoint.md).
- [x] 02.10.2026: срез перенесён в явно заказанный и опубликованный APK 1.18; [checkpoint](android-1.18-release.md).
- [ ] Получить физическую ручную приёмку APK 1.18 после возобновления телефонных тестов.

## Контрольный Android 1.18 — 02.10.2026

- [x] Владелец согласовал1.18/code28; весь накопленный клиент после1.17 перенесён: startup/недели/lazy panels/system font/страницы10/50 и тёмные стрелки. Production APK собран, metadata/assets/signature/guards и independent review прошли; frontend99 и browser18 passed.
- [x] 02.10.2026: [PR #54](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/54) merged; APK v1.18 опубликован, digest/size совпали; web READY на release SHA, авторизованные startup/недели/тёмные стрелки проверены; [checkpoint](android-1.18-release.md).
- [ ] Физическая ручная приёмка и реальные voice/скоростные замеры остаются открытыми; телефонные тесты не возобновлялись.

## Android 1.19 — исправление входа, 02.10.2026

- [x] Выявлена первопричина 1.18: web bundle с пустым API URL → emulator fallback. Android build mode и обязательная проверка endpoint добавлены.
- [x] Проверки и сборка 1.19: frontend suite/guard tests, lint/typecheck, web/native builds, Chrome 5, source review, packaged API/metadata/assets/signature прошли.
- [x] 02.10.2026: [PR #56](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/56) merged; GitHub APK 1.19 опубликован, digest/size совпали; web READY и авторизованный профиль/готовая практика проверены; [checkpoint](android-1.19-release.md).
- [ ] Ручной Google-вход на физическом телефоне после явного возобновления тестов.

## Доработки 03.10.2026 — UI и Android 1.20

- [x] Пункты 1–3: тёмная читаемая кнопка при ошибке STT и правило общего стиля; недельная статистика с «Дней / Повторений / Выучено»; профиль/выход в настройках; зелёная галочка и неподвижный микрофон-повтор под transcript.
- [x] Web-проверки: frontend 116, metadata 2/2, lint/typecheck/build, Chrome 9 + 2 расширенных сценария; backend/scripts 165 passed / 8 skipped; Node guards 5/5. [Доказательства](android-1.20-release.md).
- [x] Android 1.20/code30 отдельно согласован; production APK собран от актуального main 1.19. Package metadata, подпись, production API и побайтное совпадение assets подтверждены.
- [x] 03.10.2026: PR #58 merged (`a93e2bd`), APK v1.20 опубликован и digest/size совпали. Vercel READY/production на release SHA, alias и 7 assets подтверждены. Авторизованный navigation smoke статистика/настройки/практика прошёл, console errors 0. [Доказательства](android-1.20-release.md).
- [ ] Физическая Android-приёмка; ранее остановленные владельцем телефонные/ADB/AVD проверки не возобновлены.
- [x] Пункт 4: [проект мягкой помощи распознаванию](transcription-assistance-design.md) подготовлен с ограничениями орфографических правок, подтверждением фонетики/окончаний и предложенной политикой mastery.
- [ ] Личное ревью владельца и реализация мягкой помощи; эта функция не включена в текущий релиз.

Эта задача не закрывает P0/P1/P2 целиком.


## 03.10.2026 — мягкие подсказки и оформление кнопок

- [x] Web/backend реализация и автоматические проверки завершены; [доказательства](soft-assistance-checkpoint.md).
- [x] [PR #61](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/61) merged; frontend/backend READY на `4b2de1776b73d71639d6ceaa9a29b192e604033e`, PostgreSQL migration/RLS/grants и production smoke подтверждены; [доказательства](soft-assistance-checkpoint.md).
- [x] Владелец подтвердил1.21/code31; весь клиент перенесён и собран, signature/metadata/API/7 assets проверены; [checkpoint1.21](android-1.21-release.md).
- [x] [PR #63](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/63) merged; v1.21 APK опубликован, серверный digest/size подтверждены; frontend READY на release SHA, 7 публичных assets совпали с APK; [доказательства](android-1.21-release.md).
- [ ] Физическая приёмка, настоящая речь и OAuth; ADB/AVD остаются остановленными.

## 05.10.2026 — диагностика STT и регрессия мягких подсказок

- [x] Web/backend: безопасные причины ошибок вместо общего сообщения; подтверждаемая замена `Allergičen / Alergičen → Alergičan`, независимо от формулировки эталонного перевода; отмена и ограничения mastery сохранены.
- [x] Backend/scripts 197 passed / 8 skipped, Node guards 5 passed; frontend 135 passed; lint/typecheck/production build и browser network recovery 1 passed. [Доказательства](transcription-errors-checkpoint.md).
- [x] Публикация PR/production завершена в составе analysis-v3/1.22; [доказательства](android-1.22-release.md).
- [ ] Ручная проверка реальной речи.
- [x] Перенос клиента и сборка выполнены по команде владельца в 1.22.
- [ ] Физическая приёмка. Эти изменения не закрывают весь P0/P1/P2.

## 05.10.2026 — замена словаря подсказок анализом

- [x] По уточнённому поручению владельца `local-v2` заменена `analysis-v3`: анализ каждого enabled STT по источнику/канону/вариантам, все расхождения, проверка близости и правдоподобия STT; словари замен удалены. Все новые предложения требуют подтверждения, лимит трёх правок удалён.
- [x] Серверная валидация, safe fallback, объяснения/status и защита освоения реализованы. Полный gate: 213 backend/scripts passed / 8 skipped; Node guards 5, frontend 139, lint/typecheck/build; Chrome web/Android-layout 2 passed. [Доказательства](transcription-analysis-checkpoint.md).
- [x] PR/production опубликованы; [релиз 1.22](android-1.22-release.md).
- [ ] Ручная оценка качества гипотез на реальной речи/env-модели.
- [x] Android sync/сборка/номер 1.22 отдельно согласованы и выполнены.
- [ ] Физическая приёмка. P0/P1/P2 целиком не закрыты.

## 05.10.2026 — подготовка Android 1.22

- [x] Владелец поручил production и APK, отдельно подтвердил 1.22/code32. Весь накопленный клиент перенесён; android:cloud-apk, metadata 2/2, production API, подпись и 7 packaged assets проверены. [Release checkpoint](android-1.22-release.md).
- [x] GitHub release и production READY/smoke завершены; [доказательства](android-1.22-release.md).
- [ ] Физическая приёмка реальной речи/OAuth; ADB/AVD остаются остановленными.

## 05.10.2026 — опубликован релиз 1.22

- [x] [PR #65](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/65) merged; production web/backend READY на `24034d1115bdd9640e0baa122d192b20fb177614`. Авторизованный smoke, API/health/защита доступа, console/runtime logs и JS/CSS assets проверены.
- [x] [APK v1.22](https://github.com/suezergut-sys/serbian-speaking-trainer/releases/tag/v1.22) опубликован; versionCode 32, подпись/API/package assets, GitHub digest/size и копия Downloads подтверждены. Накопленные причины STT и analysis-v3 перенесены полностью. [Доказательства](android-1.22-release.md).
- [ ] Настоящая речь, акустическая точность гипотез, физическая OAuth/STT-приёмка остаются открытыми. Телефонные/ADB/AVD тесты не возобновлялись. Предыдущие записи о pending publication/sync относятся к состоянию до этого выпуска; эта задача не закрывает весь P0/P1/P2.


## 07.10.2026 — синхронизация настройки мягких подсказок

- [x] Backend и общий web/Android-клиент: настройка в профиле, сохранение и синхронизация в обе стороны; [доказательства](assistance-sync-checkpoint.md).
- [x] Автоматические проверки API/изоляции, миграции с сохранением истории, двух клиентов, native resume и применения флага к STT; [результаты](assistance-sync-checkpoint.md).
- [x] Backend/web и production-миграция опубликованы в 1.23; [доказательства](android-1.23-release.md).
- [x] Включено в согласованный Android 1.23/code33; сборка, metadata/API/подпись/assets и публикация проверены; [доказательства](android-1.23-release.md).
- [ ] Физическая приёмка Android ↔ web под одним аккаунтом. P0/P1/P2 целиком не закрыты.


## 07.10.2026 — убрать нумерацию фраз

- [x] Общий web/Android-интерфейс: убраны порядковые номера в обычной практике и карусели повторения; [доказательства](phrase-numbering-checkpoint.md).
- [x] 149 frontend tests, lint, typecheck и production build прошли; [результаты](phrase-numbering-checkpoint.md).
- [x] Web опубликован в 1.23; [доказательства](android-1.23-release.md).
- [x] Включено в согласованный Android 1.23/code33; сборка, metadata/API/подпись/assets и публикация проверены; [доказательства](android-1.23-release.md).
- [x] Авторизованный production web smoke выполнен; [доказательства](android-1.23-release.md).
- [ ] Физическая приёмка Android; P0/P1/P2 целиком не закрыты.


## 07.10.2026 — текстовый разбор без баллов по категориям

- [x] Общий web/Android-интерфейс: удалены карточки баллов из «Разбора», сохранены объяснение и исправления; [доказательства](text-analysis-checkpoint.md).
- [x] 151 frontend tests, lint, typecheck и production build прошли; [результаты](text-analysis-checkpoint.md).
- [x] Web опубликован в 1.23; [доказательства](android-1.23-release.md).
- [x] Включено в согласованный Android 1.23/code33; сборка, metadata/API/подпись/assets и публикация проверены; [доказательства](android-1.23-release.md).
- [x] Авторизованный production web smoke выполнен; [доказательства](android-1.23-release.md).
- [ ] Физическая приёмка Android; P0/P1/P2 целиком не закрыты.


## 07.10.2026 — календарь и отдельная страница фраз

- [x] Общий web/Android-интерфейс: даты сверху, крупное число попыток, легенда 1/10, единая ширина сегментов графика, отдельная страница с селектором темы и native Back.
- [x] Backend: темы текущего аккаунта и фильтрация фраз с пагинацией по теме; прежний API сохранён.
- [x] Backend/scripts pytest, frontend 156 tests, lint/typecheck/build и Chrome 3 сценария web/Android-layout прошли; одинаковые X/width цветных сегментов подтверждены с допуском 0.01 CSS px. Снимки проверены; [доказательства](statistics-redesign-checkpoint.md).
- [x] Backend/web опубликованы в 1.23; [доказательства](android-1.23-release.md).
- [x] Включено в согласованный Android 1.23/code33; сборка, metadata/API/подпись/assets и публикация проверены; [доказательства](android-1.23-release.md).
- [x] Авторизованный production web smoke выполнен; [доказательства](android-1.23-release.md).
- [ ] Физическая приёмка Android; P0/P1/P2 целиком не закрыты.


## 07.10.2026 — выпуск 1.23

- [x] Владелец поручил production web/backend и новый APK, отдельно подтвердил 1.23/code33. Metadata согласована, 17 tests прошли.
- [x] Production/миграция и APK-публикация подтверждены; [доказательства](android-1.23-release.md).
- [ ] Физическая приёмка Android ↔ web и настоящая речь остаются открытыми.

## 07.10.2026 — сохранение настройки при обновлении клиента

- [x] Причина подтверждена владельцем: потеря старого localStorage выбора на переходе 1.22 → 1.23; production DB column и runtime путь сохранения/чтения проверены.
- [x] Регрессии real API/auth sync → DB connection restart → repeated migration/seed → другой клиент и UI remount для true/false: 8 backend и 7 frontend tests прошли; lint/typecheck/build. [Доказательства](preference-persistence-checkpoint.md).
- [x] Runtime не изменён; повторная production-публикация и APK не требуются.
- [ ] Физический Android restart после сохранения в 1.23. Весь P0/P1/P2 не закрыт.

## 07.10.2026 — тихие подсказки и объяснение ошибок

- [x] Убраны два сообщения и пустая analyzed секция; общий UI показывает пояснение каждой ошибки.
- [x] Versioned prompt и строгий AI-контракт explanation_ru, совместимость старых разборов; mock backend/UI regression tests, lint/typecheck/build прошли. [Доказательства](explained-feedback-checkpoint.md).
- [x] Backend/web опубликованы через PR #69, оба deployment READY; [доказательства](android-1.24-release.md).
- [x] Android sync/сборка выполнены по явной команде, версия 1.24/code34 согласована отдельно; metadata/API/подпись/assets и GitHub digest проверены. [Доказательства](android-1.24-release.md).
- [ ] Ручная оценка реальных AI-объяснений и физическая Android-приёмка; P0/P1/P2 целиком не закрыты.

## 07.10.2026 — ответы на 100% без разбора

- [x] Общий UI web/Android скрывает «Разбор» при отображаемых 100%, сохраняет его ниже 100%.
- [x] App 89 tests, включая web/native и границу округления; lint/typecheck/production build и diff check прошли. [Доказательства](perfect-answer-feedback-checkpoint.md).
- [x] Web опубликован, READY; [публикация 08.10.2026](latest-web-release-2026-10-08.md).
- [x] Android 1.25/code35 согласован, cloud build/API/metadata/подпись/assets и GitHub digest проверены; [выпуск 1.25](android-1.25-release.md).
- [ ] Ручная production/физическая Android-приёмка; P0/P1/P2 целиком не закрыты.

## 07.10.2026 — ошибка неподдерживаемого алфавита STT

- [x] Один повтор распознавания с явным сербским алфавитом; без удаления чужих букв, подгонки к канону или сохранения аудио. [Доказательства](transcription-script-retry-checkpoint.md).
- [x] Adapter/API/assistance 54 mock tests прошли.
- [x] Полный backend/scripts suite: 232 passed, 8 штатных skips на SQLAlchemy 2.0.54; [доказательства](transcription-script-retry-checkpoint.md).
- [ ] Отдельная совместимость SQLAlchemy 2.1 / Alembic URL на Windows: ошибка воспроизведена на неизменённом HEAD; [доказательства](transcription-script-retry-checkpoint.md).
- [x] Backend опубликован, общий API применяет восстановление к web и Android; [публикация 08.10.2026](latest-web-release-2026-10-08.md).
- [ ] Ручная проверка реальной записи; P0/P1/P2 целиком не закрыты.

## 07.10.2026 — персональная отладка моделей Максима Сумина

- [x] Общий web/Android переключатель только для серверно разрешённого администратора; состояние в БД, requests/responses/time/duration без аудио и ключей.
- [x] Atomic disable/delete и fencing поздних ответов, migration/downgrade; backend/scripts 248 tests, frontend 171 tests, lint/typecheck/build, local web/Android-layout preview и diff check. [Доказательства](model-debug-checkpoint.md).
- [x] Backend/web READY, PostgreSQL migration/RLS/grants подтверждены; [публикация 08.10.2026](latest-web-release-2026-10-08.md).
- [x] Android 1.25/code35 согласован, cloud build/API/metadata/подпись/assets и GitHub digest проверены; [выпуск 1.25](android-1.25-release.md).
- [ ] Ручная production/физическая Android-приёмка; P0/P1/P2 целиком не закрыты.

## 08.10.2026 — блок аккаунта в одну строку

- [x] Общий web/Android CSS: профиль слева, выход справа, центры совпадают; Chrome web/Android-layout 320/390 px без переполнения.
- [x] Settings component 7 tests, lint/typecheck/build и diff check прошли. [Доказательства](account-layout-checkpoint.md).
- [x] Web опубликован, READY; [публикация 08.10.2026](latest-web-release-2026-10-08.md).
- [x] Android 1.25/code35 согласован, cloud build/API/metadata/подпись/assets и GitHub digest проверены; [выпуск 1.25](android-1.25-release.md).
- [ ] Production/физическая Android-приёмка; P0/P1/P2 целиком не закрыты.


## 08.10.2026 — выпуск Android 1.25

- [x] Версия 1.25/code35 отдельно подтверждена владельцем; весь накопленный набор включён в APK.
- [x] Cloud build, 17 metadata/environment tests, подпись/API/assets, GitHub digest/size и копия Downloads подтверждены; [выпуск 1.25](android-1.25-release.md).
- [ ] Физическая Android-приёмка и реальная речь; весь P0/P1/P2 не закрыт.


## 08.10.2026 — отдельная диагностика Supabase Data API

- [x] Отказ доступа к новым debug tables проверен непосредственно SQL для anon/authenticated (4/4 insufficient_privilege); [доказательства](android-1.25-release.md).
- [ ] REST Data API probe вернул 503/PGRST002 вместо permission denied; отдельно проверить schema cache сервиса. Этот путь не используется приложением для debug/учебных данных; production backend health и сценарии проверены.

## 08.10.2026 — диагностика последнего отказа STT

- [x] Production-логи двух последних STT-вызовов прочитаны: HTTP 200, одинаковый transcript с несербской `я`; bounded retry выполнен, assistance не достигнут. Mock-воспроизведение и 17 adapter tests прошли; [доказательства](transcription-script-diagnosis-2026-10-08.md).
- [x] В последующей задаче реализован восстановимый результат с редактированием и регрессиями API/UI; [checkpoint](transcription-script-recovery-checkpoint.md).
- [ ] Публикация и реальная речь. В рамках исходной диагностики runtime и Android не менялись.

## 08.10.2026 — восстановление сомнительной расшифровки

- [x] Языковой параметр через env, prompts v2, ограниченный повтор и review_required с исходным текстом; блокировка оценки в общем UI и backend до исправления букв. [Доказательства](transcription-script-recovery-checkpoint.md).
- [x] Backend/scripts 253 passed / 8 skips, targeted adapter/API 29 passed, Node guards 5 passed; Chrome recovery regression 1 passed и читаемость 1280/390/320 px.
- [x] Финальный frontend suite: 180 passed / 14 suites; lint/typecheck/production build и diff check прошли. [Доказательства](transcription-script-recovery-checkpoint.md).
- [x] Публикация backend/web; [доказательства](mobile-web-publication-2026-10-08.md).
- [ ] Реальная речь.
- [ ] Android sync/APK и физическая приёмка ожидают отдельной команды; версия 1.25/code35 сохранена. P0/P1/P2 целиком не закрыты.


## 08.10.2026 — мобильный layout web

- [x] Отдельные панели тем/тренировки/статистики/настроек на ширине до 780px, компактная шапка, сохранение черновика и двухколоночного desktop; [доказательства](mobile-web-layout-checkpoint.md).
- [x] Component suite 182 passed / 15 suites, lint и production build (включая typecheck); Chrome 320×568, 390×700, 740×360 без прокрутки страницы, сохранение ответа и переход к следующей фразе. visualViewport/cleanup проверены unit-тестом; Chrome network 8 passed, native startup/pager 1 passed после обновления API-мока.
- [x] Web опубликован; [production-проверки](mobile-web-publication-2026-10-08.md).
- [ ] Ручная приёмка на физическом телефоне с адресной строкой/экранной клавиатурой.
- [ ] Android sync/APK только по отдельной команде; версия 1.25/code35 сохранена. P0/P1/P2 целиком не закрыты.


## 08.10.2026 — публикация mobile web и восстановления STT

- [x] PR #75 merged, web/backend READY, runtime SHA и production aliases подтверждены; [доказательства](mobile-web-publication-2026-10-08.md).
- [x] Авторизованный Chrome production smoke 390/320px: панели/навигация/микрофон без переполнения; API health/auth/OpenAPI, console/runtime error logs проверены.
- [ ] Реальная речь и экранная клавиатура физического телефона.
- [ ] Android sync/APK/физическая приёмка по отдельной команде; 1.25/code35 сохранены, P0/P1/P2 целиком не закрыты.


## 08.10.2026 — компактная мягкая подсказка

- [x] Общий компонент desktop/mobile web и Android сокращён до заголовка, пары распознано/замена и кнопки справа; принятие/отмена сохранены, пояснения/raw details удалены. [Доказательства](compact-assistance-checkpoint.md).
- [x] Component, lint/typecheck/build и 4 Chrome-сценария desktop/mobile/320px/native layout проверены; результаты в checkpoint.
- [x] Web опубликован; [доказательства](assistance-publication-2026-10-08.md).
- [ ] Ручная приёмка на физическом телефоне.
- [ ] Android sync/APK по отдельной команде; 1.25/code35 сохранены, P0/P1/P2 целиком не закрыты.


## 08.10.2026 — прогресс после мягкой подсказки и несколько замен

- [x] Убрана блокировка Learner Model/mastery/streak/review interval при подтверждении STT-подсказки; итоговый текст оценивается как обычный ввод, metadata/receipts/replay сохранены. [Доказательства](assistance-mastery-checkpoint.md).
- [x] API: 2/5 подсказок и три правильных повтора дают освоение/интервал; оставшаяся ошибка не скрывается. UI: 3 независимые строки/кнопки и принятие/отмена в desktop/mobile/native layout (Chrome 4 passed). Backend/scripts 256 passed / 8 skips, assistance 34 passed, frontend 183 passed; lint/typecheck/build/diff check прошли.
- [x] Backend/web опубликованы; [доказательства](assistance-publication-2026-10-08.md).
- [ ] Реальная речь и физическая приёмка.
- [ ] Android sync/APK по отдельной команде; версия 1.25/code35 сохранена. P0/P1/P2 целиком не закрыты.


## 08.10.2026 — публикация компактных подсказок и обычного прогресса

- [x] PR #77 merged; web/backend READY, SHA/aliases, health/auth, runtime logs и авторизованный smoke проверены; [доказательства](assistance-publication-2026-10-08.md).
- [x] Production assets: 4 Chrome mock-сценария нескольких независимых подсказок прошли.
- [x] Android sync, 17 metadata/env tests и native startup/pager проверены.
- [ ] Номер нового APK согласовать отдельно (предложен 1.26/code36), затем собрать/проверить/выдать.
- [ ] Реальная речь и физическая приёмка; P0/P1/P2 не закрыты.


## 08.10.2026 — Android 1.26

- [x] Версия 1.26/code36 отдельно подтверждена; весь накопленный набор перенесён, cloud APK собран.
- [x] 17 metadata/environment tests, production API, подпись, 7 dist/6 production assets и копия Downloads проверены; [доказательства](android-1.26-release.md).
- [x] [GitHub release 1.26](https://github.com/suezergut-sys/serbian-speaking-trainer/releases/tag/v1.26), tag/target SHA и asset digest/size подтверждены; PR #79 merged.
- [ ] Физическая Android-приёмка и реальная речь; P0/P1/P2 целиком не закрыты.

## 14.10.2026 — глобальная локализация ru/en

- [x] Локальная реализация: язык первым пунктом настроек, общие web/Android компоненты и отдельный английский каталог всех 160 готовых фраз с прежними сербскими канонами.
- [x] Проверки: component tests, backend unit/integration, lint, typecheck, production build и browser smoke для desktop/mobile/Android-layout; [результаты и ограничения](english-localization-checkpoint-2026-10-14.md).
- [x] Публикация web/backend через PR #94; оба Vercel deployment READY/main на a1552f4, aliases/API/CORS/runtime logs проверены. [Доказательства](android-1.31-release.md).
- [x] Авторизованный production ru/en smoke после ручного Google-входа владельца: settings/topics/practice/statistics/phrase table, сохранение после reload, русский восстановлен, console errors отсутствуют.
- [x] Android sync/build 1.31/code41 по отдельной команде и согласованию; metadata/API/signature/assets/Downloads проверены. [Доказательства](android-1.31-release.md).
- [x] GitHub APK release v1.31, tag/target/digest/size и Downloads проверены.
- [ ] Приёмка владельцем и проверка на физическом Android-устройстве.

## 14.10.2026 — обязательное обновление обеих локалей интерфейса

- [x] В [AGENTS.md](../AGENTS.md) закреплено одновременное добавление и изменение UI-текстов на русском и английском в одном изменении, обновление каталога и проверка обеих локалей web/общего Android-интерфейса. Односторонний перевод не считается завершённой доработкой.
- [x] Проверен diff и `git diff --check`; изменены только правила и запись аудита, runtime и Android metadata не менялись. README проверен: описание двух языков остаётся актуальным.

## 14.10.2026 — исправления экранов и английского источника разбора

- [x] Домик после карусели возвращает к выбору тем без выбранной темы; поздравление крупное/белое.
- [x] Выбор ru/en до входа и сохранение в настройках; review-вход локализован в обеих версиях.
- [x] Размер исходной фразы и transcript одинаковый, форма поднята в центр desktop/mobile/shared Android-layout.
- [x] Модель получает видимый английский источник; prompt v3 привязывает разбор к словам оригинала. API/unit tests, parity 160 фраз, 251 backend tests, 207 UI tests, lint/typecheck/build, 9 browser scenarios. [Доказательства](localization-fixes-checkpoint-2026-10-14.md).
- [x] Web/backend опубликованы через [PR #97](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/97) на 05e47a4, READY/production/main; [доказательства](android-1.32-release.md).
- [x] После отдельного согласования 1.32/code42: sync/cloud APK/signature/API/bundle/release проверены; [доказательства](android-1.32-release.md).
- [ ] Физическая приёмка и реальный AI-разбор после публикации.

## 14.10.2026 — desktop темы и накопленный релиз

- [x] Desktop два столбца компактных карточек, disabled premium тема/фраза; ru/en component и 4 browser checks 1024/1366. [Доказательства](desktop-topics-checkpoint-2026-10-14.md).
- [x] Накопленные login/transcript/review/English source checks прошли; backend/scripts 293 passed / 8 skipped, Node guards 5 passed.
- [x] Production Android sync перенёс набор после 1.31 по команде владельца; metadata пока прежние.
- [x] Владелец отдельно согласовал 1.32/code42; cloud APK/signature/API/metadata/9 packaged files проверены.
- [x] [PR #97](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/97) merged на 05e47a4, frontend/backend READY с aliases, API/CORS и authorized ru/en browser smoke прошли.
- [x] [APK v1.32](https://github.com/suezergut-sys/serbian-speaking-trainer/releases/tag/v1.32) опубликован; tag/target/digest/size/обратная authenticated загрузка и Downloads совпали. [Доказательства](android-1.32-release.md).
- [ ] Физическая приёмка.

## 14.10.2026 — полнота и независимость английских подсказок

- [x] Исследована генерация/отображение: 261 отсутствующая привязка в 136 фразах; по уточнению владельца English aliases заменены независимым набором 1124 hints для 160 фраз.
- [x] Все слова кроме a/an/the покрыты, grammar notes ru/en и compound tokens; независимые English API/learning/scoring keys, проверка старых упражнений и совместимости APK.
- [x] Backend/scripts 298 passed / 8 skipped, targeted final 21 passed; UI 205 passed, targeted i18n 5 passed; lint/typecheck/build, 6 ru/en desktop/mobile/Android browser scenarios. [Доказательства](independent-english-hints-checkpoint-2026-10-14.md).
- [x] [PR #99](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/99)/[#100](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/100) merged на c0d3b6b, оба production deployments READY; aliases/API и authorized English DOM coverage проверены. [Доказательства](independent-english-hints-checkpoint-2026-10-14.md).
- [ ] Новый APK по отдельной команде; Android backlog обновлён.
- [ ] Физическая приёмка.

## 15.10.2026 — экран входа: флаги и одинаковая высота

- [x] Реализация ru/en: квадратные флаги РФ/Великобритании, тонкая золотая рамка, русский по умолчанию, сохранение выбора, центрированный локализованный review-вход.
- [x] Browser checks desktop/mobile/320px/общий Android-layout: одинаковая геометрия при смене языка, рамка, reload, формы и отсутствие horizontal overflow; 4 passed. Прежние login checks desktop/mobile/Android: 3 passed. [Доказательства](login-flags-checkpoint-2026-10-15.md).
- [x] Web опубликован через [PR #102](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/102), runtime 090e911, frontend READY/main/production с основным alias; 7 production browser checks и 4 HTTP checks прошли. [Доказательства](login-flags-checkpoint-2026-10-15.md).
- [ ] Android APK по отдельной команде; backlog обновлён.
- [ ] Ручная приёмка владельцем.

- [x] Итоговые проверки входа: UI 206 passed (20 files, single worker), backend/scripts 299 passed / 8 skipped, Node 5 passed, lint/typecheck/build. [PR #102](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/102).

## 15.10.2026 — настройки аккаунта и сокращённые описания

- [x] Удалена иконка под флагами; аккаунт и удаление — отдельные разделы; данные и выход читаемы в mobile.
- [x] Одновременно обновлены ru/en assistance/debug тексты и accessibility названия; backend правила прежние.
- [x] 12 browser checks: вход 4 layout, настройки ru/en × desktop/mobile/320px/Android, отладка с ошибкой/повтором. [Доказательства](settings-account-checkpoint-2026-10-15.md).
- [x] Итоговые проверки: UI 209 passed / 20 files, lint/typecheck/production build.
- [x] [PR #104](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/104) merged на runtime 6befe14; frontend READY/production/main, alias подтверждён. 12 production browser checks (настройки с mock API) и 4 HTTP 200. [Доказательства](settings-account-checkpoint-2026-10-15.md).
- [ ] APK по отдельной команде; backlog обновлён.
- [ ] Приёмка владельцем.

## 15.10.2026 — упражнение, подсказки, иконка повторения и календарь

- [x] Локальная реализация: круглая иконка повторения; удалены «сменить» и рамка приглашения; original постоянно сверху, ответ/перевод выровнены слева, score/verdict по центру, controls снизу.
- [x] Подсказка закрывается при outside pointer/focus, Escape и повторном нажатии; использованные слова/штраф сохранены.
- [x] Цвета календарной легенды и дней объединены общими CSS-правилами.
- [x] Проверки: UI 210 passed, backend/scripts 299 passed / 8 skipped, Node 5 passed, lint/typecheck/build; 10 новых layout/hint и 17 calendar/localization/result browser scenarios. [Доказательства](practice-layout-checkpoint-2026-10-15.md).
- [x] [PR #106](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/106), runtime SHA `46b3067f4d497b6688271fc5932198df7a1282ce`; frontend READY/main/production, основной alias подтверждён. После READY: 16 production browser scenarios с mock API, 4 HTTP checks; runtime errors 0. [Доказательства](practice-layout-checkpoint-2026-10-15.md).
- [ ] Android sync/build по отдельной команде; backlog обновлён.
- [ ] Ручная приёмка владельцем, физический Android.

## 15.10.2026 — накопленный Android-релиз 1.33

- [x] Отдельная команда на APK; весь накопленный после 1.32 набор перенесён через production Android sync, 17 metadata/environment tests и 9 Android-layout browser scenarios passed.
- [x] Владелец отдельно согласовал 1.33/code43; metadata/package/output filename/test обновлены вместе.
- [x] Cloud APK BUILD SUCCESSFUL/109 tasks; UI 210 passed, lint; metadata/API/signature/9 public assets/Downloads/SHA-256 проверены. [Доказательства](android-1.33-release.md).
- [x] [PR #108](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/108) merged на d132af3; [GitHub release v1.33](https://github.com/suezergut-sys/serbian-speaking-trainer/releases/tag/v1.33), tag/target/digest/size/authenticated download/Downloads совпали. [Доказательства](android-1.33-release.md).
- [ ] Физическая Android-приёмка и реальная речь; P0/P1/P2 целиком не закрыты.

## 16.10.2026 — компактный экран результата

- [x] Реализация общего ru/en интерфейса: удалены исходная фраза после проверки и краткое пояснение под оценкой.
- [x] 210 component tests, 18 browser checks ru/en × desktop/mobile/Android-layout × три оценки, lint, typecheck и production build. [Доказательства](compact-result-checkpoint-2026-10-16.md).
- [x] Web опубликован через PR #110, runtime bef89f2, Vercel READY/main/production и alias подтверждены; 18/18 production browser checks + HTTP smoke прошли 16.10.2026, 16:43 МСК. [Доказательства](compact-result-checkpoint-2026-10-16.md).
- [ ] Android sync/build по отдельной команде; backlog обновлён.
- [ ] Ручная приёмка владельцем и физическая проверка Android.

## 16.10.2026 — бесплатный лимит 20 фраз

- [x] Backend default/.env.example = 20; условия использования и счётчик аккаунта ru/en. [Доказательства](free-daily-limit-20-checkpoint-2026-10-16.md).
- [x] 302 backend/script tests passed, 8 skipped; 212 component tests, lint/typecheck/build; 6 browser checks ru/en desktop/mobile/Android-layout.
- [x] Backend/web опубликованы через PR #112, runtime ee234ee, оба READY/main/production и aliases подтверждены. 16.10.2026, 17:52 МСК: 6/6 production browser checks, HTTP smoke и error logs прошли. [Доказательства](free-daily-limit-20-checkpoint-2026-10-16.md).
- [ ] Статический текст условий в будущем APK и физическая приёмка отдельно.

## 17.10.2026 — Разное, 50 фраз; выпуск 1.34/code44

- [x] Реализация, ru/en переводы/подсказки, повторяемый seed и миграция; backend 306/8 skipped, Node 5, frontend 212, lint/typecheck/build, browser 10 passed. [Доказательства](android-1.34-release.md).
- [x] PR #114/#115 merged; backend/web READY на 7b75864, production БД: 50/50 новых фраз совпали, всего 210; Chrome ru/en/версия/запуск и HTTP smoke прошли. [Доказательства](android-1.34-release.md).
- [x] Production APK 1.34/code44, API/metadata/прежняя подпись/9 assets/50 IDs/Downloads проверены; GitHub v1.34-final, digest/size и обратная загрузка совпали. [Доказательства](android-1.34-release.md).
- [ ] Физическая ручная приёмка, OAuth/микрофон/реальная речь.

## 17.10.2026 — публикация лендинга и встроенного входа

- [x] Лендинг ru/en, компактные отступы, авторская история/скриншоты, встроенный Google/review login, session continuation и /app; старый домен и native callback сохранены.
- [x] 223 unit/component tests, 12 browser checks с mock API/auth, lint/typecheck/production build; Supabase allow list нового callback проверен. [Доказательства](landing-domain-release-2026-10-17.md).
- [x] PR #117/#118/#119 merged, frontend READY/production/main на 95827ea; alias serbotalk.app, 4 final root browser checks и реальный Google→/app→reload→landing→continue подтверждены. Error logs пусты. [Доказательства](landing-domain-release-2026-10-17.md).
- [ ] Ручная приёмка. Android-сборка не запрашивалась.

## 17.10.2026 — sticky-шапка и desktop 1:2

- [x] Шапка лендинга закреплена, якоря учитывают её высоту; desktop workspace 1:2, max-width 1020px.
- [x] 223 tests, lint/typecheck/build; 8 ru/en sticky/layout checks и 8 desktop ratio checks 800–1920px. [Доказательства](sticky-header-desktop-ratio-2026-10-17.md).
- [x] PR #121 merged; frontend READY/main на d98e209, serbotalk.app alias, 16 production browser checks + root sticky check, HTTP/health и пустые error logs. [Доказательства](sticky-header-desktop-ratio-2026-10-17.md).
- [ ] Приёмка владельцем; APK не запрашивался.

## 17.10.2026 — локальная перерисовка лендинга с оригинальными экранами

- [x] Первый экран со статистикой без наклона/врезок; новые RU/EN скриншоты тем, упражнения и результата, ровная галерея.
- [x] 8 JPEG 1280×2772 сохранены побайтно; 7 component tests, 12 browser checks, typecheck/build/lint; desktop/mobile local screenshots просмотрены. [Доказательства](landing-real-screens-preview-2026-10-17.md).
- [x] Локальный preview HTTP 200 открыт для просмотра.
- [ ] Приёмка и уточнения владельца. Публикация/Android не входят в текущий запрос.

## 17.10.2026 — публикация лендинга с оригинальными экранами

- [x] Цветной логотип Google Play с прозрачным фоном в обеих кнопках, сохранены RU/EN и исходные JPEG.
- [x] 7 component tests, typecheck/production build и lint.
- [x] 12 локальных browser checks RU/EN desktop/mobile/320px/Android-layout и mock вход. Публикация ниже: [доказательства](landing-real-screens-release-2026-10-17.md).
- [ ] Приёмка владельцем; Android-сборка не запрашивалась.

- [x] Выпуск оригинальных экранов и Google Play завершён: PR #123, runtime `0fa68c1`, Vercel READY/main/production и alias serbotalk.app; 8 production layout checks + 4 root checks RU/EN desktop/mobile, 9 asset hashes, HTTP и error logs. [Доказательства](landing-real-screens-release-2026-10-17.md).
## 17.10.2026 — аудит скорости web

- [x] Полный backend pytest без падений (281 collected, 8 skipped), 231 frontend tests, lint/typecheck/production build; Chrome mock flow 1 прогрев + 7 измерений, 8/8 passed.
- [x] Изолированный API benchmark: 3 прогрева + 20 измерений каждой из четырёх веток, mock AI 0/100 мс; измерены preparation/STT/analysis и цена assistance. Воспроизводимый runner добавлен; внешний network блокируется, audio не сохраняется. [Доказательства и результаты](web-performance-audit-2026-10-17.md).
- [x] Подготовлены варианты с потенциалом >10%, с разделением измеренных mock-сравнений и непроверенных production-гипотез. Telegram исключён по указанию владельца.
- [x] Реализован и опубликован exact-match bypass assistance, регрессии и paired mock benchmark подтверждены. [Доказательства](exact-transcription-fast-path-2026-10-17.md).
- [ ] Остальные ускорения и production A/B с реальными p50/p95.
- [ ] Приёмка владельцем. Публикация и Android-сборка не запрашивались; runtime и версии не менялись.

## 17.10.2026 — пропуск помощи для эталонного transcript

- [x] Реализация без AI/receipt на точных canonical/variant совпадениях; прежний comparator, диакритика/числа/отрицания сохранены. Telegram не менялся.
- [x] 59 targeted backend, 288 full backend / 8 skipped, 43 scripts tests, 5 Node guards, 231 frontend tests, lint/typecheck/build, 6 browser mock checks RU/EN/web/shared Android layout. [Доказательства](exact-transcription-fast-path-2026-10-17.md).
- [x] 17.10.2026, 22:19 МСК: [PR #129](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/129) merged, backend/web READY/production/main на `6dca0ce`, aliases подтверждены, production RU/EN и HTTP/auth smoke прошли, console/runtime error logs 0. [Доказательства](exact-transcription-fast-path-2026-10-17.md).
- [ ] Приёмка владельцем на реальной речи. Android-сборка не запрашивалась; runtime-ускорение серверное.

## 18.10.2026 — награды за успехи

- [x] Общая реализация web/Android-layout RU/EN: локальный звоночек и анимация за 100%, золотая награда 20/конфетти на 2 секунды за дневные 20 проверок, отдельные настройки. [Доказательства](success-rewards-2026-10-18.md).
- [x] 239 unit/component tests чистого Git-экспорта (247 с локальными посторонними регрессиями), lint/typecheck/production build; 6 browser-сценариев RU/EN × desktop/mobile/Android-layout, воспроизведение bundle-звука без сетевой загрузки.
- [x] 18.10.2026, 20:56 МСК: [PR #131](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/131) merged, `7a42b11`, Vercel READY/production/main, aliases подтверждены; 6 production browser mock checks, авторизованные RU/EN настройки/reload, HTTP и hash WAV, console/runtime errors 0. [Доказательства](success-rewards-2026-10-18.md).
- [x] 18.10.2026 по отдельной команде включено в согласованный APK 1.36/code46; production cloud build/API/прежняя подпись/embedded WAV/assets проверены. [Выпуск](android-1.36-release.md).
- [ ] Ручная приёмка владельцем/физическое Android-устройство.

## 18.10.2026 — центрирование успеха и APK 1.36

- [x] Общий perfect overlay перенесён внутрь панели повторения и центрирован по обеим осям; двадцатая дневная награда остаётся по центру экрана. [Доказательства](android-1.36-release.md).
- [x] Component regression, 240 frontend tests чистого Git-экспорта (248 с посторонними локальными регрессиями), lint/typecheck/build; геометрия RU/EN в 20 вариантах desktop/mobile/Android, 320–1920px, short/landscape.
- [x] Согласованы 1.36/code46; production cloud APK, metadata/API/прежняя подпись, embedded WAV и 7 dist/9 packaged public assets/Downloads проверены.
- [x] 18.10.2026: [PR #133](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/133) merged, runtime `8a0c4bb`, Vercel READY/production/main/aliases; GitHub v1.36/tag/target/server digest/size/обратная загрузка совпали. Авторизованный RU/EN UI/v1.36, HTTP/embedded WAV/CSS и console/runtime errors 0 подтверждены. [Доказательства](android-1.36-release.md).
- [x] 20/20 production browser checks на serbotalk.app/app: RU/EN × 10 разрешений/layouts, центрирование/награды/звук/таймер/настройки. Без реальных AI-вызовов и попыток; screenshot evidence просмотрены. [Доказательства](android-1.36-release.md).
- [ ] Физическая Android-приёмка.

## 19.10.2026 — сценарии наград за успех

- [x] RU/EN: первый точный 100% за сутки аккаунта — золотая галочка/Успешный старт; последующие — 100%/Верно внутри медали, отдельный score в панели убран; масштаб 110%, центр и звук сохранены. Серверный additive флаг без миграции, idempotent replay/owner scope/UTC/concurrency проверены. [Доказательства](daily-success-rewards-2026-10-19.md).
- [x] Backend 292 passed / 8 skipped, frontend 245 tests чистого Git-экспорта, lint/typecheck/build и 10 reward browser checks RU/EN web/Android-layout. [Доказательства](daily-success-rewards-2026-10-19.md).
- [x] 19.10.2026: [PR #135](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/135) merged, `9fa4a19`, backend/web READY/production/main/aliases; additive OpenAPI field проверен. [Доказательства](daily-success-rewards-2026-10-19.md).
- [x] HTTP/auth smoke, additive OpenAPI, unchanged embedded WAV SHA/CSS/JS и авторизованный UI проверены; console/runtime errors 0. [Доказательства](daily-success-rewards-2026-10-19.md).
- [x] 19.10.2026: 10/10 production reward browser checks RU/EN desktop/mobile/320px/Android narrow/landscape прошли; подтверждены start/perfect/twenty, центр/+10%, скрытый постоянный score, прежний звук и настройки. [Доказательства](daily-success-rewards-2026-10-19.md).
- [ ] Перенос в APK по отдельной команде, текущая 1.36/code46 не менялась.
- [ ] Приёмка владельцем.

## 20.10.2026 — эксперимент с моделями транскрибации

- [x] Персональный выбор из env-списка только для разрешённого debug-admin; сохранение независимо от отладки, reset/default, server-side allowlist и owner scope. Явный sr и выбранный алфавит в prompts v3; старые клиенты используют latin по умолчанию. [Доказательства](transcription-model-experiments-2026-10-20.md).
- [x] Полный quality gate, дополнительные SDK multipart/migration tests и 8 браузерных сценариев RU/EN desktop/mobile/320px/shared Android-layout. [Доказательства](transcription-model-experiments-2026-10-20.md).
- [x] 20.10.2026, 10:35 МСК: [PR #137](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/137), runtime `6f7e9ab`; backend/web READY/production/aliases, API/auth/owner RU/EN и сохранение gpt-4o-transcribe после reload, console/runtime errors 0. [Доказательства](transcription-model-experiments-2026-10-20.md).
- [ ] Сравнение реальной речи владельцем и выбор победителя.
- [ ] Перенос UI в следующий APK по отдельной команде; 1.36/code46 прежние.

## 20.10.2026 — общая STT модель и Android 1.37/code47

- [x] gpt-4o-transcribe назначена общей backend env-моделью, language=sr; production backend READY, общий default подтверждён в авторизованных настройках. Два API regression tests для обычного пользователя и обоих алфавитов. [Доказательства](android-1.37-release.md).
- [x] Владелец отдельно согласовал 1.37/code47; весь клиентский бэклог после 1.36 перенесён через android:cloud-apk. Metadata/API/прежняя подпись/7 dist и 9 public assets/embedded WAV/Downloads проверены. [Доказательства](android-1.37-release.md).
- [x] 348 backend passed / 8 skipped, 258 frontend, 5 Node guards, lint/typecheck/web build; 5 targeted version/settings tests. [Доказательства](android-1.37-release.md).
- [x] 20.10.2026, 11:59 МСК: [PR #139](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/139), runtime `92a34fd`; web READY/main/alias, v1.37 RU/EN и общий STT default, HTTP/auth smoke, console/runtime errors 0. GitHub v1.37 tag/digest/size/обратная загрузка подтверждены. [Доказательства](android-1.37-release.md).
- [ ] Физическая установка, OAuth, микрофон/звук и реальная речь.

## 23.10.2026 — персональный безлимит

- [x] Двум аккаунтам по команде владельца включён premium без административных прав. Отдельный production SELECT подтвердил обе записи и отсутствие дневного лимита. Код и Android не менялись; redeploy не требуется. [Доказательства](daily-limit-access-2026-10-23.md).

- [x] 23.10.2026: по дополнительной команде владельца безлимит включён ещё одному аккаунту без административных прав; отдельный production SELECT подтвердил результат. [Доказательства](daily-limit-access-2026-10-23.md).


## 23.10.2026 — пользовательские темы и фразы

- [x] Локально включены формы только для admin в desktop/mobile/shared Android-layout RU/EN; подготовка/preview/выбор темы/сохранение, сохранение черновика после ошибки, reset preview при правке. [Доказательства и описание](custom-content-audit-2026-10-23.md).
- [x] Исправлена валидация пробелов и безопасный отказ при невалидном/пустом/слишком длинном переводе; проверены owner scope, trainable custom topic и перенос дубля со сбросом серии.
- [x] Full frontend 277 passed, backend 312 passed / 8 skipped до финального расширения regressions; последние targeted backend 26 passed; lint/typecheck/build; 6 браузерных mock сценариев RU/EN × desktop/mobile/shared Android-layout.
- [x] Доверие к canonical при save устранено серверным preparation_id; лимиты личного каталога реализованы. [Доказательства](custom-content-limits-2026-10-23.md).
- [ ] Отдельно решить серверные роли/частоту prepare; API пока допускает любой вошедший аккаунт.
- [x] Дубли сохраняют canonical/прогресс, неявный перенос (включая каталожную карточку) закрыт; конкурентные квоты SQLite проверены. [Доказательства](custom-content-limits-2026-10-23.md).
- [x] Web/backend опубликованы через [PR #143](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/143), `69ff666`, Ready/main/aliases; авторизованный UI и 6 production browser mock checks подтверждены. [Доказательства](custom-content-limits-2026-10-23.md).
- [ ] Ручная приёмка владельцем с реальным переводом.
- [ ] Android build/устройство — по отдельной команде; внесено в backlog, версия не менялась.


## 23.10.2026 — личный каталог: 15 слов, 5 тем × 30 фраз, удаление

- [x] Новое save-body только preparation_id/topic_id; canonical/варианты/hints берутся с сервера, owner scope/expiry/replay/подмена проверены. Модель/миграция a910bc57d302 и roundtrip upgrade/downgrade проверены. [Доказательства](custom-content-limits-2026-10-23.md).
- [x] Лимиты 15 слов и 5 личных тем × 30 фраз (включая выученные), максимум 150; добавление только в личные темы. UI RU/EN показывает счётчики, сообщения лимитов и переход к удалению.
- [x] Owner-scoped удаление фразы и темы со всеми карточками, подтверждение/отмена/ошибка/retry; preset и чужой каталог защищены. История попыток сохранена, stale/in-flight ответ не воскрешает карточку.
- [x] Дубликаты не меняют canonical/прогресс и не переносят карточку автоматически. Два конкурирующих запроса на последнее место сериализуются на SQLite (ровно 5 тем/30 фраз).
- [x] Финальные full frontend 289 passed, backend 328 passed / 8 skipped, targeted manager 3 passed; lint/typecheck/build/diff check и 6 browser mock RU/EN desktop/mobile/shared Android-layout. [Доказательства](custom-content-limits-2026-10-23.md).
- [x] Backend/web Ready/main на `69ff666` через [PR #143](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/143); a910bc57d302 применена, seed 0/0/0, HTTP/OpenAPI/auth и admin RU/EN UI, 6 production browser mock checks, console/runtime errors 0. [Доказательства](custom-content-limits-2026-10-23.md).
- [ ] Приёмка владельцем с реальным переводом.
- [ ] Production/PostgreSQL нагрузка и отдельная политика server role/rate limit для prepare.
- [ ] Android APK/устройство — по отдельной команде; backlog обновлён, версия не менялась.

## 24.10.2026 — накопленные правила рабочих копий (PR #60)

- [x] Правила и исторические доказательства PR #60 перенесены в общий PR #145, без отката Android metadata и актуальной документации. [Статус](workspace-consistency-checkpoint.md).
- [x] Recovery snapshot `506afa7` сохранён/pushed, основная папка обновлена main. Все 12 копий проверены, финальная повторная проверка следует за merge доказательств; [отчёт](android-1.39-release.md).

## 24.10.2026 — отдельная вкладка Premium

- [x] Реализация RU/EN: вкладка и crown, free-offer/disabled BUY, premium/admin creation и topic-filtered исходники/удаление, домашние личные темы/reload. [Доказательства](premium-tab-2026-10-24.md).
- [x] 12 browser mock scenarios desktop/mobile/shared Android, component regressions без AI.
- [x] Финальный quality gate: 377 backend/scripts, 5 Node guards, 304 frontend tests, lint/typecheck/build.
- [x] Web опубликован через PR #147, runtime 50c8e2a, Vercel Ready/alias/SHA подтверждены; HTTP и 12 production browser mock scenarios прошли, авторизованный каталог владельца проверен. [Доказательства](premium-tab-2026-10-24.md).
- [ ] Android production build/sync и физическая приёмка — отдельная команда.

## 24.10.2026 — домашние темы Premium

- [x] Удалены домашние карточки создания; личные темы premium/admin отмечены тонкой золотой рамкой. [Доказательства](premium-home-2026-10-24.md).
- [x] 306 frontend tests, lint/typecheck/build и 21 browser mock scenarios RU/EN прошли.
- [x] PR #149, web runtime 7eef170 Ready/production/alias/SHA; HTTP и 18 production browser scenarios прошли, авторизованный EN home без creation cards проверен. [Доказательства](premium-home-2026-10-24.md).
- [ ] Android build/sync/физическая приёмка — отдельный выпуск.

## 24.10.2026 — Premium 100 и роль в админке

- [x] Resolver лимита premium100/free20/admin unlimited, additive admin daily_limit, RU/EN premium роль; расход/UTC/reservations сохраняются. [Доказательства](premium-100-2026-10-24.md).
- [x] 383 backend/scripts, 9 skipped; 5 Node guards; 310 frontend tests; lint/typecheck/build; 22 browser mock scenarios RU/EN.
- [x] PR #151, runtime 82edc87; backend/web Ready/alias/SHA, production env100, HTTP/schema и 22 browser checks прошли. [Доказательства](premium-100-2026-10-24.md).
- [x] Ровно четыре заданных аккаунта назначены/подтверждены premium в Supabase; настоящий admin UI показывает всем Premium user и 0 / 100, история/расход сохранены.
- [ ] Android sync/build/физическая приёмка — отдельные статусы.

## 25.10.2026 — двуязычные названия личных тем

- [x] Перевод/валидация при create, хранение RU/EN, migration 6ccb82f56983 и защищённый downgrade; title helper/все экраны/legacy fallback. [Доказательства](bilingual-topic-titles-2026-10-25.md).
- [x] 393 backend/scripts, 9 skipped, 5 Node guards; 315 frontend tests; lint/typecheck/build; 12 browser scenarios RU/EN; отдельный live AI smoke RU↔EN без DB writes.
- [x] PR #153, runtime 1d8d8fa: backend/web Ready/alias/SHA, migration 6ccb82f56983 и Supabase version/schema подтверждены; HTTP и 12 production browser scenarios, авторизованная EN форма/legacy fallback проверены. [Доказательства](bilingual-topic-titles-2026-10-25.md).
- [x] Реальный AI adapter проверен двумя техническими названиями RU↔EN, не в автотестах.
- [ ] Физический Android — отдельная приёмка следующего APK.

## 27.10.2026 — аудит коротких контекстных подсказок

- [x] Проверены все 210 preset-фраз в RU/EN и 9 личных фраз; подготовлены короткие фрагменты, canonical guards, versioned prompts, общий клиент/API и безопасный backfill. [Доказательства и отдельные статусы](short-context-hints-2026-10-27.md).
- [x] 469 backend tests, 9 skipped; 344 frontend tests; 18 browser scenarios; Node guards, lint/typecheck/build. [Результаты](short-context-hints-2026-10-27.md).
- [x] Исходники `c7f7403` отправлены, [PR #169](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/169) MERGEABLE/CLEAN; CI checks не настроены. Все 12 копий чистые на актуальном main `fedf249`, recovery не требовались. [Доказательства](short-context-hints-2026-10-27.md).
- [x] PR #169 merged; backend/web Ready на `f1d90be`, production-каталог и 9 личных карточек исправлены; связанные snapshots обновлены, повторный apply 0/0/0. Настоящий аккаунт RU/EN, 18 production browser scenarios, HTTP/OpenAPI и runtime errors=0 проверены. [Доказательства](short-context-hints-2026-10-27.md).
- [ ] Приёмка владельцем на следующих учебных ответах; реальная речь/AI-проверка в этом выпуске не запускались.
- [ ] Android build/устройство — только по отдельной команде; backlog обновлён.

## 27.10.2026 — Android 1.41 и рублёвая цена

- [x] Владелец отдельно согласовал 1.41/code51. Android free — только оплата на сайте; RU/EN, Browser.open, состояние ошибки и сохранение paid-каталога проверены. Рублёвая цена вынесена в nested env override 500.00 без раскрытия закрытых реквизитов. [Доказательства](android-1.41-release.md).
- [x] `pnpm android:cloud-apk` 1.41/code51, metadata/API/11 assets/Browser/Share/signature/SHA256 и Downloads проверены; 120 финальных App/Android tests passed. [Доказательства](android-1.41-release.md).
- [x] PR #171 merged, GitHub v1.41 latest опубликован; digest, обратная загрузка APK и tag на `c4f33b2` проверены. [Доказательства](android-1.41-release.md).
- [x] Web/backend production Ready на `c4f33b2`; ожидающая оплаты заявка исправлена на 500.00 RUB, повторный apply 0, отменённая сохранена. HTTP 200/401 и runtime errors=0. [Доказательства](android-1.41-release.md).
- [x] 11 неактивных worktree чистые и синхронизированы с runtime SHA; после documentation-only PR повторяется финальная сверка всех 12 копий с origin/main. Исторические ветки сохранены, recovery не потребовались. [Доказательства](android-1.41-release.md).
- [ ] Физическая приёмка устройства/браузера/возврата после реальной оплаты — отдельно.


## 27.10.2026 — мягкие подсказки на первом входе

- [x] Для нового профиля подсказки включены при первом входе web/Android; существующий выбор сохранён. 30 backend tests, 14 shared UI tests RU/EN и production web build/typecheck passed. [Доказательства](default-soft-hints-2026-10-27.md).
- [x] Commit/push и [PR #174](https://github.com/suezergut-sys/serbian-speaking-trainer/pull/174), MERGEABLE/CLEAN, checks не назначены. [Доказательства](default-soft-hints-2026-10-27.md).
- [x] PR #174 merged; backend READY `62248b1`, alias/SHA/HTTP и авторизованные настройки проверены, error logs=0. [Доказательства](default-soft-hints-2026-10-27.md).
- [ ] Ручная production-приёмка первого входа в web и текущем Android APK после backend-публикации. Новый Android sync/build не требуется.

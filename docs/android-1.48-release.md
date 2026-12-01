# Android 1.48 (versionCode 58) — подписанный AAB для Google Play

01.12.2026 владелец отдельно согласовал 1.48 (58). Версия включает раздел «Слова», сохранение из подсказок, интервальное повторение, направление RU/EN → сербский и подсветку формы слова в примере. Заметки [«Что нового»](android-1.48-play-notes.txt) готовы на RU/EN. Они сохранены рядом с AAB в Downloads.

- [x] Production sync и `bundleProdRelease` через `scripts/build-android-play-aab.ps1`. Исходный SHA AAB `90cafd36cf8ddc65bb5f06a157924cb12eca8f08`. Соответствующий выпуск web/API на `3795fe0`. Последующие коммиты для Android содержат документацию.
- [x] `SerboTalk-android-1.48.aab` сохранён в Downloads. Размер 3 495 871 байт. SHA-256 `9f6daa283c18aa348f851471ec21077275f5ba4abc4890da3e9150041fd5d60b`. Копия совпадает с подписанным выходом сборки.
- [x] Bundletool validate/manifest и jarsigner прошли. Package `com.serbiantalk.trainer`, 1.48/code58, min SDK 24, target SDK 36. Сертификат загрузки SHA-256 `aa7aa2702faafb0270d967d3f4d9a318f24ce26148084acfae304f55e378cf62` совпадает с предыдущим AAB, принятым Google Play. Предупреждение Java о самоподписанном upload-сертификате ожидаемое.
- [x] Все 10 web assets совпали с Android build. В пакете production HTTPS API, подсветка примера и актуальное оформление ответа; testlab и mixed content отсутствуют. Девять тестов manifest/settings прошли. Общий интерфейс также проверен в 12 браузерных сценариях.
- [ ] Загрузка, выбор канала, отправка на проверку и публикация в Google Play.
- [ ] Установка из Google Play и приёмка на физическом телефоне.

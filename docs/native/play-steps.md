# Google Play: шаги до публикации (личный аккаунт)

Имя пакета `app.thecaw`. Тексты карточки и анкеты: `docs/android/store-listing.md`, `docs/android/families-and-data-safety.md` (писались под TWA, подходят и для Capacitor, assetlinks.json не нужен). Иконки и feature graphic: `native/assets/store/`.

## Что делает владелец
1. Слить PR с этим файлом (нужен workflow `native-android-release` в main).
2. Создать ключ загрузки (upload key). Нужен Java (https://adoptium.net, Temurin 21). В терминале: `keytool -genkeypair -v -keystore caw-upload.keystore -alias caw-upload -keyalg RSA -keysize 2048 -validity 10000`. Придумать пароль, записать его в менеджер паролей. Файл caw-upload.keystore хранить в двух местах вне репозитория. Потеря ключа лечится через поддержку Google, но лучше не терять.
3. В GitHub: Settings, Secrets and variables, Actions, New repository secret, четыре секрета: `ANDROID_KEYSTORE_BASE64` (содержимое файла в base64: macOS `base64 -i caw-upload.keystore | pbcopy`, Windows PowerShell `[Convert]::ToBase64String([IO.File]::ReadAllBytes("caw-upload.keystore")) | Set-Clipboard`), `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (caw-upload), `ANDROID_KEY_PASSWORD` (тот же пароль, если не задавали другой).
4. Actions, native-android-release, Run workflow. Через ~10 минут скачать артефакт `thecaw-release-aab` (внутри файл .aab).
5. Play Console, создать приложение: название The Caw, язык English (United States), приложение (не игра), бесплатное. Принять декларации.
6. Раздел «Политика» и «Контент приложения»: политика конфиденциальности https://thecaw.app/privacy.html; реклама: нет; доступ к приложению: всё открыто без входа; возрастная анкета (рейтинг); целевая аудитория: 6-8 и 9-12 лет (включится программа «Для семей»); безопасность данных по `families-and-data-safety.md`; категория «Образование»; контакт hello@thecaw.app.
7. Карточка (Главная страница в магазине): тексты en, ru, sr из store-listing.md, иконка 512 и feature graphic из `native/assets/store/`, скриншоты (после выбора вёрстки; можно временные).
8. Тестирование, Закрытое тестирование, создать дорожку, список тестировщиков (адреса Gmail, до 12 и больше), новый релиз, включить Play App Signing, загрузить .aab, отправить на проверку. Отправить тестировщикам ссылку-приглашение.
9. Через 14 дней после того, как минимум 12 человек стали участниками теста и не выходили: «Подать заявку на доступ к рабочей версии» (анкета), затем релиз в продакшн, проверка Google занимает от одного дня до недели.

## Что делаю я
- Сборка и подпись в CI, новый versionCode при каждом запуске; новая сборка при каждом изменении, пока идёт тест.
- Тексты, анкеты, иконки, скриншоты в нужных размерах (скриншоты переснять после выбора вёрстки и после 7 января).
- Данные для виджетов и сам код виджетов; исправление замечаний Google.

## Тестировщики
Нужны 12 (лучше 15-20, потому что кто-то выйдет) людей с Android и Google-аккаунтом, которые примут приглашение и не удалят приложение 14 дней подряд. Подойдут родители детей из теста, друзья, родственники, коллеги. Им не нужно ничего делать, кроме как принять приглашение и иногда открыть приложение; удаление или выход из теста сбрасывает их 14 дней.

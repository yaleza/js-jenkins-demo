# JS Jenkins Demo

Учебный JavaScript-проект: корзина и скидки, шесть unit-тестов на Playwright Test (без запуска браузера), JUnit и Allure.

## Локально на Mac

Установи Node.js (предпочтительно актуальную LTS-версию), Git и проверь `node -v` и `npm -v`.

```sh
npm install
npm test
```

Первый `npm install` создаст `package-lock.json`. Добавь его в Git для воспроизводимых установок.

## GitHub

Создай новый пустой репозиторий `js-jenkins-demo` на GitHub, без README, и скопируй его HTTPS URL. В каталоге проекта выполни:

```sh
git init
git add .
git commit -m "Add JavaScript tests and Jenkins pipeline"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

## Jenkins

1. Запусти Controller и агент `laptop-demo`. Node.js и npm должны быть доступны агенту в PATH (перезапусти его после установки Node.js). Агенту нужна метка `laptop-demo`, совпадающая с Jenkinsfile (обычно это также имя узла).
2. Установи плагины Git, Pipeline, JUnit и Allure. В Manage Jenkins → Tools добавь инструмент Allure с автоматической установкой (для этого примера выбери Allure 2).
3. New Item → Pipeline, имя `js-jenkins-demo`.
4. Definition → Pipeline script from SCM → Git. Repository URL — URL твоего репозитория; если он закрытый, настрой Credentials в Jenkins. Branch Specifier: `*/main`. Script Path: `Jenkinsfile`.
5. Save → Build Now. Console Output покажет запуск тестов, а в результате сборки будут Test Result и Allure Report.

Все шесть тестов должны пройти. Чтобы увидеть падение сборки, временно измени ожидаемый результат в одном тесте, сделай commit/push и запусти сборку снова. Затем верни правильное значение и повтори.

describe('Проверка авторизации', function () {
    it('Позитивный кейс авторизации', function () {
         cy.visit('https://login.qa.studio/'); // зашли на сайт
         cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //Проверяю цвет кнопки восстановить пароль

         cy.get('#mail').type('german@dolnikov.ru'); //Ввели верный логин
         cy.get('#pass').type('qa_one_love1'); //Ввели верный пароль
         cy.get('#loginButton').click(); //Нажать войти

         cy.get('#messageHeader').contains('Авторизация прошла успешно'); //Проверяю, что после авторизации вижу текст
         cy.get('#messageHeader').should('be.visible'); //Текст виден пользователю
         cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //есть крестик и он виден
    })

    it('Проверка восстановления пароля', function () {
         cy.visit('https://login.qa.studio/'); // зашли на сайт
         cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //Проверяю цвет кнопки восстановить пароль

         cy.get('#forgotEmailButton').click(); //Нажать восстановить пароль
         cy.get('#mailForgot').type('german@dolnikov.ru'); //Ввожу почту для восстановления
         cy.get('#restoreEmailButton').click(); //Нажать Отправить код
        
         cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); //Проверяю, что текст совпадает
         cy.get('#messageHeader').should('be.visible'); //Текст виден пользователю
         cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //есть крестик и он виден
     })
    
     it('Верный логин и неверный пароль', function () {
         cy.visit('https://login.qa.studio/'); // зашли на сайт
         cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //Проверяю цвет кнопки восстановить пароль

         cy.get('#mail').type('german@dolnikov.ru'); //Ввели верный логин
         cy.get('#pass').type('qa_one_love7'); //Ввели неверный пароль
         cy.get('#loginButton').click(); //Нажать войти

         cy.get('#messageHeader').contains('Такого логина или пароля нет'); //Проверяю, что после авторизации вижу текст
         cy.get('#messageHeader').should('be.visible'); //Текст виден пользователю
         cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //есть крестик и он виден
     })

     it('Неверный логин и верный пароль', function () {
         cy.visit('https://login.qa.studio/'); // зашли на сайт
         cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //Проверяю цвет кнопки восстановить пароль

         cy.get('#mail').type('german@dolnikov11.ru'); //Ввели неверный логин
         cy.get('#pass').type('qa_one_love1'); //Ввели верный пароль
         cy.get('#loginButton').click(); //Нажать войти

         cy.get('#messageHeader').contains('Такого логина или пароля нет'); //Проверяю, что после авторизации вижу текст
         cy.get('#messageHeader').should('be.visible'); //Текст виден пользователю
         cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //есть крестик и он виден
     })

     it('Проверка на валидацию', function () {
         cy.visit('https://login.qa.studio/'); // зашли на сайт
         cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //Проверяю цвет кнопки восстановить пароль

         cy.get('#mail').type('germandolnikov.ru'); //Ввели логин без собачки
         cy.get('#pass').type('qa_one_love1'); //Ввели верный пароль
         cy.get('#loginButton').click(); //Нажать войти

         cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); //Проверяю, что после авторизации вижу текст
         cy.get('#messageHeader').should('be.visible'); //Текст виден пользователю
         cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //есть крестик и он виден
     })

      it('Приведение к строчным буквам в логине', function () {
         cy.visit('https://login.qa.studio/'); // зашли на сайт
         cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //Проверяю цвет кнопки восстановить пароль

         cy.get('#mail').type('GerMan@Dolnikov.ru'); //Ввели верный логин со строчными буквами
         cy.get('#pass').type('qa_one_love1'); //Ввели верный пароль
         cy.get('#loginButton').click(); //Нажать войти

         cy.get('#messageHeader').contains('Авторизация прошла успешно'); //Проверяю, что после авторизации вижу текст
         cy.get('#messageHeader').should('be.visible'); //Текст виден пользователю
         cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //есть крестик и он виден
    })

 })
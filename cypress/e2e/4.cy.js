describe('Неверный логин и верный пароль', function () {

    it('Авторизация с невалидным логином и валидным паролем', function () {
     cy.visit('https://login.qa.studio/');
        cy.get('#mail').type('german@dolnkov.ru');
        cy.get('#pass').type('qa_one_love1');
        cy.get('#loginButton').click();
        cy.get('#messageHeader').should('be.visible');
        cy.get('#messageHeader').contains('Такого логина или пароля нет');
    })
})
describe('Верный логин и неверный пароль', function () {

    it('Авторизация с валидным логином, но невалидным паролем', function () {
     cy.visit('https://login.qa.studio/');
    cy.get('#mail').type('german@dolnikov.ru');
        cy.get('#pass').type('qa_two_love1');
        cy.get('#loginButton').click();
        cy.get('#messageHeader').should('be.visible');
        cy.get('#messageHeader').contains('Такого логина или пароля нет');
    })
})
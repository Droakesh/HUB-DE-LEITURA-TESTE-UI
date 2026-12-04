/// <reference types="cypress"/> 
import { faker } from '@faker-js/faker';
import CadastroPage from '../support/pages/cadastro-page';

describe('Funcionalidade: cadastro hub de leitura', () => {

    beforeEach(() => {
        CadastroPage.visitarpaginacadastro()
    });

    afterEach(() => {
        cy.screenshot()
    });

    it('deve realizar o cadastro com sucesso usando JS', () => {
        let email = `teste${Date.now()}@teste.com`
        cy.get('#name').type('Ryan Leal');
        cy.get('#email').type(email)
        cy.get('#phone').type('1234567890')
        cy.get('#password').type('Teste@123')
        cy.get('#confirm-password').type('Teste@123')
        cy.get('#terms-agreement').check()
        cy.get('#register-btn').click()
        cy.url().should('include', '/dashboard')
    });

    it('deve realizar o cadastro com sucesso usando faker', () => {
        let nome = faker.person.fullName()
        let email = faker.internet.email()
        cy.get('#name').type(nome)
        cy.get('#email').type(email)
        cy.get('#phone').type('1234567890')
        cy.get('#password').type('Teste@123')
        cy.get('#confirm-password').type('Teste@123')
        cy.get('#terms-agreement').check()
        cy.get('#register-btn').click()
        cy.url().should('include', '/dashboard')
        cy.get('#user-name').should('contain', nome)
    });
    it('deve realizar o cadastro com sucesso usando comando customizado', () => {
        let name = faker.person.fullName({ sex: 'male' })
        let email = `teste${Date.now()}@teste.com`
        cy.preenchercadastro(
            name,
            email,
            '4123412',
            'Teste@123',
            'Teste@123'
        )
        cy.url().should('include', '/dashboard')

    });

    it('deve fazer cadastro com sucesso usando page object', () => {
        let email = `teste${Date.now()}@teste.com`
        CadastroPage.PreencherCadastro('Ryan Leal', email, '1198523523', 'senha123', 'senha123');
        cy.url().should('include', '/dashboard')
    });

    it('deve validar mensagem ao cadastrar sem preencher nome', ()=> {
    CadastroPage.PreencherCadastro('', 'teste@teste.com', '1198523523', 'senha123', 'senha123');
    cy.get(':nth-child(1) > .invalid-feedback').should('contain', 'Nome deve ter pelo menos 2 caracteres')
  });
});

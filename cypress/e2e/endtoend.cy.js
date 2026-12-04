/// <reference types="cypress"/>
import { faker } from '@faker-js/faker';
import CadastroPage from '../support/pages/cadastro-page';

describe('Funcionalidade: fluxo end-to-end do Hub de Leitura', () => {

    beforeEach(() => {
        CadastroPage.visitarpaginacadastro()   // 1. acessar cadastro
    });

    it('deve cadastrar um usuário e fazer login com sucesso', () => {
        const nome = faker.person.fullName()
        const email = faker.internet.email()
        const senha = 'Teste@123'

        // 2. preencher e validar o cadastro
        cy.preenchercadastro(nome, email, '1198523523', senha, senha)
        cy.url().should('include', '/dashboard')

        // 3. acessar login
        cy.visit('login.html')

        // 4. preencher e validar o login
        cy.get('#email').type(email)
        cy.get('#password').type(senha)
        cy.get('#login-btn').click()
        cy.url().should('include', '/dashboard')
    });
});
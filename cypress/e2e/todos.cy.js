/// <reference types="cypress" />

describe('Todos page', () => {
  it('adds and toggles a todo', () => {
    cy.visit('/todos')
    cy.findByPlaceholderText('Нове завдання...').type('Вивчити React{enter}')
    cy.contains('Вивчити React').should('exist')
    cy.contains('Вивчити React').parent().find('input[type="checkbox"]').check()
    cy.contains('Вивчити React').should('have.css', 'text-decoration').and('match', /line-through/)
  })
})

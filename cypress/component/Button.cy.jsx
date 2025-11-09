/// <reference types="cypress" />
import Button from '../../src/shared/Button.jsx'

describe('Button component', () => {
  it('renders text and reacts to click', () => {
    const onClick = cy.stub().as('click')
    cy.mount(<Button onClick={onClick}>Натисни</Button>)
    cy.contains('Натисни').click()
    cy.get('@click').should('have.been.calledOnce')
  })
})

function getVisibleSearchBox() {
  return cy
    .get('textarea[name="q"]:visible, input[name="q"]:visible')
    .first();
}

function acceptConsentIfPresent() {
  cy.get('body', { timeout: 3000 }).then(($body) => {
    const labels = /accept all|i agree|全部接受|接受全部|同意/i;
    const consentButton = [...$body.find('button, [role="button"]')].find(
      (element) => {
        const text = element.innerText || '';
        const ariaLabel = element.getAttribute('aria-label') || '';

        return labels.test(`${text} ${ariaLabel}`);
      }
    );

    if (consentButton) {
      cy.wrap(consentButton).click({ force: true });
    }
  });
}

describe('Google search', () => {
  it('opens Google and submits a search for AI', () => {
    cy.visit('/ncr?hl=en');
    acceptConsentIfPresent();

    getVisibleSearchBox().should('be.visible').clear().type('AI{enter}');

    cy.location('href', { timeout: 10000 }).should((href) => {
      expect(href).to.match(/google\.com\/(search\?|sorry\/index)/);
    });

    cy.location('pathname').then((pathname) => {
      if (pathname.includes('/sorry/')) {
        cy.contains(
          /our systems have detected unusual traffic|about this page/i
        ).should('be.visible');
        return;
      }

      cy.location('search').should((search) => {
        expect(search).to.match(/(?:\?|&)q=AI(?:&|$)/);
      });

      getVisibleSearchBox().should('have.value', 'AI');
    });
  });
});

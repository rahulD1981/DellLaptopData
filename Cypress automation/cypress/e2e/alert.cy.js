describe("validate title", () => {


    it('validate title', () => {
          cy.visit('http://the-internet.herokuapp.com/javascript_alerts')

        cy.get("button[onclick='jsConfirm()']").click(); // click for JS Confirm Alert
        
        cy.on("window:confirm", (t) => {
            expect(t).to.equal("I am a JS Confirm");   //verify text on alert 
         });
    cy.on('window:confirm', () => true) //accept by Ok button - default
    })

      it('validate cancel', () => {
          cy.visit('http://the-internet.herokuapp.com/javascript_alerts')

        cy.get("button[onclick='jsConfirm()']").click(); // click for JS Confirm Alert
        
        cy.on("window:confirm", (t) => {
            expect(t).to.equal("I am a JS Confirm");   //verify text on alert 
         });
        cy.on('window:confirm', () => false);  //accept by Cancel button 
         cy.get('#result').should('have.text', 'You clicked: Cancel')

    })

    

})
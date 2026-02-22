describe("validate title", () => {


    it('validate title', () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/')

        cy.title().should('eq', 'OrangeHRM')
        cy.url().should('include', 'orangehrmlive.com')
        cy.url().should('contain', 'orangehrmlive.com')
        cy.url().should('not.contain', 'kkkkkkk')
        cy.get("button[type='submit']").should('be.visible')
        // cy.get("button[type='submit']").should('have.xpath','1')

        cy.get("input[placeholder='Username']").type("Admin")  // enter text into username
        cy.get("input[placeholder='Username']").should('have.value', 'Admin') //value check


        //
        cy.get("input[placeholder='Username']").should('have.value', 'Admin') //value check

        cy.get("input[placeholder='Username']").then(($input) => {
            const val = $input.val();   // jQuery method to get input value
            expect(val).to.equal("Admin");
            assert.equal(val, "Admin")
        })
        //


    })


    it('validate title', function()  {
        cy.visit('https://opensource-demo.orangehrmlive.com/')
                //cy.get("input#monday").should('be.visible')

        //Selecting single check box - monday
       // cy.get("input#monday").check().should('be.checked')

        //Unselecting checkbox
       // cy.get("input#monday").uncheck().should('not.be.checked')

           //cy.get("input.form-check-input[type='checkbox']").check().should('be.checked')
        //cy.get("input.form-check-input[type='checkbox']").uncheck().should('not.be.checked')
 // cy.get("input.form-check-input[type='checkbox']").first().check().should('be.checked')
   //     cy.get("input.form-check-input[type='checkbox']").last().check().should('be.checked')

//   cy.get('.select2-search.select2-search--dropdown').type('Japan').type('{enter}')
   
 //cy.get('.suggestion-title').contains('Delhi University').click()
 //  cy.wait(3000)
})

})
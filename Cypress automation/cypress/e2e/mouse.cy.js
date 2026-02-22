describe("validate title", () => {


    it('validate title', () => {
      cy.visit('https://www.amazon.in/')
      cy.get('#nav-link-amazonprime').trigger('mouseover').click(); //mouse hover
      cy.get('#nav-link-amazonprime').trigger('contextmenu')    // right click
       cy.get('#nav-link-amazonprime').rightclick()
       cy.get('#nav-link-amazonprime').trigger('doubleclick').click();
       cy.get('#nav-link-amazonprime').dblclick();
        cy.get('#box6').drag('#box106', {force: true});
         cy.get('#footer').scrollIntoView();
      cy.wait(2000)
      cy.screenshot()
    })
    it('validate title', () => {
            cy.get('#file-upload').attachFile("test1.pdf"); 
               cy.get('#filesToUpload').attachFile(["test1.pdf","test2.pdf"])
    })


})
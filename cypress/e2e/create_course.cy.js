describe('Courses List', () => {
  it('should return the list of courses when requested', () => {
    // Başlangıç beklemesi
    cy.wait(2000)
    
    // API'ye GET isteği gönder
    cy.request({
      method: 'GET',
      url: 'http://localhost:3000/api/v1/courses',
      failOnStatusCode: false
    }).then((response) => {
      // Bekleme
      cy.wait(2000)
      
      // API should return 200 status
      expect(response.status).to.eq(200)
      
      // Bekleme
      cy.wait(1500)
      
      // Response should be an array
      expect(response.body).to.be.an('array')
      
      // Bekleme
      cy.wait(1500)
      
      // If there are courses, verify the structure
      if (response.body.length > 0) {
        const course = response.body[0]
        expect(course).to.have.property('id')
        
        // Bekleme
        cy.wait(1000)
        
        expect(course).to.have.property('title')
        
        // Bekleme
        cy.wait(1000)
        
        // Teacher bilgisi de olabilir
        if (course.teacher) {
          expect(course.teacher).to.have.property('id')
          expect(course.teacher).to.have.property('name')
        }
      }
      
      // Son bekleme
      cy.wait(1000)
    })
  })
})

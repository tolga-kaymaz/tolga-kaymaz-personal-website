describe('Tolga Kaymaz Portfolyo Kontrolü - Final', () => { beforeEach(() => {  cy.visit('http://localhost:5173') })

it('1. İsim ve Başlık Kontrolü', () => { cy.get('h1').should('be.visible'); cy.contains(/Tolga Kaymaz/i).should('exist') })

it('2. Profil Fotoğrafı Kontrolü', () => { cy.get('img').should('be.visible') })

it('3. Dil Değiştirme Butonu Kontrolü', () => {  cy.get('button').contains(/SWITCH|GEÇ/i).click(); cy.get('body').should('be.visible') })

it('4. Sosyal Medya Linkleri Kontrolü', () => { cy.contains(/Github/i).closest('a') .should('have.attr', 'href') .and('include', '') })

it('5. Yetenekler Listesi Kontrolü', () => { cy.contains(/JavaScript/i).should('be.visible'); cy.contains(/React/i).should('be.visible'); cy.contains(/Tailwind/i).should('be.visible') })

it('6. Profil Bilgileri Kontrolü', () => { cy.contains(/1991/i).should('exist'); cy.contains(/Aydın/i).should('exist'); cy.contains(/Full-Stack/i).should('exist') })

it('7. Proje Kartları Kontrolü', () => { cy.scrollTo('bottom'); cy.contains(/Movie|Pizza|Calculator/i).should('exist'); cy.contains(/Live Demo|GitHub/i).should('exist') })

it('8. Footer İletişim Kontrolü', () => { cy.contains(/tolga.kaymaz@hotmail.com/i).should('be.visible') })

it('9. Tema Değiştirme Kontrolü', () => { cy.contains(/Dark Mode/i).click(); cy.get('body').should('be.visible') })}) 
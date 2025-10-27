const { expect } = require('chai');
const HomePage = require('../pageobjects/HomePage');
const SwipePage = require('../pageobjects/SwipePage');
const Utils = require('../helpers/Utils');

describe('Swipe Screen Tests', () => {
    beforeEach(async () => {
        Utils.logInfo('Navegando para Swipe');
        await HomePage.goToSwipe();
        await Utils.wait(2000);
    });
    
    it('should navigate to swipe screen', async () => {
        Utils.logStep('Verificar tela de swipe');
        
        const isDisplayed = await SwipePage.isElementDisplayed(SwipePage.cardsContainer);
        expect(isDisplayed).to.be.true;
        
        Utils.logInfo('Tela de swipe verificada');
    });
    
    it('should perform 4 swipes right then 4 swipes left', async () => {
        Utils.logStep('Realizar 4 swipes DIREITA + 4 swipes ESQUERDA');
        
   
        Utils.logInfo('🔵 Iniciando swipes para DIREITA');
        
        await SwipePage.swipeRight();
        await Utils.wait(800);
        Utils.logInfo('✅ Swipe RIGHT 1/4');
        
        await SwipePage.swipeRight();
        await Utils.wait(800);
        Utils.logInfo('✅ Swipe RIGHT 2/4');
        
        await SwipePage.swipeRight();
        await Utils.wait(800);
        Utils.logInfo('✅ Swipe RIGHT 3/4');
        
        await SwipePage.swipeRight();
        await Utils.wait(800);
        Utils.logInfo('✅ Swipe RIGHT 4/4');
        
        await Utils.wait(1000); 
        
    
        Utils.logInfo('🔵 Iniciando swipes para ESQUERDA');
        
        await SwipePage.swipeLeft();
        await Utils.wait(800);
        Utils.logInfo('✅ Swipe LEFT 1/4');
        
        await SwipePage.swipeLeft();
        await Utils.wait(800);
        Utils.logInfo('✅ Swipe LEFT 2/4');
        
        await SwipePage.swipeLeft();
        await Utils.wait(800);
        Utils.logInfo('✅ Swipe LEFT 3/4');
        
        await SwipePage.swipeLeft();
        await Utils.wait(800);
        Utils.logInfo('✅ Swipe LEFT 4/4');
        
        Utils.logInfo('🎉 Todos os swipes executados: 4 RIGHT + 4 LEFT');
    });
    
    it('should swipe through entire carousel', async () => {
        Utils.logStep('Navegar por todo o carousel completamente');
        
        
        for (let i = 1; i <= 6; i++) {
            await SwipePage.swipeRight();
            await Utils.wait(800);
            Utils.logInfo(`Swipe right ${i}/6`);
        }
        
        await Utils.wait(1000);
        
      
        for (let i = 1; i <= 6; i++) {
            await SwipePage.swipeLeft();
            await Utils.wait(800);
            Utils.logInfo(`Swipe left ${i}/6`);
        }
        
        Utils.logInfo('Navegação completa pelo carousel finalizada');
    });
});

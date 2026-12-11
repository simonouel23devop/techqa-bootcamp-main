import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { GameDetailPage } from './pages/GameDetailPage';
import { BasketPage } from './pages/BasketPage';


test.use({ launchOptions: { slowMo: 1500 } }); 

test('Searching for Valdren and adding 2 copies to the basket', async ({ page }) => {

  const homePage = new HomePage(page);
  const gamedetailpage = new GameDetailPage(page);
  const basketpage = new BasketPage(page);

  /*
   * TODO: Replace the five statements below with the equivalent code using the HomePage class.
   * This class has been provided for you in the pages directory,
   * and all of its methods have been implemented for you already.
   */
  await homePage.goto();
  await expect(homePage.basketCount).toHaveText('0');
  await homePage.searchFor("Valdren");
  await homePage.openGame("Ashes of Valdren");


  /*
   * TODO: Replace the four statements below with the equivalent code using the GameDetailPage class.
   * This class has been provided for you in the pages directory.
   * You will need to implement one method in the GameDetailPage class yourself to complete this task.
   */
  await gamedetailpage.addToBasket(2);
  await expect(gamedetailpage.basketCount).toHaveText('2');
  await gamedetailpage.goToBasket();


  /*
   * TODO: Replace the five statements below with the equivalent code using the BasketPage class.
   * You will need to implement the BasketPage class yourself to complete this task.
   * Since we're only reading values from the page, you will only need to implement
   * a constructor and the five properties below for this class, no methods are required.
   */
  await expect(basketpage.lines).toHaveCount(1);
  await expect(basketpage.lineTitle).toHaveText("Ashes of Valdren");
  await expect(basketpage.lineQuantity).toHaveValue("2");
  await expect(basketpage.lineTotal).toHaveText('$119.98');
  await expect(basketpage.total).toHaveText('$119.98');
  
  
});

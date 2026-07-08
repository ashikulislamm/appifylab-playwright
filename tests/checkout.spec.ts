import { expect, test } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { generateRandomCheckoutData } from '../utils/random';

test('should complete checkout for product selected dynamically by price', async ({ page }) => {
	const loginPage = new LoginPage(page);
	const inventoryPage = new InventoryPage(page);
	const cartPage = new CartPage(page);
	const checkoutPage = new CheckoutPage(page);
	const checkoutCompletePage = new CheckoutCompletePage(page);

	await loginPage.goto();
	await loginPage.login('standard_user', 'secret_sauce');

	await expect(page).toHaveURL(/inventory\.html/);

	const selectedProduct = await inventoryPage.addProductByPrice('$15.99');
	const removeButton = inventoryPage.getRemoveButtonByProductName(selectedProduct.name);

	await expect(removeButton).toHaveText('Remove');

	await inventoryPage.openCart();

	await expect(cartPage.getCartItems()).toHaveCount(1);
	await expect(cartPage.getCartItemPrices()).toHaveText('$15.99');

	await cartPage.checkout();

	const randomCheckoutData = generateRandomCheckoutData();
	await checkoutPage.fillInformation(randomCheckoutData);
	await checkoutPage.continueCheckout();
	await checkoutPage.finishCheckout();

	await expect(checkoutCompletePage.successMessage()).toContainText(
		'Thank you for your order!',
	);
});

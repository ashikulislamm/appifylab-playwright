import { Locator, Page } from '@playwright/test';

export class CartPage {
	private readonly cartItems: Locator;
	private readonly cartItemPrices: Locator;
	private readonly checkoutButton: Locator;

	constructor(private readonly page: Page) {
		this.cartItems = page.locator('.cart_item');
		this.cartItemPrices = page.locator('.cart_item .inventory_item_price');
		this.checkoutButton = page.locator('[data-test="checkout"]');
	}

	getCartItems(): Locator {
		return this.cartItems;
	}

	getCartItemPrices(): Locator {
		return this.cartItemPrices;
	}

	async checkout(): Promise<void> {
		await this.checkoutButton.click();
	}
}

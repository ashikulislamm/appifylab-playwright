import { Locator, Page } from '@playwright/test';

export type SelectedProduct = {
	name: string;
	price: string;
};

export class InventoryPage {
	private readonly inventoryItems: Locator;
	private readonly shoppingCartLink: Locator;

	constructor(private readonly page: Page) {
		this.inventoryItems = page.locator('.inventory_item');
		this.shoppingCartLink = page.locator('.shopping_cart_link');
	}

	async addProductByPrice(targetPrice: string): Promise<SelectedProduct> {
		const items = await this.inventoryItems.all();

		for (const item of items) {
			const priceLabel = item.locator('.inventory_item_price');
			const price = (await priceLabel.textContent())?.trim() ?? '';

			if (price === targetPrice) {
				const name =
					(await item.locator('.inventory_item_name').textContent())?.trim() ??
					'';
				const addToCartButton = item.getByRole('button', {
					name: 'Add to cart',
				});

				await addToCartButton.click();

				return { name, price };
			}
		}

		throw new Error(`No inventory item found for price: ${targetPrice}`);
	}

	getRemoveButtonByProductName(productName: string) {
		return this.page
			.locator('.inventory_item')
			.filter({ has: this.page.locator('.inventory_item_name', { hasText: productName }) })
			.getByRole('button', { name: 'Remove' });
	}

	async openCart(): Promise<void> {
		await this.shoppingCartLink.click();
	}
}

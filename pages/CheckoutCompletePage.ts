import { Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
	private readonly completionHeading: Locator;

	constructor(private readonly page: Page) {
		this.completionHeading = page.getByRole('heading', {
			name: 'Thank you for your order!',
		});
	}

	successMessage(): Locator {
		return this.completionHeading;
	}
}

import { Locator, Page } from '@playwright/test';

export type CheckoutInformation = {
	firstName: string;
	lastName: string;
	postalCode: string;
};

export class CheckoutPage {
	private readonly firstNameInput: Locator;
	private readonly lastNameInput: Locator;
	private readonly postalCodeInput: Locator;
	private readonly continueButton: Locator;
	private readonly finishButton: Locator;

	constructor(private readonly page: Page) {
		this.firstNameInput = page.getByPlaceholder('First Name');
		this.lastNameInput = page.getByPlaceholder('Last Name');
		this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
		this.continueButton = page.locator('[data-test="continue"]');
		this.finishButton = page.locator('[data-test="finish"]');
	}

	async fillInformation(data: CheckoutInformation): Promise<void> {
		await this.firstNameInput.fill(data.firstName);
		await this.lastNameInput.fill(data.lastName);
		await this.postalCodeInput.fill(data.postalCode);
	}

	async continueCheckout(): Promise<void> {
		await this.continueButton.click();
	}

	async finishCheckout(): Promise<void> {
		await this.finishButton.click();
	}
}

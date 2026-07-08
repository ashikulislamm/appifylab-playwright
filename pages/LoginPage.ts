import { Locator, Page } from '@playwright/test';

export class LoginPage {
	private readonly usernameInput: Locator;
	private readonly passwordInput: Locator;
	private readonly loginButton: Locator;

	constructor(private readonly page: Page) {
		this.usernameInput = page.getByPlaceholder('Username');
		this.passwordInput = page.getByPlaceholder('Password');
		this.loginButton = page.locator('[data-test="login-button"]');
	}

	async goto(): Promise<void> {
		await this.page.goto('https://www.saucedemo.com/');
	}

	async login(username: string, password: string): Promise<void> {
		await this.usernameInput.fill(username);
		await this.passwordInput.fill(password);
		await this.loginButton.click();
	}
}

import { BaseScreen } from './BaseScreen';

export class LoginScreen extends BaseScreen {
  private get usernameInput(): string {
    return '~test-Username';
  }

  private get passwordInput(): string {
    return '~test-Password';
  }

  private get loginButton(): string {
    return '~test-LOGIN';
  }

  private get errorBanner(): string {
    return '~test-Error message';
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.type(this.usernameInput, username);
    await this.type(this.passwordInput, password);
    await this.tap(this.loginButton);
  }

  async isErrorVisible(): Promise<boolean> {
    const el = await $(this.errorBanner);
    return el.isDisplayed();
  }
}

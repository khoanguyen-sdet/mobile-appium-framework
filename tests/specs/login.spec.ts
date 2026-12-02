import { expect } from '@wdio/globals';
import { LoginScreen } from '../../src/screens/LoginScreen';

describe('Mobile Authentication Flow', () => {
  const loginScreen = new LoginScreen();

  it('should display error banner on invalid mobile credentials', async () => {
    await loginScreen.signIn('locked_out_user', 'secret_sauce');
    const visible = await loginScreen.isErrorVisible();
    expect(visible).toBe(true);
  });
});

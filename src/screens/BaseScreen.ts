export abstract class BaseScreen {
  protected selector(androidId: string, iosId: string): string {
    return driver.isAndroid
      ? `android=new UiSelector().resourceId("${androidId}")`
      : `~${iosId}`;
  }

  async tap(selector: string): Promise<void> {
    const el = await $(selector);
    await el.waitForDisplayed({ timeout: 15_000 });
    await el.click();
  }

  async type(selector: string, value: string): Promise<void> {
    const el = await $(selector);
    await el.waitForDisplayed({ timeout: 15_000 });
    await el.setValue(value);
  }

  async swipeUp(durationMs = 600): Promise<void> {
    const { width, height } = await driver.getWindowSize();
    await driver.performActions([
      {
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: Math.round(width * 0.5), y: Math.round(height * 0.8) },
          { type: 'pointerDown', button: 0 },
          { type: 'pause', duration: 100 },
          { type: 'pointerMove', duration: durationMs, x: Math.round(width * 0.5), y: Math.round(height * 0.2) },
          { type: 'pointerUp', button: 0 },
        ],
      },
    ]);
    await driver.releaseActions();
  }
}

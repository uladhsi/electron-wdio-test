import { expect } from 'expect-webdriverio';

describe('Electron App Test', () => {
  it('should launch electron app', async () => {
    const title = await browser.getTitle();
    expect(title).toBe('Electron Test App');
  });

  it('should find h1 element', async () => {
    const h1 = await $('h1');
    await expect(h1).toHaveText('Hello from Electron!');
  });
});

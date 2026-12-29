import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/servicios/", "/equipo/", "/contacto/", "/aviso-de-privacidad/"];
for (const width of [320, 375, 768, 1024, 1440]) {
  test(`routes fit viewport at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator("h1")).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  });
}
test("mobile menu, Escape and native FAQ work", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: /Menú|Cerrar/, exact: true });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.locator("#menu-movil").getByRole("link", { name: "Equipo", exact: true }).focus();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
  await page.locator("summary").first().click();
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
});
test("all routes have no automatic WCAG A/AA violations", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations).toEqual([]);
  }
});
test("inviting CTAs have no arrows and retain their destinations", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const whatsappLinks = page.getByRole("link", { name: "Hablemos por WhatsApp", exact: true });
    expect(await whatsappLinks.count()).toBeGreaterThan(0);
    for (const link of await whatsappLinks.all()) {
      await expect(link).toHaveAttribute("href", /^https:\/\/wa\.me\/523311500912\?text=/);
      await expect(link.locator("svg")).toHaveCount(0);
    }
    await expect(page.locator("main")).not.toContainText("→");
  }
  await page.goto("/");
  const teamLink = page.getByRole("link", { name: "Conoce al equipo", exact: true });
  await expect(teamLink).toHaveAttribute("href", "/equipo/");
  await expect(teamLink.locator("svg")).toHaveCount(0);
});

test("local resources, noindex and real 404", async ({ page }) => {
  const external: string[] = [];
  page.on("request", request => {
    if (!request.url().startsWith("http://localhost:3000")) external.push(request.url());
  });
  await page.goto("/");
  const fonts = await page.evaluate(async () => {
    const heading = await document.fonts.load('500 24px "Lora"');
    const body = await document.fonts.load('400 18px "Source Sans 3"');
    return [...heading, ...body].map(font => font.status);
  });
  expect(fonts).toEqual(["loaded", "loaded"]);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  expect(external).toEqual([]);
  const response = await page.goto("/pagina-inexistente/");
  expect(response?.status()).toBe(404);
});

test("social links appear in contact and every footer without embedded feeds", async ({ page }) => {
  const profiles = [
    ["Instagram de Jaqueline Díaz", "https://www.instagram.com/psicologajakydiaz/"],
    ["Facebook de Jaqueline Díaz", "https://www.facebook.com/PsicJaquelineDiaz/"],
  ] as const;
  for (const route of routes) {
    await page.goto(route);
    for (const [name, href] of profiles) {
      const link = page.locator("footer").getByRole("link", { name, exact: true });
      await expect(link).toHaveAttribute("href", href);
      await expect(link.locator('svg[aria-hidden="true"]')).toHaveCount(1);
      if (route === "/contacto/") {
        await expect(page.locator("main").getByRole("link", { name, exact: true })).toHaveAttribute("href", href);
      }
    }
    await expect(page.locator('iframe[src*="instagram"], iframe[src*="facebook"]')).toHaveCount(0);
  }
});

test("footer keeps navigation, contact, privacy and emergency help accessible", async ({ page }) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const footer = page.locator("footer");
    await footer.scrollIntoViewIfNeeded();
    const navigation = footer.getByRole("navigation", { name: "Explora el espacio" });
    await expect(navigation.getByRole("link")).toHaveCount(4);
    await expect(footer.getByRole("link", { name: "Hablemos por WhatsApp", exact: true })).toBeVisible();
    await expect(footer.getByRole("link", { name: "Aviso de privacidad" })).toHaveAttribute("href", "/aviso-de-privacidad/");
    await expect(footer.getByRole("link", { name: "Emergencias 911" })).toHaveAttribute("href", "tel:911");
    await expect(footer.getByRole("link", { name: "Línea de la Vida 800 911 2000" })).toHaveAttribute("href", "tel:8009112000");
    for (const link of await footer.getByRole("link").all()) {
      const box = await link.boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(48);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

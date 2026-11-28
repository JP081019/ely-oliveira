import { test, expect } from "@playwright/test";
import { join } from "node:path";

const reelUrl = "https://www.instagram.com/reel/DgGYMHJvpAM/";
const whatsapp = "https://wa.me/5531997779876";

test("oferta, FAQ, protocolo e WhatsApp no HTML público", async ({ page, request, context }) => {
  const response = await request.get("/");
  expect(response.ok()).toBe(true);
  const html = await response.text();
  for (const id of ["inicio", "sobre", "trg", "atendimento", "qualificacoes", "perguntas", "contato"]) {
    expect(html).toContain(`id="${id}"`);
  }
  expect(html).not.toMatch(/Depoimentos|testimonials-title|15 minutos sem custo|Valor por sessão/);
  expect(html).not.toContain(`${reelUrl}embed/`);

  await context.route(/googletagmanager\.com|google-analytics\.com|\/_vercel\/insights\//, route => route.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
  await context.route(`${whatsapp}**`, route => route.fulfill({ body: "Destino do WhatsApp" }));
  await page.goto("/");
  await page.getByRole("button", { name: "Aceitar opcionais", exact: true }).click();
  await expect(page.locator("#ely-ga4")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText("Encontre um caminho para cuidar das suas emoções e lidar com experiências difíceis.");
  await expect(page.locator("#trg .protocol-list h4")).toHaveText(["Cronológico", "Somático", "Temático", "Futuro", "Potencialização"]);
  await expect(page.getByRole("heading", { name: "Valores e condições", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Seu próximo passo pode começar com uma conversa." })).toBeVisible();

  for (const question of ["Como posso saber os valores?", "Posso esclarecer minhas dúvidas antes de começar?", "O atendimento é online?"]) {
    const button = page.getByRole("button", { name: question, exact: true });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("region", { name: question, exact: true })).toBeVisible();
  }

  const labels = {
    hero: "Quero dar o primeiro passo",
    trg: "Quero conhecer o atendimento",
    atendimento: "Quero falar com a Ely",
    "atendimento-duvidas": "Quero tirar minhas dúvidas",
    faq: "Quero esclarecer minhas dúvidas",
    fechamento: "Quero dar o primeiro passo",
    footer: "Começar uma conversa pelo WhatsApp",
  };
  for (const [placement, label] of Object.entries(labels)) {
    const link = page.locator(`a[data-track="whatsapp_click"][data-location="${placement}"]`);
    await expect(link).toHaveAccessibleName(new RegExp(label));
    await expect(link).toHaveAttribute("href", whatsapp);
  }
  const [popup] = await Promise.all([page.waitForEvent("popup"), page.locator('a[data-location="hero"]').click()]);
  await expect(popup).toHaveURL(whatsapp);
  await popup.close();
  const events = await page.evaluate(() => {
    const win = window as Window & { dataLayer?: unknown[][] };
    return win.dataLayer?.map(entry => Array.from(entry)).filter(entry => entry[1] === "whatsapp_click");
  });
  expect(events).toEqual([["event", "whatsapp_click", { placement: "hero" }]]);
});

test("Reel permanece inativo até escolha e oferece saída quando a conexão demora", async ({ page, context }) => {
  let requests = 0;
  let releaseRequest!: () => void;
  const pendingRequest = new Promise<void>(resolve => { releaseRequest = resolve; });
  await context.route("https://www.instagram.com/**", async route => {
    requests++;
    await pendingRequest;
    await route.abort().catch(() => {});
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.install();
  await page.goto("/");
  await page.getByRole("button", { name: "Rejeitar opcionais", exact: true }).first().click();
  const player = page.locator("#ely-reel-player");
  const iframe = player.locator("iframe");
  const fallback = page.getByRole("link", { name: /Abrir no Instagram/ });
  await expect(fallback).toHaveAttribute("href", reelUrl);
  await expect(iframe).toHaveCount(0);
  expect(requests).toBe(0);

  try {
    await page.getByRole("button", { name: "Carregar vídeo do Instagram" }).click();
    await expect(iframe).toHaveAttribute("src", `${reelUrl}embed/`);
    await expect.poll(() => requests).toBe(1);
    await expect(page.locator("#ely-ga4")).toHaveCount(0);
    const originalHeight = (await player.boundingBox())?.height;
    await page.clock.fastForward(13000);
    await expect(player.getByRole("status")).toContainText("Não foi possível carregar");
    await expect(iframe).toHaveCount(0);
    expect((await player.boundingBox())?.height).toBe(originalHeight);
    await expect(fallback).toBeVisible();
  } finally {
    releaseRequest();
  }
});

test("capturas da primeira dobra desktop e mobile", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Rejeitar opcionais", exact: true }).first().click();
  await page.evaluate(() => document.fonts.ready);
  for (const [device, width, height] of [["desktop", 1440, 1000], ["mobile", 390, 844]] as const) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => window.scrollTo(0, 0));
    const cta = await page.locator('a[data-location="hero"]').boundingBox();
    expect(cta!.y + cta!.height).toBeLessThanOrEqual(height);
    await page.screenshot({ path: join(process.cwd(), ".private", "review", `v4-${device}.png`), animations: "disabled" });
  }
});

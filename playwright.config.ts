import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3214";
process.env.CYNTHIA_TEST_KEY ??= randomUUID();
const executablePath =
	process.env.CHROMIUM_PATH ??
	(existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);

export default defineConfig({
	testDir: "./tests",
	workers: 2,
	use: {
		baseURL,
		launchOptions: { executablePath },
		locale: "fr-FR",
		reducedMotion: "reduce",
		screenshot: "only-on-failure",
	},
	projects: [
		{ name: "ordinateur", use: { viewport: { width: 1440, height: 900 } } },
		{
			name: "mobile",
			use: {
				viewport: { width: 390, height: 844 },
				isMobile: true,
				hasTouch: true,
				deviceScaleFactor: 2,
			},
		},
	],
	webServer: [
		{
			command: "npm run start -- --hostname 127.0.0.1 --port 3214",
			url: baseURL,
			env: {
				CYNTHIA_BOUTIQUE: "demo",
				CYNTHIA_GESTION_CLE: process.env.CYNTHIA_TEST_KEY,
				CYNTHIA_COMMANDES_DIR: join(tmpdir(), `cynthia-e2e-${randomUUID()}`),
			},
		},
		{
			command: "npm run start -- --hostname 127.0.0.1 --port 3215",
			url: "http://127.0.0.1:3215",
			env: {
				CYNTHIA_BOUTIQUE: "fermee",
				CYNTHIA_GESTION_CLE: "",
				CYNTHIA_COMMANDES_DIR: "",
			},
		},
		{
			command: "npm run start -- --hostname 127.0.0.1 --port 3216",
			url: "http://127.0.0.1:3216",
			env: {
				CYNTHIA_BOUTIQUE: "ouverte",
				CYNTHIA_GESTION_CLE: process.env.CYNTHIA_TEST_KEY,
				CYNTHIA_COMMANDES_DIR: join(
					tmpdir(),
					`cynthia-test-sans-envoi-${randomUUID()}`,
				),
				TWILIO_ACCOUNT_SID: "",
				TWILIO_AUTH_TOKEN: "",
				CYNTHIA_WHATSAPP_FROM: "",
				CYNTHIA_WHATSAPP_TEMPLATE: "",
				RESEND_API_KEY: "",
				CYNTHIA_EMAIL_FROM: "",
			},
		},
		{
			command: "npm run start -- --hostname 127.0.0.1 --port 3217",
			url: "http://127.0.0.1:3217",
			env: {
				CYNTHIA_BOUTIQUE: "whatsapp",
				CYNTHIA_GESTION_CLE: "",
				CYNTHIA_COMMANDES_DIR: "",
			},
		},
	],
});

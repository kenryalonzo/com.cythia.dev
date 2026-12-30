import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { isAbsolute, join, resolve, sep } from "node:path";
import { DatabaseSync } from "node:sqlite";
import type {
	Alerts,
	Contact,
	OrderRecord,
	OrderState,
	Receipt,
	Shop,
} from "./model";

export class DuplicateOrder extends Error {}
export class TooManyOrders extends Error {}

function database(mode: Shop["mode"]) {
	const path = process.env.CYNTHIA_COMMANDES_DIR;
	if (
		!path ||
		!isAbsolute(path) ||
		(resolve(path) + sep).startsWith(resolve("public") + sep)
	) {
		throw new Error("Dossier de commandes indisponible");
	}
	mkdirSync(path, { recursive: true, mode: 0o700 });
	const db = new DatabaseSync(
		join(path, mode === "live" ? "orders.sqlite" : "sandbox.sqlite"),
	);
	db.exec(`
		PRAGMA busy_timeout = 3000;
		CREATE TABLE IF NOT EXISTS orders (
			id INTEGER PRIMARY KEY,
			request_id TEXT NOT NULL UNIQUE,
			reference TEXT NOT NULL UNIQUE,
			created TEXT NOT NULL,
			phone TEXT NOT NULL,
			state TEXT NOT NULL,
			payload TEXT NOT NULL
		);
		CREATE TABLE IF NOT EXISTS alerts (
			reference TEXT PRIMARY KEY,
			status TEXT NOT NULL
		);
		CREATE INDEX IF NOT EXISTS orders_per_phone ON orders (phone, created);
	`);
	return db;
}

export function storeOrder(
	id: string,
	detail: Omit<Receipt, "reference">,
	contact: Contact & { source: string; campaign: string },
) {
	const order = { ...detail, ...contact };
	const reference = `ESSAI-${id.slice(0, 8).toUpperCase()}${id.slice(-4).toUpperCase()}`;
	if (order.demo && !process.env.CYNTHIA_COMMANDES_DIR)
		return { receipt: { ...detail, reference }, created: false };
	const db = database(order.demo ? "demo" : "live");
	try {
		db.exec("BEGIN IMMEDIATE");
		const previous = db
			.prepare("SELECT reference, payload FROM orders WHERE request_id = ?")
			.get(id);
		const payload = JSON.stringify(order);
		if (previous) {
			if (previous.payload !== payload) throw new DuplicateOrder();
			db.exec("COMMIT");
			return {
				receipt: { ...detail, reference: String(previous.reference) },
				created: false,
			};
		}
		if (!order.demo) {
			const since = new Date(Date.now() - 15 * 60 * 1000).toISOString();
			const recent = db
				.prepare(
					"SELECT COUNT(*) AS n FROM orders WHERE phone = ? AND created >= ?",
				)
				.get(order.phone, since);
			if (Number(recent?.n) >= 5) throw new TooManyOrders();
		}
		const code = order.demo
			? reference
			: `CC-${randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase()}`;
		db.prepare(
			"INSERT INTO orders(request_id, reference,created,phone,state,payload) VALUES (?,?,?,?,?,?)",
		).run(
			id,
			code,
			new Date().toISOString(),
			order.phone,
			"À traiter",
			payload,
		);
		db.exec("COMMIT");
		return { receipt: { ...detail, reference: code }, created: true };
	} finally {
		// La fermeture annule également une transaction non validée en cas d’erreur.
		db.close();
	}
}

export function recordAlerts(reference: string, alerts: Alerts) {
	const db = database("live");
	try {
		db.prepare("INSERT INTO alerts (reference,status) VALUES (?,?)").run(
			reference,
			JSON.stringify(alerts),
		);
	} finally {
		db.close();
	}
}

export function recentOrders(mode: Shop["mode"], page: number): OrderRecord[] {
	const db = database(mode);
	try {
		const rows = db
			.prepare(
				"SELECT orders.reference, created, state, payload, alerts.status FROM orders LEFT JOIN alerts USING(reference) ORDER BY id DESC LIMIT 25 OFFSET ?",
			)
			.all(page * 25);
		return rows.map(({ reference, created, state, payload, status }) => ({
			...JSON.parse(String(payload)),
			alerts: status ? JSON.parse(String(status)) : undefined,
			reference,
			created,
			state,
		}));
	} finally {
		db.close();
	}
}

export function setOrderState(
	mode: Shop["mode"],
	reference: string,
	state: OrderState,
) {
	const db = database(mode);
	try {
		return (
			db
				.prepare("UPDATE orders SET state = ? WHERE reference = ?")
				.run(state, reference).changes === 1
		);
	} finally {
		db.close();
	}
}

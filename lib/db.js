// Tiny JSON data store. Single-writer (one admin) boutique scale — a file is enough.
// db.json auto-initializes from data/seed.json on first read; writes are atomic (tmp + rename).
import { readFileSync, writeFileSync, renameSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");
const SEED_PATH = path.join(DATA_DIR, "seed.json");

function load() {
  if (!existsSync(DB_PATH)) {
    mkdirSync(DATA_DIR, { recursive: true });
    const seed = readFileSync(SEED_PATH, "utf8");
    writeFileSync(DB_PATH, seed);
  }
  return JSON.parse(readFileSync(DB_PATH, "utf8"));
}

function save(db) {
  const tmp = DB_PATH + ".tmp";
  writeFileSync(tmp, JSON.stringify(db, null, 2));
  renameSync(tmp, DB_PATH);
}

export function getSettings() {
  return load().settings;
}

export function getProducts({ includeHidden = false } = {}) {
  const db = load();
  return includeHidden ? db.products : db.products.filter((p) => !p.hidden);
}

export function getProduct(id) {
  return load().products.find((p) => p.id === id) || null;
}

export function upsertProduct(product) {
  const db = load();
  const i = db.products.findIndex((p) => p.id === product.id);
  if (i >= 0) db.products[i] = { ...db.products[i], ...product };
  else {
    const next = "p" + String(db.products.length + 1).padStart(2, "0") + "-" + Date.now().toString(36).slice(-4);
    db.products.push({ ...product, id: product.id || next });
  }
  save(db);
  return product;
}

export function deleteProduct(id) {
  const db = load();
  db.products = db.products.filter((p) => p.id !== id);
  save(db);
}

export function getOrders() {
  return load().orders.slice().reverse();
}

export function createOrder(order) {
  const db = load();
  const code = "ASH-" + String(1000 + db.orders.length + 1);
  const record = { ...order, code, status: "new", createdAt: new Date().toISOString() };
  db.orders.push(record);
  save(db);
  return record;
}

export function updateOrderStatus(code, status) {
  const db = load();
  const o = db.orders.find((x) => x.code === code);
  if (o) {
    o.status = status;
    save(db);
  }
  return o || null;
}

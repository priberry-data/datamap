import { test } from "node:test";
import assert from "node:assert/strict";
import { classifyColumn, classifyContainerName, words } from "../src/classify.mjs";
import { assertIsolatedHome } from "./helpers.mjs";

assertIsolatedHome();
const cats = (name, type = "text", table = null) => classifyColumn(name, type, table).map((c) => `${c.category}:${c.confidence}`);
const has = (name, category, type = "text") => classifyColumn(name, type).some((c) => c.category === category);

test("names are split into words: snake case, camel case, spaces, accents", () => {
  assert.deepEqual(words("dateOfBirth"), ["date", "of", "birth"]);
  assert.deepEqual(words("Phone No"), ["phone", "no"]);
  assert.deepEqual(words("contraseña"), ["contrasena"]);
  assert.deepEqual(words("HTTPStatus"), ["http", "status"]);
});

test("whole words only: pan is not company, ip is not zip, name is not filename", () => {
  assert.equal(has("company", "gov_id"), false);
  assert.equal(has("zip", "ip"), false);
  assert.ok(has("zip", "address"));
  assert.equal(has("filename", "name"), false);
  assert.equal(has("shipping", "ip"), false);
  assert.ok(has("pan_number", "gov_id"));
  assert.ok(has("last_ip", "ip"));
});

test("common personal columns in English", () => {
  for (const [n, c] of [["email", "email"], ["phone_number", "phone"], ["full_name", "name"], ["street_address", "address"], ["date_of_birth", "dob"], ["aadhaar_number", "gov_id"], ["ssn", "gov_id"], ["card_last4", "payment"], ["iban", "payment"], ["diagnosis", "health"], ["latitude", "location"], ["password_hash", "credential"], ["openai_api_key", "api_key"], ["chat_message", "message"], ["ip_address", "ip"]]) {
    assert.ok(has(n, c), `${n} -> ${c}`);
  }
});

test("Hindi, Spanish and Portuguese column names", () => {
  for (const [n, c] of [["naam", "name"], ["janm_tithi", "dob"], ["mobile_no", "phone"], ["nombre", "name"], ["correo", "email"], ["telefono", "phone"], ["direccion", "address"], ["fecha_nacimiento", "dob"], ["dni", "gov_id"], ["contraseña", "credential"], ["nome", "name"], ["telefone", "phone"], ["endereço", "address"], ["data_nascimento", "dob"], ["cpf", "gov_id"], ["senha", "credential"], ["mensagem", "message"]]) {
    assert.ok(has(n, c), `${n} -> ${c}`);
  }
});

test("names about the data, not the data, don't count", () => {
  assert.deepEqual(cats("email_verified", "bool"), []);
  assert.deepEqual(cats("email_verified", "text"), []);
  assert.deepEqual(cats("has_phone", "text"), []);
  assert.deepEqual(cats("user_id", "uuid"), []);
  assert.deepEqual(cats("password_updated_at", "timestamptz"), []);
  assert.deepEqual(cats("token_count", "int4"), []);
  assert.ok(has("national_id", "gov_id"));
  assert.ok(has("upi_id", "payment"));
});

test("types help: inet is an IP address, geography is a location, a boolean is never personal", () => {
  assert.ok(has("last_seen_from", "ip", "inet"));
  assert.ok(has("spot", "location", "geography"));
  assert.deepEqual(cats("is_email", "boolean"), []);
});

test("a bare name is a guess that depends on the table", () => {
  assert.deepEqual(cats("name", "text", "profiles"), ["name:medium"]);
  assert.deepEqual(cats("name", "text", "products"), ["name:low"]);
  assert.ok(has("pin_code", "address"));
  assert.equal(has("pin_code", "credential"), false);
});

test("bucket and path names", () => {
  assert.deepEqual(classifyContainerName("kyc-documents").map((c) => c.category), ["gov_id"]);
  assert.deepEqual(classifyContainerName("avatars").map((c) => c.category), ["photo"]);
  assert.deepEqual(classifyContainerName("product-images"), []);
});

test("email_id and mail_id are email addresses, not row references", () => {
  assert.ok(has("email_id", "email"));
  assert.ok(has("emailId", "email"));
  assert.ok(has("mail_id", "email"));
});

// Names read off 217 public apps (25 Dec 2026): each of these was a wrong guess in 0.1.0.
test("words that say the name is about something else", () => {
  const cats = (n, t = null, table = null) => classifyColumn(n, t, table).filter((c) => c.confidence !== "low").map((c) => c.category);
  assert.deepEqual(cats("ip_address"), ["ip"]);
  assert.deepEqual(cats("wallet_address"), ["payment"]);
  for (const n of ["error_message", "last_error_message", "status_message", "in_reply_to", "system_prompt", "contract_address", "mac_address", "image_mobile_url", "whatsapp_template_name", "email_config", "resend_email_id", "position", "queue_position", "weather_condition", "title_weight", "last_health_check", "content_hash", "tx_hash", "concurrency_token", "pix_discount_percent", "billing_period", "nome_arquivo", "location_synced_at", "token_expires_at"]) assert.deepEqual(cats(n), [], n);
  for (const [n, c] of [["message", "message"], ["last_message_preview", "message"], ["delivery_address", "address"], ["billing_address", "address"], ["billing_email", "email"], ["mobile", "phone"], ["email_normalized", "email"], ["default_address_lat", "location"], ["password_hash", "credential"], ["pin_hash", "credential"], ["key_hash", "credential"], ["token_hash", "credential"], ["condition", "health"], ["nome_completo", "name"]]) assert.ok(cats(n).includes(c), n);
});

test("a bare name is a person's in a table of people, in three languages", () => {
  const name = (col, table) => classifyColumn(col, "text", table)[0]?.confidence;
  for (const [c, t] of [["name", "contact_messages"], ["name", "team_members"], ["name", "site_leads"], ["nome", "clientes"], ["nombre", "candidatos"], ["name", "customers"]]) assert.equal(name(c, t), "medium", `${t}.${c}`);
  for (const [c, t] of [["name", "products"], ["nome", "categorias"], ["nombre", "productos"], ["name", "bank_accounts"], ["name", "companies"]]) assert.equal(name(c, t), "low", `${t}.${c}`);
});

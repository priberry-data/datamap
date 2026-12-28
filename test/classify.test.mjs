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
  for (const [n, c] of [["message", "message"], ["last_message_preview", "message"], ["delivery_address", "address"], ["billing_address", "address"], ["billing_email", "email"], ["mobile", "phone"], ["email_normalized", "email"], ["default_address_lat", "location"], ["password_hash", "credential"], ["pin_hash", "credential"], ["key_hash", "credential"], ["token_hash", "credential"], ["nome_completo", "name"]]) assert.ok(cats(n).includes(c), n);
});

test("a bare name is a person's in a table of people, in three languages", () => {
  const name = (col, table) => classifyColumn(col, "text", table)[0]?.confidence;
  for (const [c, t] of [["name", "contact_messages"], ["name", "team_members"], ["name", "site_leads"], ["nome", "clientes"], ["nombre", "candidatos"], ["name", "customers"]]) assert.equal(name(c, t), "medium", `${t}.${c}`);
  for (const [c, t] of [["name", "products"], ["nome", "categorias"], ["nombre", "productos"], ["name", "bank_accounts"], ["name", "companies"]]) assert.equal(name(c, t), "low", `${t}.${c}`);
});

// Names read by hand in 389 public apps that Data Map had never seen (25 Dec 2026): wrong guesses in 0.2.0, or misses.
test("guesses corrected after reading 389 more apps", () => {
  const sure = (n, table = null, t = "text") => classifyColumn(n, t, table).filter((c) => c.confidence !== "low").map((c) => c.category);
  for (const [n, t, ty] of [["payment_method", "orders"], ["card_views", "agent_analytics"], ["card_style", "profiles"], ["billing_mode", "patients"], ["billing_tier", "subscriptions"], ["condition", "products"], ["vehicle_condition", "booking_forms"], ["interior_kitchen_condition", "inspection_reports"], ["weight", "products"], ["health_rating", "products"], ["health_expertise", "agent_profiles"], ["kitchen_age_style", "inspection_reports"], ["building_age_years", "properties", "int4"], ["pet_age", "bookings", "int4"], ["age_restriction", "events"], ["country_of_birth", "people"], ["license_number", "doctors"], ["bar_license_number", "lawyer_profiles"], ["supplier_rut", "purchases"], ["voter_id", "reputation_votes", "uuid"]]) assert.deepEqual(sure(n, t, ty), [], `${t}.${n}`);
  for (const [n, t, c, ty] of [["blood_type", "donors", "health"], ["condition", "dental_charts", "health"], ["weight", "patients", "health"], ["health_card_no", "orders", "health"], ["dates_of_birth", "families", "dob"], ["birth_year", "people", "dob", "int4"], ["age", "users", "dob", "int4"], ["patient_age", "cases", "dob", "int4"], ["identity_number", "customers", "gov_id"], ["voter_id", "citizens", "gov_id"], ["driver_license", "applications", "gov_id"], ["license_number", "customers", "gov_id"], ["numero_conta", "contas", "payment"], ["card_last4", "payments", "payment"], ["reset_token", "users", "credential", "uuid"]]) assert.ok(sure(n, t, ty).includes(c), `${t}.${n}`);
});

test("read against 343 hand-checked columns and 95,000 names from 556 public apps (28 Dec 2026)", () => {
  const got = (name, table = null, type = null) => classifyColumn(name, type, table).map((c) => `${c.category}:${c.confidence}`).join(" ");
  // IDs and bank details that had no label
  assert.equal(got("license_number", "drivers"), "gov_id:medium");
  for (const n of ["seller_cnic", "nin", "bvn"]) assert.equal(got(n), "gov_id:high", n);
  for (const n of ["nic_number", "identidade", "id_card_photos", "id_card_number"]) assert.equal(got(n), "gov_id:medium", n);
  assert.equal(got("document_number", "kyc_verifications"), "gov_id:medium");
  assert.equal(got("document_number", "invoices"), "gov_id:low");
  for (const n of ["bank_details", "dados_bancarios", "pix_key", "card_number"]) assert.equal(got(n), "payment:high", n);
  assert.equal(got("card_holder"), "payment:medium");
  assert.equal(got("clinical_data", "patients"), "health:medium");
  // words about something else
  for (const n of ["idade_minima", "casting_age_max", "age_months", "session_max_age_minutes", "card_sales", "twitter_card", "comp_card_layout", "gift_card_code", "pix_qr_code", "tread_depth_health", "healthPath", "medical_license_url", "billing_country"]) assert.doesNotMatch(got(n), /dob|payment|health/, n);
  assert.equal(got("anthropic_api_key_last4"), "api_key:high");
  assert.equal(got("age", "pets"), "dob:low");
  assert.equal(got("age", "patients"), "dob:medium");
});

test("review, 28 Dec: people in app_users and car_drivers, and money words that were lost", () => {
  const top = (n, type, table) => classifyColumn(n, type, table)[0];
  for (const [n, type, table] of [["date_of_birth", "date", "app_users"], ["medical_history", "text", "app_users"], ["dob", "date", "car_drivers"], ["diagnosis", "text", "device_patients"]]) assert.notEqual(top(n, type, table)?.confidence, "low", `${table}.${n}`);
  assert.equal(top("dob", "date", "pet_profiles").confidence, "low");
  for (const n of ["iban_key", "bank_account_key", "card_no", "card_num"]) assert.equal(top(n, "text", "x")?.category, "payment", n);
  assert.equal(top("billing_name", "text", "x")?.category, "name");
  assert.equal(top("billing_line1", "text", "x")?.category, "address");
  assert.equal(top("blood_pressure_medication", "text", "x")?.category, "health");
});

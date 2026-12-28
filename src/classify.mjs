// Which columns look like personal or sensitive data. Names and types only: Data Map never reads a value, so every
// answer here is a guess, and each guess carries a confidence (high, medium, low).
//
// Matching is on whole words, never substrings: a name is split at underscores, dashes, spaces, dots and camelCase,
// accents are dropped (contraseña -> contrasena) and letters are lowercased. "pan" matches pan_number but not
// company; "ip" matches last_ip but not zip; "name" matches full_name but not filename.
// English, Hindi (in Latin letters), Spanish and Portuguese column names are listed.

export const CATEGORIES = Object.freeze({
  email: "email address",
  phone: "phone number",
  name: "name",
  address: "postal address",
  dob: "date of birth",
  gov_id: "government ID",
  payment: "payment or bank details",
  health: "health",
  location: "location",
  credential: "password or token",
  api_key: "API key",
  message: "chat messages",
  ip: "IP address",
  photo: "photos of people",
});

// Order used everywhere a list of categories is printed (most harmful first).
export const CATEGORY_ORDER = ["gov_id", "payment", "health", "credential", "api_key", "dob", "address", "location", "phone", "email", "message", "ip", "photo", "name"];

// [category, confidence, words...]. Each entry is a run of words that must appear in order in the name.
const H = "high", M = "medium", L = "low";
const RULES = [
  // email
  ["email", H, "email"], ["email", H, "e", "mail"], ["email", H, "emailaddress"], ["email", H, "mail", "address"], ["email", H, "correo"],
  ["email", M, "mail"],
  // phone
  ["phone", H, "phone"], ["phone", H, "phonenumber"], ["phone", H, "mobile"], ["phone", H, "telephone"], ["phone", H, "whatsapp"],
  ["phone", H, "msisdn"], ["phone", H, "telefono"], ["phone", H, "telefone"], ["phone", H, "celular"], ["phone", H, "movil"],
  ["phone", H, "contact", "number"], ["phone", H, "contact", "no"], ["phone", H, "mobileno"], ["phone", M, "cell"], ["phone", M, "tel"],
  // name
  ["name", H, "first", "name"], ["name", H, "last", "name"], ["name", H, "full", "name"], ["name", H, "given", "name"],
  ["name", H, "family", "name"], ["name", H, "middle", "name"], ["name", H, "firstname"], ["name", H, "lastname"],
  ["name", H, "fullname"], ["name", H, "surname"], ["name", H, "nombre", "completo"], ["name", M, "nombre"], ["name", H, "apellido"], ["name", H, "apellidos"],
  ["name", H, "nome", "completo"], ["name", M, "nome"], ["name", H, "sobrenome"], ["name", H, "naam"], ["name", H, "pura", "naam"], ["name", H, "legal", "name"],
  ["name", M, "display", "name"], ["name", M, "username"], ["name", M, "user", "name"], ["name", M, "customer", "name"],
  ["name", M, "patient", "name"], ["name", M, "student", "name"], ["name", M, "contact", "name"], ["name", M, "pita", "naam"],
  // address
  ["address", H, "address"], ["address", H, "street"], ["address", H, "addr"], ["address", H, "direccion"], ["address", H, "endereco"],
  ["address", H, "pincode"], ["address", H, "pin", "code"], ["address", H, "zip"], ["address", H, "zipcode"], ["address", H, "postcode"],
  ["address", H, "postal", "code"], ["address", H, "cep"], ["address", H, "codigo", "postal"], ["address", H, "house", "number"],
  ["address", M, "pata"], ["address", M, "landmark"], ["address", L, "city"], ["address", L, "ciudad"], ["address", L, "cidade"],
  // date of birth
  ["dob", H, "dob"], ["dob", H, "date", "of", "birth"], ["dob", H, "birth", "date"], ["dob", H, "birthdate"], ["dob", H, "birthday"],
  ["dob", H, "fecha", "nacimiento"], ["dob", H, "fecha", "de", "nacimiento"], ["dob", H, "data", "nascimento"],
  ["dob", H, "data", "de", "nascimento"], ["dob", H, "janm", "tithi"], ["dob", H, "janam", "tithi"], ["dob", H, "nascimento"],
  ["dob", H, "nacimiento"], ["dob", M, "age"], ["dob", M, "edad"], ["dob", M, "idade"], ["dob", M, "umar"],
  ["dob", H, "dates", "of", "birth"], ["dob", H, "birth", "year"], ["dob", M, "birth", "month"],
  // government ID
  ["gov_id", H, "aadhaar"], ["gov_id", H, "aadhar"], ["gov_id", H, "adhaar"], ["gov_id", H, "uidai"], ["gov_id", H, "pan", "number"],
  ["gov_id", H, "pan", "no"], ["gov_id", H, "pan", "card"], ["gov_id", H, "pancard"], ["gov_id", H, "ssn"], ["gov_id", H, "social", "security"],
  ["gov_id", H, "passport"], ["gov_id", H, "national", "id"], ["gov_id", H, "voter", "id"], ["gov_id", H, "epic", "number"],
  ["gov_id", H, "driving", "license"], ["gov_id", H, "driving", "licence"], ["gov_id", H, "drivers", "license"],
  ["gov_id", H, "driver", "license"], ["gov_id", H, "tax", "id"], ["gov_id", H, "cpf"], ["gov_id", H, "dni"], ["gov_id", H, "curp"],
  ["gov_id", H, "nif"], ["gov_id", H, "nie"], ["gov_id", H, "cuil"], ["gov_id", H, "cuit"], ["gov_id", H, "rut"],
  ["gov_id", H, "id", "proof"], ["gov_id", H, "kyc"], ["gov_id", M, "pan"], ["gov_id", M, "rg"], ["gov_id", M, "tin"],
  ["gov_id", M, "license", "number"], ["gov_id", M, "licence", "number"], ["gov_id", M, "id", "number"], ["gov_id", M, "id", "document"],
  ["gov_id", M, "identity", "number"],
  ["gov_id", M, "id", "card"], ["gov_id", M, "identity", "card"], ["gov_id", H, "electoral", "card"], ["gov_id", H, "voter", "card"], ["gov_id", H, "cnic"], ["gov_id", H, "nin"], ["gov_id", H, "bvn"], ["gov_id", M, "nic"], ["gov_id", M, "identidade"],
  ["gov_id", M, "document", "number"], ["gov_id", M, "numero", "documento"], ["gov_id", M, "numero", "de", "documento"],
  // payment or bank
  ["payment", H, "card", "number"], ["payment", H, "credit", "card"], ["payment", H, "debit", "card"], ["payment", H, "last4"],
  ["payment", H, "cvv"], ["payment", H, "cvc"], ["payment", H, "iban"], ["payment", H, "account", "number"], ["payment", H, "bank", "account"],
  ["payment", M, "wallet", "address"], ["payment", H, "ifsc"], ["payment", H, "upi"], ["payment", H, "vpa"], ["payment", H, "routing", "number"], ["payment", H, "sort", "code"],
  ["payment", H, "swift"], ["payment", H, "card", "expiry"], ["payment", H, "tarjeta"], ["payment", H, "cartao"],
  ["payment", H, "cuenta", "bancaria"], ["payment", H, "conta", "bancaria"], ["payment", H, "pix"], ["payment", H, "clabe"],
  ["payment", M, "bic"], ["payment", M, "stripe", "customer"], ["payment", L, "payment", "method"], ["payment", M, "billing"],
  ["payment", H, "numero", "conta"], ["payment", H, "numero", "cuenta"],
  ["payment", H, "bank", "details"], ["payment", H, "bank", "info"], ["payment", H, "dados", "bancarios"], ["payment", H, "datos", "bancarios"],
  ["payment", M, "card"], ["payment", L, "salary"], ["payment", L, "income"],
  // health
  ["health", H, "diagnosis"], ["health", H, "medical"], ["health", H, "blood", "group"], ["health", H, "blood", "type"],
  ["health", H, "allergy"], ["health", H, "allergies"], ["health", H, "prescription"], ["health", H, "medication"],
  ["health", H, "medications"], ["health", H, "symptoms"], ["health", H, "symptom"], ["health", H, "disease"], ["health", H, "illness"],
  ["health", H, "health"], ["health", H, "disability"], ["health", H, "pregnancy"], ["health", H, "pregnant"], ["health", H, "hiv"],
  ["health", H, "diagnostico"], ["health", H, "saude"], ["health", H, "salud"], ["health", H, "bimari"], ["health", H, "therapy"],
  ["health", H, "mental"], ["health", M, "clinical"], ["health", L, "condition"], ["health", M, "treatment"], ["health", L, "weight"], ["health", L, "height"],
  // location
  ["location", H, "latitude"], ["location", H, "longitude"], ["location", H, "lat"], ["location", H, "lng"], ["location", H, "lon"],
  ["location", H, "geolocation"], ["location", H, "geo"], ["location", H, "gps"], ["location", H, "coordinates"], ["location", H, "location"],
  ["location", H, "ubicacion"], ["location", H, "localizacao"], ["location", H, "geohash"], ["location", L, "position"],
  // passwords and tokens
  ["credential", H, "password"], ["credential", H, "passwd"], ["credential", H, "pwd"], ["credential", H, "passcode"],
  ["credential", H, "otp"], ["credential", H, "totp"], ["credential", H, "mfa", "secret"], ["credential", H, "refresh", "token"],
  ["credential", H, "access", "token"], ["credential", H, "auth", "token"], ["credential", H, "session", "token"],
  ["credential", H, "reset", "token"], ["credential", H, "recovery", "code"], ["credential", H, "recovery", "codes"],
  ["credential", H, "senha"], ["credential", H, "contrasena"], ["credential", H, "token"], ["credential", H, "secret"],
  ["credential", M, "pin"], ["credential", M, "clave"], ["credential", M, "key", "hash"], ["credential", M, "code", "hash"],
  // API keys
  ["api_key", H, "api", "key"], ["api_key", H, "apikey"], ["api_key", H, "secret", "key"], ["api_key", H, "private", "key"],
  ["api_key", H, "access", "key"], ["api_key", H, "client", "secret"], ["api_key", H, "service", "role", "key"],
  ["api_key", H, "openai", "key"], ["api_key", H, "anthropic", "key"], ["api_key", H, "stripe", "key"], ["api_key", H, "webhook", "secret"],
  ["name", M, "billing", "name"], ["address", M, "billing", "line1"], ["address", M, "billing", "line2"], ["address", M, "billing", "street"],
  // chat messages
  ["message", H, "message"], ["message", H, "messages"], ["message", H, "chat"], ["message", H, "conversation"], ["message", H, "dm"],
  ["message", H, "mensaje"], ["message", H, "mensagem"], ["message", H, "sandesh"], ["message", H, "transcript"],
  ["message", M, "prompt"], ["message", M, "reply"], ["message", M, "comment"], ["message", L, "content"], ["message", L, "body"],
  // IP address
  ["ip", H, "ip"], ["ip", H, "ip", "address"], ["ip", H, "ipaddress"], ["ip", H, "remote", "addr"], ["ip", H, "client", "ip"],
  ["ip", M, "user", "agent"],
];

// Words that make a name about the data rather than the data itself (email_verified, has_phone, password_set_at...).
const META_FIRST = new Set(["is", "has", "can", "should", "was", "num", "count", "total", "max", "min"]);
const META_LAST = new Set(["verified", "confirmed", "enabled", "count", "set", "changed", "updated", "sent", "required", "opt", "consent", "visible", "public", "type", "kind", "status", "length", "len", "attempts", "expires", "expiry", "expired", "format", "template", "templates", "provider", "id", "at"]);
// A trailing "_id" is a reference to a row, except when the words before it name an identity document.
// A word that says the name is about something else: an IP or wallet address isn't a postal address, an error message
// isn't one person writing to another. Read off the column names of 217 public apps (25 Dec 2026).
const NOT = {
  address: ["ip", "mac", "wallet", "contract", "token"],
  message: ["error", "status", "failure", "maintenance", "banner", "negative", "to", "hash", "version", "category", "system", "role", "base", "style", "cover"],
  phone: ["image", "path", "banner", "group", "template", "layout", "app", "session"],
  email: ["config", "error", "quality", "confidence", "template", "resend", "scheduled", "domain"],
  location: ["storage", "accuracy"],
  dob: ["style", "restriction", "building", "property", "pet", "animal", "account", "vehicle", "country", "min", "max", "minima", "maxima", "minimum", "maximum", "months", "minutes", "seconds", "hours", "days", "depreciation", "rating", "level", "cache", "session"],
  gov_id: ["invoice", "supplier", "provider", "proveedor", "fornecedor", "company", "bar"],
  health: ["expertise", "rating", "weather", "filter", "trigger", "road", "check", "title", "class", "key", "pest", "font", "score", "path", "tread", "pressure", "battery", "server", "service", "system", "api", "device", "engine", "license", "licence", "trial"],
  credential: ["address", "concurrency", "note", "location", "content", "input", "ip"],
  payment: ["health", "views", "style", "mode", "tier", "period", "cycle", "model", "discount", "next", "interval", "email", "phone", "address", "key", "api", "license", "licence", "twitter", "qr", "gift"],
  name: ["arquivo", "archivo", "area", "processo", "setor", "insumo", "tela", "loja", "empresa", "branch", "group", "bot", "company", "produto", "producto"],
};
// "card" alone is a bank card only next to a word like these: sales by card, a card's layout and a report card are not.
const CARD = new Set(["holder", "cardholder", "last", "four", "digits", "exp", "expiration", "data", "details", "info", "token", "encrypted", "masked", "no", "num"]);
// billing_city and billing_contact_name are an address and a name, each with a label of its own.
const BILLING_NOT = new Set(["name", "city", "state", "country", "zip", "postal", "street", "line1", "line2", "contact"]);
// An age or a symptom in these tables is a pet's, a product's or a machine's.
const THINGS = new Set(["pet", "pets", "animal", "animals", "product", "products", "item", "items", "character", "characters", "app", "apps", "vehicle", "vehicles", "car", "cars", "tyres", "device", "devices", "equipment", "machine", "machines", "repair", "repairs"]);
const PERSON = /^(users?|drivers?|riders?|passengers?|patients?|customers?|clients?|members?|owners?|employees?|students?|staff|people|persons?|guests?|contacts?|usuarios?|clientes?|pacientes?)$/;
// app_users and car_drivers are people; pet_profiles and user_devices are not.
function aboutThings(table) {
  const ws = words(table);
  const last = ws[ws.length - 1] ?? "";
  if (PERSON.test(last)) return false;
  const things = ws.filter((w) => THINGS.has(w));
  if (/^(profiles?|accounts?)$/.test(last)) return things.some((w) => !/^apps?$/.test(w));
  return things.length > 0;
}
// Names that end in a word from META_LAST and are still the data itself.
const KEEP_WHOLE = [["blood", "type"]];
const ID_KEEP = new Set(["national", "voter", "tax", "upi", "kyc", "aadhaar", "aadhar", "passport", "pan", "email", "mail", "e"]);

const MEDICAL_TABLES = /patient|paciente|medical|health|dental|clinic|treatment|diagnos|symptom/;
const PEOPLE_TABLES = /^(users?|profiles?|accounts?|staff|people|persons?|pessoas|personas|funcionarios?|empleados?|contact_(messages?|submissions?|requests?|forms?)|waitlist|waiting_list)$|(^|_)(customers?|clients?|members?|students?|patients?|employees?|contacts?|leads?|drivers?|riders?|passengers?|travell?ers?|guests?|donors?|volunteers?|applicants?|candidates?|candidatos?|subscribers?|usuarios?|clientes?|pacientes?|alunos?|estudiantes?)$/;

export function words(name) {
  const s = String(name ?? "").slice(0, 200).normalize("NFD").replace(/\p{M}+/gu, "");
  return s
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

const hasRun = (ws, run) => {
  outer: for (let i = 0; i + run.length <= ws.length; i++) {
    for (let j = 0; j < run.length; j++) if (ws[i + j] !== run[j]) continue outer;
    return true;
  }
  return false;
};

const RANK = { high: 3, medium: 2, low: 1 };

// Column type families that rule some categories out. Types come from SQL (int4, text...) or TypeScript (number...).
function typeFamily(type) {
  const t = String(type ?? "").toLowerCase().replace(/\[\]$/, "");
  if (!t || t === "unknown") return "unknown";
  if (t === "bool" || t === "boolean") return "bool";
  if (/^(int[248]?|integer|bigint|smallint|serial|bigserial|float[48]?|real|double precision|numeric|decimal|number)$/.test(t)) return "number";
  if (/^(timestamp|timestamptz|time|timetz|interval|timestamp with time zone|timestamp without time zone)$/.test(t)) return "time";
  if (t === "date") return "date";
  if (t === "uuid") return "uuid";
  if (t === "inet" || t === "cidr") return "inet";
  if (/^(geography|geometry|point|box|polygon)$/.test(t)) return "geo";
  return "other";
}

// -> [{ category, confidence, by: "name" | "type" }], most harmful first. Empty when nothing matched.
export function classifyColumn(name, type = null, tableName = null) {
  const fam = typeFamily(type);
  const out = new Map();
  const add = (category, confidence, by) => {
    const cur = out.get(category);
    if (!cur || RANK[confidence] > RANK[cur.confidence]) out.set(category, { category, confidence, by });
  };
  if (fam === "inet") add("ip", "high", "type");
  if (fam === "geo") add("location", "high", "type");
  let ws = words(name);
  const compact = ws.join("");
  if (ws.length && fam !== "bool" && !META_FIRST.has(ws[0])) {
    // "user_id", "email_verified", "phone_type": the name describes the data, it isn't the data.
    const last = ws[ws.length - 1];
    const idRef = last === "id" && ws.length > 1 && !ID_KEEP.has(ws[ws.length - 2]);
    const whole = KEEP_WHOLE.some((run) => run.length <= ws.length && hasRun(ws.slice(-run.length), run));
    if (whole || !(META_LAST.has(last) && ws.length > 1 && (last !== "id" || idRef))) {
      for (const [category, confidence, ...run] of RULES) {
        if (ws.length === 1 && (ws[0] === "nome" || ws[0] === "nombre")) break; // a bare "name", below
        if (!(hasRun(ws, run) || (run.length > 1 && compact === run.join("")))) continue;
        if (fam === "time" && category !== "dob") continue;
        // A uuid is a reference (votes.voter_id) or a one-time token, never a phone number or an ID card.
        if (fam === "uuid" && category !== "credential" && category !== "api_key") continue;
        // A pix_key is where the money goes; a pix_qr_code is one charge.
        if (!(["pix", "iban", "bank"].includes(run[0]) && ws[ws.length - 1] === "key") && !(category === "health" && ws.includes("blood")) && NOT[category]?.some((w) => ws.includes(w) && !run.includes(w))) continue;
        if (category === "credential" && run[0] === "pin" && hasRun(ws, ["pin", "code"])) continue;
        if (fam === "number" && ["email", "name", "credential", "api_key", "message", "health", "gov_id", "address"].includes(category) && !["pincode", "zip", "zipcode", "postcode", "cep"].some((w) => ws.includes(w))) continue;
        if (fam === "date" && !["dob", "health"].includes(category)) continue;
        // A doctor's or a clinic's licence number is a professional register entry; a customer's is a driving licence.
        const professional = category === "gov_id" && /^licen[sc]e$/.test(run[0]) && !PEOPLE_TABLES.test(String(tableName ?? "").toLowerCase());
        // "condition" is a car's or a product's nearly everywhere (19 of 21 public apps); in a medical table it's the patient's.
        const medical = category === "health" && ["condition", "weight"].includes(run[0]) && MEDICAL_TABLES.test(String(tableName ?? "").toLowerCase());
        if (run.length === 1 && run[0] === "card" && ws.length > 1 && !ws.some((w) => CARD.has(w))) continue;
        // id_card_number and aadhaar_card_number are ID cards.
        if (category === "payment" && run[0] === "card" && /^(id|identity|electoral|voter|aadhaar|aadhar|pan|national)$/.test(ws[ws.indexOf("card") - 1] ?? "")) continue;
        if (category === "payment" && run[0] === "billing" && ws.some((w) => BILLING_NOT.has(w))) continue;
        // "document_number" is a person's ID next to people or in a KYC table, and an invoice's or a file's elsewhere.
        const paper = category === "gov_id" && /^(document|numero)$/.test(run[0]) && !PEOPLE_TABLES.test(String(tableName ?? "").toLowerCase()) && !/kyc|identit|verif/i.test(String(tableName ?? ""));
        const thing = ["dob", "health"].includes(category) && aboutThings(tableName);
        add(category, professional || paper || thing ? "low" : medical ? "medium" : confidence, "name");
      }
    }
  }
  // A bare "name" is someone's name in a people table, and probably something else (a product, a team) elsewhere.
  if (ws.length === 1 && ["name", "nome", "nombre"].includes(ws[0]) && fam !== "bool" && fam !== "number") {
    add("name", PEOPLE_TABLES.test(String(tableName ?? "").toLowerCase()) ? "medium" : "low", "name");
  }
  return [...out.values()].sort((a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category));
}

// Storage buckets and Firebase paths have no columns: their name is the only hint about what the files hold.
export function classifyContainerName(name) {
  const ws = words(name);
  const out = new Map();
  const hints = [
    ["gov_id", ["kyc"], ["aadhaar"], ["aadhar"], ["passport"], ["passports"], ["id", "documents"], ["id", "docs"], ["id", "proofs"], ["identity"], ["pan", "cards"], ["licenses"]],
    ["health", ["medical"], ["patients"], ["patient"], ["prescriptions"], ["reports", "medical"], ["health"], ["lab", "reports"], ["xrays"], ["scans"]],
    ["payment", ["invoices"], ["receipts"], ["bank", "statements"], ["statements"], ["payslips"]],
    ["message", ["messages"], ["chats"], ["chat"], ["conversations"], ["attachments"]],
    ["photo", ["avatars"], ["avatar"], ["profile", "photos"], ["profile", "pictures"], ["selfies"], ["selfie"], ["photos"], ["faces"]],
    ["name", ["resumes"], ["cvs"]],
    ["location", ["locations"], ["tracking"]],
  ];
  for (const [category, ...runs] of hints) for (const run of runs) if (hasRun(ws, run)) out.set(category, { category, confidence: "medium", by: "name" });
  return [...out.values()].sort((a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category));
}

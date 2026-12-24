// The one place Data Map uses Rolelock's code. Data Map has no SQL parser and no policy model of its own: it uses
// Rolelock's (the real Postgres grammar as WebAssembly, and the migration state model). The files in rolelock-src/ are
// copied unedited from a Rolelock release; rolelock-src/SOURCE.json says which, with a hash of each file, and
// `npm run rolelock -- vX.Y.Z` copies a newer one.
export { initParser, parseSqlFile, parseExpression, tryParse, tryParsePlpgsql, parserReady, PARSER_VERSION } from "./rolelock-src/core/sql/parse.mjs";
export { buildModel, hasPrivilege, canExecute } from "./rolelock-src/core/sql/state.mjs";
export { isCallerId, literal, strings, rangeVarName, walk, funcNameParts, typeOf } from "./rolelock-src/core/sql/ast.mjs";
export { sortMigrations, isMigrationName } from "./rolelock-src/core/projects.mjs";
export { parseTs } from "./rolelock-src/core/ts/parse.mjs";
export { stripUnsafe, compareBytes, normalizeText, findBidi } from "./rolelock-src/core/util.mjs";
export { safeName, lintPrompt } from "./rolelock-src/core/prompts.mjs";
export { readBoundedBytes } from "./rolelock-src/io/read-file.mjs";
export { refuseRoot } from "./rolelock-src/io/walk.mjs";
export { loadParserWasm } from "./rolelock-src/io/load.mjs";

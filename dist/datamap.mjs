#!/usr/bin/env node
import { createRequire as __dmRequire } from "node:module";
import { fileURLToPath as __dmPath } from "node:url";
import { dirname as __dmDir } from "node:path";
const require = __dmRequire(import.meta.url);
const __filename = __dmPath(import.meta.url);
const __dirname = __dmDir(__filename);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/version.mjs
var VERSION;
var init_version = __esm({
  "src/version.mjs"() {
    VERSION = "0.3.2";
  }
});

// node_modules/@pgsql/types/types.js
var require_types = __commonJS({
  "node_modules/@pgsql/types/types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
  }
});

// node_modules/@pgsql/types/enums.js
var require_enums = __commonJS({
  "node_modules/@pgsql/types/enums.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
  }
});

// node_modules/@pgsql/types/index.js
var require_types2 = __commonJS({
  "node_modules/@pgsql/types/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    __exportStar(require_types(), exports);
    __exportStar(require_enums(), exports);
  }
});

// node_modules/libpg-query/wasm/libpg-query.js
var require_libpg_query = __commonJS({
  "node_modules/libpg-query/wasm/libpg-query.js"(exports, module) {
    var PgQueryModule = (() => {
      var _scriptName = globalThis.document?.currentScript?.src;
      return async function(moduleArg = {}) {
        var Module = moduleArg;
        var ENVIRONMENT_IS_WEB = !!globalThis.window;
        var ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope;
        var ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != "renderer";
        if (ENVIRONMENT_IS_NODE && typeof __dirname == "undefined") ENVIRONMENT_IS_NODE = false;
        if (ENVIRONMENT_IS_WORKER && !globalThis.self?.location) ENVIRONMENT_IS_WORKER = false;
        var programArgs = [];
        var thisProgram = "./this.program";
        var quit_ = (status, toThrow) => {
          throw toThrow;
        };
        if (typeof __filename != "undefined") {
          _scriptName = __filename;
        } else if (ENVIRONMENT_IS_WORKER) {
          _scriptName = self.location.href;
        }
        var scriptDirectory = "";
        function locateFile(path4) {
          if (Module["locateFile"]) {
            return Module["locateFile"](path4, scriptDirectory);
          }
          return scriptDirectory + path4;
        }
        var readAsync, readBinary;
        if (ENVIRONMENT_IS_NODE) {
          var fs5 = __require("node:fs");
          scriptDirectory = __dirname + "/";
          readBinary = (filename) => {
            filename = isFileURI(filename) ? new URL(filename) : filename;
            var ret = fs5.readFileSync(filename);
            return ret;
          };
          readAsync = async (filename, binary = true) => {
            filename = isFileURI(filename) ? new URL(filename) : filename;
            var ret = fs5.readFileSync(filename, binary ? void 0 : "utf8");
            return ret;
          };
          if (process.argv.length > 1) {
            thisProgram = process.argv[1].replace(/\\/g, "/");
          }
          programArgs = process.argv.slice(2);
          quit_ = (status, toThrow) => {
            process.exitCode = status;
            throw toThrow;
          };
        } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
          try {
            scriptDirectory = new URL(".", _scriptName).href;
          } catch {
          }
          {
            if (ENVIRONMENT_IS_WORKER) {
              readBinary = (url) => {
                var xhr = new XMLHttpRequest();
                xhr.open("GET", url, false);
                xhr.responseType = "arraybuffer";
                xhr.send(null);
                return new Uint8Array(xhr.response);
              };
            }
            readAsync = async (url) => {
              var response = await fetch(url, { credentials: "same-origin" });
              if (response.ok) {
                return response.arrayBuffer();
              }
              throw new Error(response.status + " : " + response.url);
            };
          }
        } else {
        }
        var out = console.log.bind(console);
        var err = console.error.bind(console);
        var wasmBinary;
        var ABORT = false;
        var EXITSTATUS;
        var isFileURI = (filename) => filename.startsWith("file://");
        class EmscriptenEH {
        }
        class EmscriptenSjLj extends EmscriptenEH {
        }
        var runtimeInitialized = false;
        function getMemoryBuffer() {
          return wasmMemory.buffer;
        }
        function updateMemoryViews() {
          if (HEAP8?.buffer?.resizable) return;
          var b = getMemoryBuffer();
          HEAP8 = new Int8Array(b);
          HEAP16 = new Int16Array(b);
          Module["HEAPU8"] = HEAPU8 = new Uint8Array(b);
          HEAPU16 = new Uint16Array(b);
          HEAP32 = new Int32Array(b);
          Module["HEAPU32"] = HEAPU32 = new Uint32Array(b);
          HEAPF32 = new Float32Array(b);
          HEAPF64 = new Float64Array(b);
          HEAP64 = new BigInt64Array(b);
          HEAPU64 = new BigUint64Array(b);
        }
        function preRun() {
          var preRun2 = Module["preRun"];
          if (preRun2) {
            if (typeof preRun2 == "function") preRun2 = [preRun2];
            onPreRuns.push(...preRun2);
          }
          callRuntimeCallbacks(onPreRuns);
        }
        function initRuntime() {
          runtimeInitialized = true;
          if (!Module["noFSInit"] && !FS.initialized) FS.init();
          TTY.init();
          wasmExports["A"]();
          FS.ignorePermissions = false;
        }
        function postRun() {
          var postRun2 = Module["postRun"];
          if (postRun2) {
            if (typeof postRun2 == "function") postRun2 = [postRun2];
            onPostRuns.push(...postRun2);
          }
          callRuntimeCallbacks(onPostRuns);
        }
        function abort(what2) {
          Module["onAbort"]?.(what2);
          what2 = `Aborted(${what2})`;
          err(what2);
          ABORT = true;
          what2 += ". Build with -sASSERTIONS for more info.";
          var e = new WebAssembly.RuntimeError(what2);
          throw e;
        }
        var wasmBinaryFile;
        function findWasmBinary() {
          return locateFile("libpg-query.wasm");
        }
        function getBinarySync(file) {
          if (readBinary) {
            return readBinary(file);
          }
          throw "both async and sync fetching of the wasm failed";
        }
        async function getWasmBinary(binaryFile) {
          if (!wasmBinary) {
            try {
              var response = await readAsync(binaryFile);
              return new Uint8Array(response);
            } catch {
            }
          }
          return getBinarySync(binaryFile);
        }
        async function instantiateArrayBuffer(binaryFile, imports) {
          try {
            var binary = await getWasmBinary(binaryFile);
            var instance = await WebAssembly.instantiate(binary, imports);
            return instance;
          } catch (reason) {
            err(`failed to asynchronously prepare wasm: ${reason}`);
            abort(reason);
          }
        }
        async function instantiateAsync(binary, binaryFile, imports) {
          if (!binary && !ENVIRONMENT_IS_NODE) {
            try {
              var response = fetch(binaryFile, { credentials: "same-origin" });
              var instantiationResult = await WebAssembly.instantiateStreaming(response, imports);
              return instantiationResult;
            } catch (reason) {
              err(`wasm streaming compile failed: ${reason}`);
              err("falling back to ArrayBuffer instantiation");
            }
          }
          return instantiateArrayBuffer(binaryFile, imports);
        }
        function getWasmImports() {
          var imports = { a: wasmImports };
          return imports;
        }
        async function createWasm() {
          function receiveInstance(instance) {
            wasmExports = instance.exports;
            assignWasmExports(wasmExports);
            updateMemoryViews();
            return wasmExports;
          }
          function receiveInstantiationResult(result2) {
            return receiveInstance(result2["instance"]);
          }
          var info = getWasmImports();
          var instantiateWasm = Module["instantiateWasm"];
          if (instantiateWasm) {
            return new Promise((resolve) => {
              instantiateWasm(info, (inst) => resolve(receiveInstance(inst)));
            });
          }
          wasmBinaryFile ??= findWasmBinary();
          var result = await instantiateAsync(wasmBinary, wasmBinaryFile, info);
          var exports2 = receiveInstantiationResult(result);
          return exports2;
        }
        class ExitStatus {
          name = "ExitStatus";
          constructor(status) {
            this.message = `Program terminated with exit(${status})`;
            this.status = status;
          }
        }
        var HEAP16;
        var HEAP32;
        var HEAP64;
        var HEAP8;
        var HEAPF32;
        var HEAPF64;
        var HEAPU16;
        var HEAPU32;
        var HEAPU64;
        var HEAPU8;
        var callRuntimeCallbacks = (callbacks) => {
          while (callbacks.length > 0) {
            callbacks.shift()(Module);
          }
        };
        var onPostRuns = [];
        var onPreRuns = [];
        function getValue(ptr, type = "i8") {
          if (type.endsWith("*")) type = "*";
          switch (type) {
            case "i1":
              return HEAP8[ptr];
            case "i8":
              return HEAP8[ptr];
            case "i16":
              return HEAP16[ptr >> 1];
            case "i32":
              return HEAP32[ptr >> 2];
            case "i64":
              return HEAP64[ptr >> 3];
            case "float":
              return HEAPF32[ptr >> 2];
            case "double":
              return HEAPF64[ptr >> 3];
            case "*":
              return HEAPU32[ptr >> 2];
            default:
              abort(`invalid type for getValue: ${type}`);
          }
        }
        var noExitRuntime = true;
        var stackRestore = (val) => __emscripten_stack_restore(val);
        var stackSave = () => _emscripten_stack_get_current();
        var UTF8Decoder = globalThis.TextDecoder && new TextDecoder();
        var findStringEnd = (heapOrArray, idx, maxBytesToRead, ignoreNul) => {
          var maxIdx = idx + maxBytesToRead;
          if (ignoreNul) return maxIdx;
          while (heapOrArray[idx] && !(idx >= maxIdx)) ++idx;
          return idx;
        };
        var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead, ignoreNul) => {
          var endPtr = findStringEnd(heapOrArray, idx, maxBytesToRead, ignoreNul);
          if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) {
            return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
          }
          var str = "";
          while (idx < endPtr) {
            var u0 = heapOrArray[idx++];
            if (!(u0 & 128)) {
              str += String.fromCharCode(u0);
              continue;
            }
            var u1 = heapOrArray[idx++] & 63;
            if ((u0 & 224) == 192) {
              str += String.fromCharCode((u0 & 31) << 6 | u1);
              continue;
            }
            var u2 = heapOrArray[idx++] & 63;
            if ((u0 & 240) == 224) {
              u0 = (u0 & 15) << 12 | u1 << 6 | u2;
            } else {
              u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
            }
            if (u0 < 65536) {
              str += String.fromCharCode(u0);
            } else {
              var ch = u0 - 65536;
              str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
            }
          }
          return str;
        };
        var UTF8ToString = (ptr, maxBytesToRead, ignoreNul) => ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead, ignoreNul) : "";
        var ___assert_fail = (condition, filename, line, func) => abort(`Assertion failed: ${UTF8ToString(condition)}, at: ` + [filename ? UTF8ToString(filename) : "unknown filename", line, func ? UTF8ToString(func) : "unknown function"]);
        var __abort_js = () => abort("");
        var runtimeKeepaliveCounter = 0;
        var __emscripten_runtime_keepalive_clear = () => {
          noExitRuntime = false;
          runtimeKeepaliveCounter = 0;
        };
        var __emscripten_throw_longjmp = () => {
          throw new EmscriptenSjLj();
        };
        var timers = {};
        var handleException = (e) => {
          if (e instanceof ExitStatus || e == "unwind") {
            return EXITSTATUS;
          }
          quit_(1, e);
        };
        var keepRuntimeAlive = () => noExitRuntime || runtimeKeepaliveCounter > 0;
        var _proc_exit = (code2) => {
          EXITSTATUS = code2;
          if (!keepRuntimeAlive()) {
            Module["onExit"]?.(code2);
            ABORT = true;
          }
          quit_(code2, new ExitStatus(code2));
        };
        var exitJS = (status, implicit) => {
          EXITSTATUS = status;
          _proc_exit(status);
        };
        var _exit = exitJS;
        var maybeExit = () => {
          if (!keepRuntimeAlive()) {
            try {
              _exit(EXITSTATUS);
            } catch (e) {
              handleException(e);
            }
          }
        };
        var callUserCallback = (func) => {
          if (ABORT) {
            return;
          }
          try {
            return func();
          } catch (e) {
            handleException(e);
          } finally {
            maybeExit();
          }
        };
        var _emscripten_get_now = () => performance.now();
        var __setitimer_js = (which, timeout_ms) => {
          if (timers[which]) {
            clearTimeout(timers[which].id);
            delete timers[which];
          }
          if (!timeout_ms) return 0;
          var id = setTimeout(() => {
            delete timers[which];
            callUserCallback(() => __emscripten_timeout(which, _emscripten_get_now()));
          }, timeout_ms);
          timers[which] = { id, timeout_ms };
          return 0;
        };
        var getHeapMax = () => 1073741824;
        var alignMemory = (size, alignment) => Math.ceil(size / alignment) * alignment;
        var growMemory = (size) => {
          var oldHeapSize = wasmMemory.buffer.byteLength;
          var pages = (size - oldHeapSize + 65535) / 65536 | 0;
          try {
            wasmMemory.grow(pages);
            updateMemoryViews();
            return 1;
          } catch (e) {
          }
        };
        var _emscripten_resize_heap = (requestedSize) => {
          var oldSize = HEAPU8.length;
          requestedSize >>>= 0;
          var maxHeapSize = getHeapMax();
          if (requestedSize > maxHeapSize) {
            return false;
          }
          for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
            var overGrownHeapSize = oldSize * (1 + 0.2 / cutDown);
            overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
            var newSize = Math.min(maxHeapSize, alignMemory(Math.max(requestedSize, overGrownHeapSize), 65536));
            var replacement = growMemory(newSize);
            if (replacement) {
              return true;
            }
          }
          return false;
        };
        var PATH = { isAbs: (path4) => path4.charAt(0) === "/", splitPath: (filename) => {
          var splitPathRe = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
          return splitPathRe.exec(filename).slice(1);
        }, normalizeArray: (parts, allowAboveRoot) => {
          var up = 0;
          for (var i = parts.length - 1; i >= 0; i--) {
            var last = parts[i];
            if (last === ".") {
              parts.splice(i, 1);
            } else if (last === "..") {
              parts.splice(i, 1);
              up++;
            } else if (up) {
              parts.splice(i, 1);
              up--;
            }
          }
          if (allowAboveRoot) {
            for (; up; up--) {
              parts.unshift("..");
            }
          }
          return parts;
        }, normalize: (path4) => {
          var isAbsolute = PATH.isAbs(path4), trailingSlash = path4.slice(-1) === "/";
          path4 = PATH.normalizeArray(path4.split("/").filter((p) => !!p), !isAbsolute).join("/");
          if (!path4 && !isAbsolute) {
            path4 = ".";
          }
          if (path4 && trailingSlash) {
            path4 += "/";
          }
          return (isAbsolute ? "/" : "") + path4;
        }, dirname: (path4) => {
          var result = PATH.splitPath(path4), root = result[0], dir = result[1];
          if (!root && !dir) {
            return ".";
          }
          if (dir) {
            dir = dir.slice(0, -1);
          }
          return root + dir;
        }, basename: (path4) => path4 && path4.match(/([^\/]+|\/)\/*$/)[1], join: (...paths) => PATH.normalize(paths.join("/")), join2: (l, r) => PATH.normalize(l + "/" + r) };
        var initRandomFill = () => {
          if (ENVIRONMENT_IS_NODE) {
            var nodeCrypto = __require("node:crypto");
            return (view) => (nodeCrypto.randomFillSync(view), 0);
          }
          return (view) => (crypto.getRandomValues(view), 0);
        };
        var randomFill = (view) => (randomFill = initRandomFill())(view);
        var PATH_FS = { resolve: (...args) => {
          var resolvedPath = "", resolvedAbsolute = false;
          for (var i = args.length - 1; i >= -1 && !resolvedAbsolute; i--) {
            var path4 = i >= 0 ? args[i] : FS.cwd();
            if (typeof path4 != "string") {
              throw new TypeError("Arguments to path.resolve must be strings");
            } else if (!path4) {
              return "";
            }
            resolvedPath = path4 + "/" + resolvedPath;
            resolvedAbsolute = PATH.isAbs(path4);
          }
          resolvedPath = PATH.normalizeArray(resolvedPath.split("/").filter((p) => !!p), !resolvedAbsolute).join("/");
          return (resolvedAbsolute ? "/" : "") + resolvedPath || ".";
        }, relative: (from, to) => {
          from = PATH_FS.resolve(from).slice(1);
          to = PATH_FS.resolve(to).slice(1);
          function trim(arr) {
            var start = 0;
            for (; start < arr.length; start++) {
              if (arr[start] !== "") break;
            }
            var end = arr.length - 1;
            for (; end >= 0; end--) {
              if (arr[end] !== "") break;
            }
            if (start > end) return [];
            return arr.slice(start, end - start + 1);
          }
          var fromParts = trim(from.split("/"));
          var toParts = trim(to.split("/"));
          var length = Math.min(fromParts.length, toParts.length);
          var samePartsLength = length;
          for (var i = 0; i < length; i++) {
            if (fromParts[i] !== toParts[i]) {
              samePartsLength = i;
              break;
            }
          }
          var outputParts = [];
          for (var i = samePartsLength; i < fromParts.length; i++) {
            outputParts.push("..");
          }
          outputParts = outputParts.concat(toParts.slice(samePartsLength));
          return outputParts.join("/");
        } };
        var FS_stdin_getChar_buffer = [];
        var lengthBytesUTF8 = (str) => {
          var len = 0;
          for (var i = 0; i < str.length; ++i) {
            var c = str.charCodeAt(i);
            if (c <= 127) {
              len++;
            } else if (c <= 2047) {
              len += 2;
            } else if (c >= 55296 && c <= 57343) {
              len += 4;
              ++i;
            } else {
              len += 3;
            }
          }
          return len;
        };
        var stringToUTF8Array = (str, heap, outIdx, maxBytesToWrite) => {
          if (!(maxBytesToWrite > 0)) return 0;
          var startIdx = outIdx;
          var endIdx = outIdx + maxBytesToWrite - 1;
          for (var i = 0; i < str.length; ++i) {
            var u = str.codePointAt(i);
            if (u <= 127) {
              if (outIdx >= endIdx) break;
              heap[outIdx++] = u;
            } else if (u <= 2047) {
              if (outIdx + 1 >= endIdx) break;
              heap[outIdx++] = 192 | u >> 6;
              heap[outIdx++] = 128 | u & 63;
            } else if (u <= 65535) {
              if (outIdx + 2 >= endIdx) break;
              heap[outIdx++] = 224 | u >> 12;
              heap[outIdx++] = 128 | u >> 6 & 63;
              heap[outIdx++] = 128 | u & 63;
            } else {
              if (outIdx + 3 >= endIdx) break;
              heap[outIdx++] = 240 | u >> 18;
              heap[outIdx++] = 128 | u >> 12 & 63;
              heap[outIdx++] = 128 | u >> 6 & 63;
              heap[outIdx++] = 128 | u & 63;
              i++;
            }
          }
          heap[outIdx] = 0;
          return outIdx - startIdx;
        };
        var intArrayFromString = (stringy, dontAddNull, length) => {
          var len = length > 0 ? length : lengthBytesUTF8(stringy) + 1;
          var u8array = new Array(len);
          var numBytesWritten = stringToUTF8Array(stringy, u8array, 0, u8array.length);
          if (dontAddNull) u8array.length = numBytesWritten;
          return u8array;
        };
        var FS_stdin_getChar = () => {
          if (!FS_stdin_getChar_buffer.length) {
            var result = null;
            if (ENVIRONMENT_IS_NODE) {
              var BUFSIZE = 256;
              var buf = Buffer.alloc(BUFSIZE);
              var bytesRead = 0;
              var fd = process.stdin.fd;
              try {
                bytesRead = fs5.readSync(fd, buf, 0, BUFSIZE);
              } catch (e) {
                if (e.toString().includes("EOF")) bytesRead = 0;
                else throw e;
              }
              if (bytesRead > 0) {
                result = buf.slice(0, bytesRead).toString("utf-8");
              }
            } else if (globalThis.window?.prompt) {
              result = window.prompt("Input: ");
              if (result !== null) {
                result += "\n";
              }
            } else {
            }
            if (!result) {
              return null;
            }
            FS_stdin_getChar_buffer = intArrayFromString(result, true);
          }
          return FS_stdin_getChar_buffer.shift();
        };
        var TTY = { ttys: [], init() {
        }, shutdown() {
        }, register(dev, ops) {
          TTY.ttys[dev] = { input: [], output: [], ops };
          FS.registerDevice(dev, TTY.stream_ops);
        }, stream_ops: { open(stream) {
          var tty = TTY.ttys[stream.node.rdev];
          if (!tty) {
            throw new FS.ErrnoError(43);
          }
          stream.tty = tty;
          stream.seekable = false;
        }, close(stream) {
          stream.tty.ops.fsync(stream.tty);
        }, fsync(stream) {
          stream.tty.ops.fsync(stream.tty);
        }, read(stream, buffer, offset, length, pos) {
          if (!stream.tty || !stream.tty.ops.get_char) {
            throw new FS.ErrnoError(60);
          }
          var bytesRead = 0;
          for (var i = 0; i < length; i++) {
            var result;
            try {
              result = stream.tty.ops.get_char(stream.tty);
            } catch (e) {
              throw new FS.ErrnoError(29);
            }
            if (result === void 0 && bytesRead === 0) {
              throw new FS.ErrnoError(6);
            }
            if (result === null || result === void 0) break;
            bytesRead++;
            buffer[offset + i] = result;
          }
          if (bytesRead) {
            stream.node.atime = Date.now();
          }
          return bytesRead;
        }, write(stream, buffer, offset, length, pos) {
          if (!stream.tty || !stream.tty.ops.put_char) {
            throw new FS.ErrnoError(60);
          }
          try {
            for (var i = 0; i < length; i++) {
              stream.tty.ops.put_char(stream.tty, buffer[offset + i]);
            }
          } catch (e) {
            throw new FS.ErrnoError(29);
          }
          if (length) {
            stream.node.mtime = stream.node.ctime = Date.now();
          }
          return i;
        } }, default_tty_ops: { get_char(tty) {
          return FS_stdin_getChar();
        }, put_char(tty, val) {
          if (val === null || val === 10) {
            out(UTF8ArrayToString(tty.output));
            tty.output = [];
          } else {
            if (val != 0) tty.output.push(val);
          }
        }, fsync(tty) {
          if (tty.output?.length > 0) {
            out(UTF8ArrayToString(tty.output));
            tty.output = [];
          }
        }, ioctl_tcgets(tty) {
          return { c_iflag: 25856, c_oflag: 5, c_cflag: 191, c_lflag: 35387, c_cc: [3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
        }, ioctl_tcsets(tty, optional_actions, data) {
          return 0;
        }, ioctl_tiocgwinsz(tty) {
          return [24, 80];
        } }, default_tty1_ops: { put_char(tty, val) {
          if (val === null || val === 10) {
            err(UTF8ArrayToString(tty.output));
            tty.output = [];
          } else {
            if (val != 0) tty.output.push(val);
          }
        }, fsync(tty) {
          if (tty.output?.length > 0) {
            err(UTF8ArrayToString(tty.output));
            tty.output = [];
          }
        } } };
        var mmapAlloc = (size) => {
          abort();
        };
        var MEMFS = { ops_table: null, mount(mount) {
          return MEMFS.createNode(null, "/", 16895, 0);
        }, createNode(parent, name, mode, dev) {
          if (FS.isBlkdev(mode) || FS.isFIFO(mode)) {
            throw new FS.ErrnoError(63);
          }
          MEMFS.ops_table ||= { dir: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, lookup: MEMFS.node_ops.lookup, mknod: MEMFS.node_ops.mknod, rename: MEMFS.node_ops.rename, unlink: MEMFS.node_ops.unlink, rmdir: MEMFS.node_ops.rmdir, readdir: MEMFS.node_ops.readdir, symlink: MEMFS.node_ops.symlink }, stream: { llseek: MEMFS.stream_ops.llseek } }, file: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: { llseek: MEMFS.stream_ops.llseek, read: MEMFS.stream_ops.read, write: MEMFS.stream_ops.write, mmap: MEMFS.stream_ops.mmap, msync: MEMFS.stream_ops.msync } }, link: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, readlink: MEMFS.node_ops.readlink }, stream: {} }, chrdev: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: FS.chrdev_stream_ops } };
          var node = FS.createNode(parent, name, mode, dev);
          if (FS.isDir(node.mode)) {
            node.node_ops = MEMFS.ops_table.dir.node;
            node.stream_ops = MEMFS.ops_table.dir.stream;
            node.contents = {};
          } else if (FS.isFile(node.mode)) {
            node.node_ops = MEMFS.ops_table.file.node;
            node.stream_ops = MEMFS.ops_table.file.stream;
            node.usedBytes = 0;
            node.contents = MEMFS.emptyFileContents ??= new Uint8Array(0);
          } else if (FS.isLink(node.mode)) {
            node.node_ops = MEMFS.ops_table.link.node;
            node.stream_ops = MEMFS.ops_table.link.stream;
          } else if (FS.isChrdev(node.mode)) {
            node.node_ops = MEMFS.ops_table.chrdev.node;
            node.stream_ops = MEMFS.ops_table.chrdev.stream;
          }
          node.atime = node.mtime = node.ctime = Date.now();
          if (parent) {
            parent.contents[name] = node;
            parent.atime = parent.mtime = parent.ctime = node.atime;
          }
          return node;
        }, getFileDataAsTypedArray(node) {
          return node.contents.subarray(0, node.usedBytes);
        }, expandFileStorage(node, newCapacity) {
          var prevCapacity = node.contents.length;
          if (prevCapacity >= newCapacity) return;
          var CAPACITY_DOUBLING_MAX = 1024 * 1024;
          newCapacity = Math.max(newCapacity, prevCapacity * (prevCapacity < CAPACITY_DOUBLING_MAX ? 2 : 1.125) >>> 0);
          if (prevCapacity) newCapacity = Math.max(newCapacity, 256);
          var oldContents = MEMFS.getFileDataAsTypedArray(node);
          node.contents = new Uint8Array(newCapacity);
          node.contents.set(oldContents);
        }, resizeFileStorage(node, newSize) {
          if (node.usedBytes == newSize) return;
          var oldContents = node.contents;
          node.contents = new Uint8Array(newSize);
          node.contents.set(oldContents.subarray(0, Math.min(newSize, node.usedBytes)));
          node.usedBytes = newSize;
        }, node_ops: { getattr(node) {
          var attr = {};
          attr.dev = FS.isChrdev(node.mode) ? node.id : 1;
          attr.ino = node.id;
          attr.mode = node.mode;
          attr.nlink = 1;
          attr.uid = 0;
          attr.gid = 0;
          attr.rdev = node.rdev;
          if (FS.isDir(node.mode)) {
            attr.size = 4096;
          } else if (FS.isFile(node.mode)) {
            attr.size = node.usedBytes;
          } else if (FS.isLink(node.mode)) {
            attr.size = node.link.length;
          } else {
            attr.size = 0;
          }
          attr.atime = new Date(node.atime);
          attr.mtime = new Date(node.mtime);
          attr.ctime = new Date(node.ctime);
          attr.blksize = 4096;
          attr.blocks = Math.ceil(attr.size / attr.blksize);
          return attr;
        }, setattr(node, attr) {
          for (const key of ["mode", "atime", "mtime", "ctime"]) {
            if (attr[key] != null) {
              node[key] = attr[key];
            }
          }
          if (attr.size !== void 0) {
            MEMFS.resizeFileStorage(node, attr.size);
          }
        }, lookup(parent, name) {
          if (!MEMFS.doesNotExistError) {
            MEMFS.doesNotExistError = new FS.ErrnoError(44);
            MEMFS.doesNotExistError.stack = "<generic error, no stack>";
          }
          throw MEMFS.doesNotExistError;
        }, mknod(parent, name, mode, dev) {
          return MEMFS.createNode(parent, name, mode, dev);
        }, rename(old_node, new_dir, new_name) {
          var new_node;
          try {
            new_node = FS.lookupNode(new_dir, new_name);
          } catch (e) {
          }
          if (new_node) {
            if (FS.isDir(old_node.mode)) {
              for (var i in new_node.contents) {
                throw new FS.ErrnoError(55);
              }
            }
            FS.hashRemoveNode(new_node);
          }
          delete old_node.parent.contents[old_node.name];
          new_dir.contents[new_name] = old_node;
          old_node.name = new_name;
          new_dir.ctime = new_dir.mtime = old_node.parent.ctime = old_node.parent.mtime = Date.now();
        }, unlink(parent, name) {
          delete parent.contents[name];
          parent.ctime = parent.mtime = Date.now();
        }, rmdir(parent, name) {
          var node = FS.lookupNode(parent, name);
          for (var i in node.contents) {
            throw new FS.ErrnoError(55);
          }
          delete parent.contents[name];
          parent.ctime = parent.mtime = Date.now();
        }, readdir(node) {
          return [".", "..", ...Object.keys(node.contents)];
        }, symlink(parent, newname, oldpath) {
          var node = MEMFS.createNode(parent, newname, 511 | 40960, 0);
          node.link = oldpath;
          return node;
        }, readlink(node) {
          if (!FS.isLink(node.mode)) {
            throw new FS.ErrnoError(28);
          }
          return node.link;
        } }, stream_ops: { read(stream, buffer, offset, length, position) {
          var contents = stream.node.contents;
          if (position >= stream.node.usedBytes) return 0;
          var size = Math.min(stream.node.usedBytes - position, length);
          buffer.set(contents.subarray(position, position + size), offset);
          return size;
        }, write(stream, buffer, offset, length, position, canOwn) {
          if (buffer.buffer === HEAP8.buffer) {
            canOwn = false;
          }
          if (!length) return 0;
          var node = stream.node;
          node.mtime = node.ctime = Date.now();
          if (canOwn) {
            node.contents = buffer.subarray(offset, offset + length);
            node.usedBytes = length;
          } else if (node.usedBytes === 0 && position === 0) {
            node.contents = buffer.slice(offset, offset + length);
            node.usedBytes = length;
          } else {
            MEMFS.expandFileStorage(node, position + length);
            node.contents.set(buffer.subarray(offset, offset + length), position);
            node.usedBytes = Math.max(node.usedBytes, position + length);
          }
          return length;
        }, llseek(stream, offset, whence) {
          var position = offset;
          if (whence === 1) {
            position += stream.position;
          } else if (whence === 2) {
            if (FS.isFile(stream.node.mode)) {
              position += stream.node.usedBytes;
            }
          }
          if (position < 0) {
            throw new FS.ErrnoError(28);
          }
          return position;
        }, mmap(stream, length, position, prot, flags) {
          if (!FS.isFile(stream.node.mode)) {
            throw new FS.ErrnoError(43);
          }
          var ptr;
          var allocated;
          var contents = stream.node.contents;
          if (!(flags & 2) && contents.buffer === HEAP8.buffer) {
            allocated = false;
            ptr = contents.byteOffset;
          } else {
            allocated = true;
            ptr = mmapAlloc(length);
            if (!ptr) {
              throw new FS.ErrnoError(48);
            }
            if (contents) {
              if (position > 0 || position + length < contents.length) {
                if (contents.subarray) {
                  contents = contents.subarray(position, position + length);
                } else {
                  contents = Array.prototype.slice.call(contents, position, position + length);
                }
              }
              HEAP8.set(contents, ptr);
            }
          }
          return { ptr, allocated };
        }, msync(stream, buffer, offset, length, mmapFlags) {
          MEMFS.stream_ops.write(stream, buffer, 0, length, offset, false);
          return 0;
        } } };
        var FS_modeStringToFlags = (str) => {
          if (typeof str != "string") return str;
          var flagModes = { r: 0, "r+": 2, w: 512 | 64 | 1, "w+": 512 | 64 | 2, a: 1024 | 64 | 1, "a+": 1024 | 64 | 2 };
          var flags = flagModes[str];
          if (typeof flags == "undefined") {
            throw new Error(`Unknown file open mode: ${str}`);
          }
          return flags;
        };
        var FS_fileDataToTypedArray = (data) => {
          if (typeof data == "string") {
            data = intArrayFromString(data, true);
          }
          if (!data.subarray) {
            data = new Uint8Array(data);
          }
          return data;
        };
        var FS_getMode = (canRead, canWrite) => {
          var mode = 0;
          if (canRead) mode |= 292 | 73;
          if (canWrite) mode |= 146;
          return mode;
        };
        var asyncLoad = async (url) => {
          var arrayBuffer = await readAsync(url);
          return new Uint8Array(arrayBuffer);
        };
        var FS_createDataFile = (...args) => FS.createDataFile(...args);
        var getUniqueRunDependency = (id) => id;
        var dependenciesPromise = null;
        var resolveRunDependencies = async () => dependenciesPromise;
        var runDependencies = 0;
        var dependenciesPromiseResolve = null;
        var removeRunDependency = (id) => {
          runDependencies--;
          Module["monitorRunDependencies"]?.(runDependencies);
          if (!runDependencies) {
            dependenciesPromiseResolve();
          }
        };
        var addRunDependency = (id) => {
          if (!runDependencies) {
            dependenciesPromise = new Promise((resolve) => dependenciesPromiseResolve = resolve);
          }
          runDependencies++;
          Module["monitorRunDependencies"]?.(runDependencies);
        };
        var preloadPlugins = [];
        var FS_handledByPreloadPlugin = async (byteArray, fullname) => {
          if (typeof Browser != "undefined") Browser.init();
          for (var plugin of preloadPlugins) {
            if (plugin["canHandle"](fullname)) {
              return plugin["handle"](byteArray, fullname);
            }
          }
          return byteArray;
        };
        var FS_preloadFile = async (parent, name, url, canRead, canWrite, dontCreateFile, canOwn, preFinish) => {
          var fullname = name ? PATH_FS.resolve(PATH.join2(parent, name)) : parent;
          var dep = getUniqueRunDependency(`cp ${fullname}`);
          addRunDependency(dep);
          try {
            var byteArray = url;
            if (typeof url == "string") {
              byteArray = await asyncLoad(url);
            }
            byteArray = await FS_handledByPreloadPlugin(byteArray, fullname);
            preFinish?.();
            if (!dontCreateFile) {
              FS_createDataFile(parent, name, byteArray, canRead, canWrite, canOwn);
            }
          } finally {
            removeRunDependency(dep);
          }
        };
        var FS_createPreloadedFile = (parent, name, url, canRead, canWrite, onload, onerror, dontCreateFile, canOwn, preFinish) => {
          FS_preloadFile(parent, name, url, canRead, canWrite, dontCreateFile, canOwn, preFinish).then(onload).catch(onerror);
        };
        var FS = { root: null, mounts: [], devices: {}, streams: [], nextInode: 1, nameTable: null, currentPath: "/", initialized: false, ignorePermissions: true, filesystems: null, syncFSRequests: 0, ErrnoError: class {
          name = "ErrnoError";
          constructor(errno) {
            this.errno = errno;
          }
        }, FSStream: class {
          shared = {};
          get object() {
            return this.node;
          }
          set object(val) {
            this.node = val;
          }
          get isRead() {
            return (this.flags & 2097155) !== 1;
          }
          get isWrite() {
            return (this.flags & 2097155) !== 0;
          }
          get isAppend() {
            return this.flags & 1024;
          }
          get flags() {
            return this.shared.flags;
          }
          set flags(val) {
            this.shared.flags = val;
          }
          get position() {
            return this.shared.position;
          }
          set position(val) {
            this.shared.position = val;
          }
        }, FSNode: class {
          node_ops = {};
          stream_ops = {};
          readMode = 292 | 73;
          writeMode = 146;
          mounted = null;
          constructor(parent, name, mode, rdev) {
            if (!parent) {
              parent = this;
            }
            this.parent = parent;
            this.mount = parent.mount;
            this.id = FS.nextInode++;
            this.name = name;
            this.mode = mode;
            this.rdev = rdev;
            this.atime = this.mtime = this.ctime = Date.now();
          }
          get read() {
            return (this.mode & this.readMode) === this.readMode;
          }
          set read(val) {
            val ? this.mode |= this.readMode : this.mode &= ~this.readMode;
          }
          get write() {
            return (this.mode & this.writeMode) === this.writeMode;
          }
          set write(val) {
            val ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
          }
          get isFolder() {
            return FS.isDir(this.mode);
          }
          get isDevice() {
            return FS.isChrdev(this.mode);
          }
          addListener(cb, exclusive = false) {
            var entry2 = { cb, exclusive };
            var listeners = this.listeners ??= /* @__PURE__ */ new Set();
            listeners.add(entry2);
            return { listeners, entry: entry2 };
          }
          notifyListeners(flags) {
            if (!this.listeners) return;
            var excl;
            for (var entry2 of this.listeners) {
              if (entry2.exclusive) (excl ||= []).push(entry2);
              else entry2.cb(flags);
            }
            if (excl) {
              var i = (this.exclTurn || 0) % excl.length;
              this.exclTurn = i + 1;
              excl[i].cb(flags);
            }
          }
        }, lookupPath(path4, opts = {}) {
          if (!path4) {
            throw new FS.ErrnoError(44);
          }
          opts.follow_mount ??= true;
          if (!PATH.isAbs(path4)) {
            path4 = FS.cwd() + "/" + path4;
          }
          linkloop: for (var nlinks = 0; nlinks < 40; nlinks++) {
            var parts = path4.split("/").filter((p) => !!p);
            var current = FS.root;
            var current_path = "/";
            for (var i = 0; i < parts.length; i++) {
              var islast = i === parts.length - 1;
              if (islast && opts.parent) {
                break;
              }
              if (parts[i] === ".") {
                continue;
              }
              if (parts[i] === "..") {
                current_path = PATH.dirname(current_path);
                if (FS.isRoot(current)) {
                  path4 = current_path + "/" + parts.slice(i + 1).join("/");
                  nlinks--;
                  continue linkloop;
                } else {
                  current = current.parent;
                }
                continue;
              }
              current_path = PATH.join2(current_path, parts[i]);
              try {
                current = FS.lookupNode(current, parts[i]);
              } catch (e) {
                if (e?.errno === 44 && islast && opts.noent_okay) {
                  return { path: current_path };
                }
                throw e;
              }
              if (FS.isMountpoint(current) && (!islast || opts.follow_mount)) {
                current = current.mounted.root;
              }
              if (FS.isLink(current.mode) && (!islast || opts.follow)) {
                if (!current.node_ops.readlink) {
                  throw new FS.ErrnoError(52);
                }
                var link = current.node_ops.readlink(current);
                if (!PATH.isAbs(link)) {
                  link = PATH.dirname(current_path) + "/" + link;
                }
                path4 = link + "/" + parts.slice(i + 1).join("/");
                continue linkloop;
              }
            }
            return { path: current_path, node: current };
          }
          throw new FS.ErrnoError(32);
        }, getPath(node) {
          var path4;
          while (true) {
            if (FS.isRoot(node)) {
              var mount = node.mount.mountpoint;
              if (!path4) return mount;
              return mount[mount.length - 1] !== "/" ? `${mount}/${path4}` : mount + path4;
            }
            path4 = path4 ? `${node.name}/${path4}` : node.name;
            node = node.parent;
          }
        }, hashName(parentid, name) {
          var hash = 0;
          for (var i = 0; i < name.length; i++) {
            hash = (hash << 5) - hash + name.charCodeAt(i) | 0;
          }
          return (parentid + hash >>> 0) % FS.nameTable.length;
        }, hashAddNode(node) {
          var hash = FS.hashName(node.parent.id, node.name);
          node.name_next = FS.nameTable[hash];
          FS.nameTable[hash] = node;
        }, hashRemoveNode(node) {
          var hash = FS.hashName(node.parent.id, node.name);
          if (FS.nameTable[hash] === node) {
            FS.nameTable[hash] = node.name_next;
          } else {
            var current = FS.nameTable[hash];
            while (current) {
              if (current.name_next === node) {
                current.name_next = node.name_next;
                break;
              }
              current = current.name_next;
            }
          }
        }, lookupNode(parent, name) {
          var errCode = FS.mayLookup(parent);
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
          var hash = FS.hashName(parent.id, name);
          for (var node = FS.nameTable[hash]; node; node = node.name_next) {
            var nodeName = node.name;
            if (node.parent.id === parent.id && nodeName === name) {
              return node;
            }
          }
          return FS.lookup(parent, name);
        }, createNode(parent, name, mode, rdev) {
          var node = new FS.FSNode(parent, name, mode, rdev);
          FS.hashAddNode(node);
          return node;
        }, destroyNode(node) {
          FS.hashRemoveNode(node);
        }, isRoot(node) {
          return node === node.parent;
        }, isMountpoint(node) {
          return !!node.mounted;
        }, isFile(mode) {
          return (mode & 61440) === 32768;
        }, isDir(mode) {
          return (mode & 61440) === 16384;
        }, isLink(mode) {
          return (mode & 61440) === 40960;
        }, isChrdev(mode) {
          return (mode & 61440) === 8192;
        }, isBlkdev(mode) {
          return (mode & 61440) === 24576;
        }, isFIFO(mode) {
          return (mode & 61440) === 4096;
        }, isSocket(mode) {
          return (mode & 49152) === 49152;
        }, flagsToPermissionString(flag) {
          var perms = ["r", "w", "rw"][flag & 3];
          if (flag & 512) {
            perms += "w";
          }
          return perms;
        }, nodePermissions(node, perms) {
          if (FS.ignorePermissions) {
            return 0;
          }
          if (perms.includes("r") && !(node.mode & 292)) {
            return 2;
          }
          if (perms.includes("w") && !(node.mode & 146)) {
            return 2;
          }
          if (perms.includes("x") && !(node.mode & 73)) {
            return 2;
          }
          return 0;
        }, mayLookup(dir) {
          if (!FS.isDir(dir.mode)) return 54;
          var errCode = FS.nodePermissions(dir, "x");
          if (errCode) return errCode;
          if (!dir.node_ops.lookup) return 2;
          return 0;
        }, mayCreate(dir, name) {
          if (!FS.isDir(dir.mode)) {
            return 54;
          }
          try {
            var node = FS.lookupNode(dir, name);
            return 20;
          } catch (e) {
          }
          return FS.nodePermissions(dir, "wx");
        }, mayDelete(dir, name, isdir) {
          var node;
          try {
            node = FS.lookupNode(dir, name);
          } catch (e) {
            return e.errno;
          }
          var errCode = FS.nodePermissions(dir, "wx");
          if (errCode) {
            return errCode;
          }
          if (isdir) {
            if (!FS.isDir(node.mode)) {
              return 54;
            }
            if (FS.isRoot(node) || FS.getPath(node) === FS.cwd()) {
              return 10;
            }
          } else if (FS.isDir(node.mode)) {
            return 31;
          }
          return 0;
        }, mayOpen(node, flags) {
          if (!node) {
            return 44;
          }
          if (FS.isLink(node.mode)) {
            return 32;
          }
          var mode = FS.flagsToPermissionString(flags);
          if (FS.isDir(node.mode)) {
            if (mode !== "r" || flags & (512 | 64)) {
              return 31;
            }
          }
          return FS.nodePermissions(node, mode);
        }, checkOpExists(op, err2) {
          if (!op) {
            throw new FS.ErrnoError(err2);
          }
          return op;
        }, MAX_OPEN_FDS: 4096, nextfd() {
          for (var fd = 0; fd <= FS.MAX_OPEN_FDS; fd++) {
            if (!FS.streams[fd]) {
              return fd;
            }
          }
          throw new FS.ErrnoError(33);
        }, getStreamChecked(fd) {
          var stream = FS.getStream(fd);
          if (!stream) {
            throw new FS.ErrnoError(8);
          }
          return stream;
        }, getStream: (fd) => FS.streams[fd], createStream(stream, fd = -1) {
          stream = Object.assign(new FS.FSStream(), stream);
          if (fd == -1) {
            fd = FS.nextfd();
          }
          stream.fd = fd;
          FS.streams[fd] = stream;
          return stream;
        }, closeStream(fd) {
          FS.streams[fd] = null;
        }, dupStream(origStream, fd = -1) {
          var stream = FS.createStream(origStream, fd);
          stream.stream_ops?.dup?.(stream);
          return stream;
        }, doSetAttr(stream, node, attr) {
          var setattr = stream?.stream_ops.setattr;
          var arg = setattr ? stream : node;
          setattr ??= node.node_ops.setattr;
          FS.checkOpExists(setattr, 63);
          try {
            setattr(arg, attr);
          } catch (e) {
            if (e instanceof RangeError) {
              throw new FS.ErrnoError(22);
            }
            throw e;
          }
        }, chrdev_stream_ops: { open(stream) {
          var device = FS.getDevice(stream.node.rdev);
          stream.stream_ops = device.stream_ops;
          stream.stream_ops.open?.(stream);
        }, llseek() {
          throw new FS.ErrnoError(70);
        } }, major: (dev) => dev >> 8, minor: (dev) => dev & 255, makedev: (ma, mi) => ma << 8 | mi, registerDevice(dev, ops) {
          FS.devices[dev] = { stream_ops: ops };
        }, getDevice: (dev) => FS.devices[dev], getMounts(mount) {
          var mounts = [];
          var check = [mount];
          while (check.length) {
            var m = check.pop();
            mounts.push(m);
            check.push(...m.mounts);
          }
          return mounts;
        }, syncfs(populate, callback) {
          if (typeof populate == "function") {
            callback = populate;
            populate = false;
          }
          FS.syncFSRequests++;
          if (FS.syncFSRequests > 1) {
            err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
          }
          var mounts = FS.getMounts(FS.root.mount);
          var completed = 0;
          function doCallback(errCode) {
            FS.syncFSRequests--;
            return callback(errCode);
          }
          function done(errCode) {
            if (errCode) {
              if (!done.errored) {
                done.errored = true;
                return doCallback(errCode);
              }
              return;
            }
            if (++completed >= mounts.length) {
              doCallback(null);
            }
          }
          for (var mount of mounts) {
            if (mount.type.syncfs) {
              mount.type.syncfs(mount, populate, done);
            } else {
              done(null);
            }
          }
        }, mount(type, opts, mountpoint) {
          var root = mountpoint === "/";
          var pseudo = !mountpoint;
          var node;
          if (root && FS.root) {
            throw new FS.ErrnoError(10);
          } else if (!root && !pseudo) {
            var lookup = FS.lookupPath(mountpoint, { follow_mount: false });
            mountpoint = lookup.path;
            node = lookup.node;
            if (FS.isMountpoint(node)) {
              throw new FS.ErrnoError(10);
            }
            if (!FS.isDir(node.mode)) {
              throw new FS.ErrnoError(54);
            }
          }
          var mount = { type, opts, mountpoint, mounts: [] };
          var mountRoot = type.mount(mount);
          mountRoot.mount = mount;
          mount.root = mountRoot;
          if (root) {
            FS.root = mountRoot;
          } else if (node) {
            node.mounted = mount;
            if (node.mount) {
              node.mount.mounts.push(mount);
            }
          }
          return mountRoot;
        }, unmount(mountpoint) {
          var lookup = FS.lookupPath(mountpoint, { follow_mount: false });
          if (!FS.isMountpoint(lookup.node)) {
            throw new FS.ErrnoError(28);
          }
          var node = lookup.node;
          var mount = node.mounted;
          var mounts = FS.getMounts(mount);
          for (var [hash, current] of Object.entries(FS.nameTable)) {
            while (current) {
              var next = current.name_next;
              if (mounts.includes(current.mount)) {
                FS.destroyNode(current);
              }
              current = next;
            }
          }
          node.mounted = null;
          var idx = node.mount.mounts.indexOf(mount);
          node.mount.mounts.splice(idx, 1);
        }, lookup(parent, name) {
          return parent.node_ops.lookup(parent, name);
        }, mknod(path4, mode, dev) {
          var lookup = FS.lookupPath(path4, { parent: true });
          var parent = lookup.node;
          var name = PATH.basename(path4);
          if (!name) {
            throw new FS.ErrnoError(28);
          }
          if (name === "." || name === "..") {
            throw new FS.ErrnoError(20);
          }
          var errCode = FS.mayCreate(parent, name);
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
          if (!parent.node_ops.mknod) {
            throw new FS.ErrnoError(63);
          }
          return parent.node_ops.mknod(parent, name, mode, dev);
        }, statfs(path4) {
          return FS.statfsNode(FS.lookupPath(path4, { follow: true }).node);
        }, statfsStream(stream) {
          return FS.statfsNode(stream.node);
        }, statfsNode(node) {
          var rtn = { bsize: 4096, frsize: 4096, blocks: 1e6, bfree: 5e5, bavail: 5e5, files: FS.nextInode, ffree: FS.nextInode - 1, fsid: 42, flags: 2, namelen: 255 };
          if (node.node_ops.statfs) {
            Object.assign(rtn, node.node_ops.statfs(node.mount.opts.root));
          }
          return rtn;
        }, create(path4, mode = 438) {
          mode &= 4095;
          mode |= 32768;
          return FS.mknod(path4, mode, 0);
        }, mkdir(path4, mode = 511) {
          mode &= 511 | 512;
          mode |= 16384;
          return FS.mknod(path4, mode, 0);
        }, mkdirTree(path4, mode) {
          var dirs = path4.split("/");
          var d = "";
          for (var dir of dirs) {
            if (!dir) continue;
            if (d || PATH.isAbs(path4)) d += "/";
            d += dir;
            try {
              FS.mkdir(d, mode);
            } catch (e) {
              if (e.errno != 20) throw e;
            }
          }
        }, mkdev(path4, mode, dev) {
          if (typeof dev == "undefined") {
            dev = mode;
            mode = 438;
          }
          mode |= 8192;
          return FS.mknod(path4, mode, dev);
        }, symlink(oldpath, newpath) {
          if (!PATH_FS.resolve(oldpath)) {
            throw new FS.ErrnoError(44);
          }
          var lookup = FS.lookupPath(newpath, { parent: true });
          var parent = lookup.node;
          if (!parent) {
            throw new FS.ErrnoError(44);
          }
          var newname = PATH.basename(newpath);
          var errCode = FS.mayCreate(parent, newname);
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
          if (!parent.node_ops.symlink) {
            throw new FS.ErrnoError(63);
          }
          return parent.node_ops.symlink(parent, newname, oldpath);
        }, link(oldpath, newpath, flags) {
          var lookup = FS.lookupPath(newpath, { parent: true });
          var parent = lookup.node;
          if (!parent) {
            throw new FS.ErrnoError(44);
          }
          var newname = PATH.basename(newpath);
          var errCode = FS.mayCreate(parent, newname);
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
          if (!parent.node_ops.link) {
            throw new FS.ErrnoError(34);
          }
          return parent.node_ops.link(parent, newname, oldpath, flags);
        }, rename(old_path, new_path) {
          var old_dirname = PATH.dirname(old_path);
          var new_dirname = PATH.dirname(new_path);
          var old_name = PATH.basename(old_path);
          var new_name = PATH.basename(new_path);
          var lookup, old_dir, new_dir;
          lookup = FS.lookupPath(old_path, { parent: true });
          old_dir = lookup.node;
          lookup = FS.lookupPath(new_path, { parent: true });
          new_dir = lookup.node;
          if (!old_dir || !new_dir) throw new FS.ErrnoError(44);
          if (old_dir.mount !== new_dir.mount) {
            throw new FS.ErrnoError(75);
          }
          var old_node = FS.lookupNode(old_dir, old_name);
          var relative = PATH_FS.relative(old_path, new_dirname);
          if (relative.charAt(0) !== ".") {
            throw new FS.ErrnoError(28);
          }
          relative = PATH_FS.relative(new_path, old_dirname);
          if (relative.charAt(0) !== ".") {
            throw new FS.ErrnoError(55);
          }
          var new_node;
          try {
            new_node = FS.lookupNode(new_dir, new_name);
          } catch (e) {
          }
          if (old_node === new_node) {
            return;
          }
          var isdir = FS.isDir(old_node.mode);
          var errCode = FS.mayDelete(old_dir, old_name, isdir);
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
          errCode = new_node ? FS.mayDelete(new_dir, new_name, isdir) : FS.mayCreate(new_dir, new_name);
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
          if (!old_dir.node_ops.rename) {
            throw new FS.ErrnoError(63);
          }
          if (FS.isMountpoint(old_node) || new_node && FS.isMountpoint(new_node)) {
            throw new FS.ErrnoError(10);
          }
          if (new_dir !== old_dir) {
            errCode = FS.nodePermissions(old_dir, "w");
            if (errCode) {
              throw new FS.ErrnoError(errCode);
            }
          }
          FS.hashRemoveNode(old_node);
          try {
            old_dir.node_ops.rename(old_node, new_dir, new_name);
            old_node.parent = new_dir;
          } catch (e) {
            throw e;
          } finally {
            FS.hashAddNode(old_node);
          }
        }, rmdir(path4) {
          var lookup = FS.lookupPath(path4, { parent: true });
          var parent = lookup.node;
          var name = PATH.basename(path4);
          var node = FS.lookupNode(parent, name);
          var errCode = FS.mayDelete(parent, name, true);
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
          if (!parent.node_ops.rmdir) {
            throw new FS.ErrnoError(63);
          }
          if (FS.isMountpoint(node)) {
            throw new FS.ErrnoError(10);
          }
          parent.node_ops.rmdir(parent, name);
          FS.destroyNode(node);
        }, readdir(path4) {
          var lookup = FS.lookupPath(path4, { follow: true });
          var node = lookup.node;
          var readdir = FS.checkOpExists(node.node_ops.readdir, 54);
          return readdir(node);
        }, unlink(path4) {
          var lookup = FS.lookupPath(path4, { parent: true });
          var parent = lookup.node;
          if (!parent) {
            throw new FS.ErrnoError(44);
          }
          var name = PATH.basename(path4);
          var node = FS.lookupNode(parent, name);
          var errCode = FS.mayDelete(parent, name, false);
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
          if (!parent.node_ops.unlink) {
            throw new FS.ErrnoError(63);
          }
          if (FS.isMountpoint(node)) {
            throw new FS.ErrnoError(10);
          }
          parent.node_ops.unlink(parent, name);
          FS.destroyNode(node);
        }, readlink(path4) {
          var lookup = FS.lookupPath(path4);
          var link = lookup.node;
          if (!link) {
            throw new FS.ErrnoError(44);
          }
          if (!link.node_ops.readlink) {
            throw new FS.ErrnoError(28);
          }
          return link.node_ops.readlink(link);
        }, stat(path4, dontFollow) {
          var lookup = FS.lookupPath(path4, { follow: !dontFollow });
          var node = lookup.node;
          var getattr = FS.checkOpExists(node.node_ops.getattr, 63);
          return getattr(node);
        }, fstat(fd) {
          var stream = FS.getStreamChecked(fd);
          var node = stream.node;
          var getattr = stream.stream_ops.getattr;
          var arg = getattr ? stream : node;
          getattr ??= node.node_ops.getattr;
          FS.checkOpExists(getattr, 63);
          return getattr(arg);
        }, lstat(path4) {
          return FS.stat(path4, true);
        }, doChmod(stream, node, mode, dontFollow) {
          FS.doSetAttr(stream, node, { mode: mode & 4095 | node.mode & ~4095, ctime: Date.now(), dontFollow });
        }, chmod(path4, mode, dontFollow) {
          var node;
          if (typeof path4 == "string") {
            var lookup = FS.lookupPath(path4, { follow: !dontFollow });
            node = lookup.node;
          } else {
            node = path4;
          }
          FS.doChmod(null, node, mode, dontFollow);
        }, lchmod(path4, mode) {
          FS.chmod(path4, mode, true);
        }, fchmod(fd, mode) {
          var stream = FS.getStreamChecked(fd);
          FS.doChmod(stream, stream.node, mode, false);
        }, doChown(stream, node, dontFollow) {
          FS.doSetAttr(stream, node, { timestamp: Date.now(), dontFollow });
        }, chown(path4, uid, gid, dontFollow) {
          var node;
          if (typeof path4 == "string") {
            var lookup = FS.lookupPath(path4, { follow: !dontFollow });
            node = lookup.node;
          } else {
            node = path4;
          }
          FS.doChown(null, node, dontFollow);
        }, lchown(path4, uid, gid) {
          FS.chown(path4, uid, gid, true);
        }, fchown(fd, uid, gid) {
          var stream = FS.getStreamChecked(fd);
          FS.doChown(stream, stream.node, false);
        }, doTruncate(stream, node, len) {
          if (FS.isDir(node.mode)) {
            throw new FS.ErrnoError(31);
          }
          if (!FS.isFile(node.mode)) {
            throw new FS.ErrnoError(28);
          }
          var errCode = FS.nodePermissions(node, "w");
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
          FS.doSetAttr(stream, node, { size: len, timestamp: Date.now() });
        }, truncate(path4, len) {
          if (len < 0) {
            throw new FS.ErrnoError(28);
          }
          var node;
          if (typeof path4 == "string") {
            var lookup = FS.lookupPath(path4, { follow: true });
            node = lookup.node;
          } else {
            node = path4;
          }
          FS.doTruncate(null, node, len);
        }, ftruncate(fd, len) {
          var stream = FS.getStreamChecked(fd);
          if (len < 0 || (stream.flags & 2097155) === 0) {
            throw new FS.ErrnoError(28);
          }
          FS.doTruncate(stream, stream.node, len);
        }, utime(path4, atime, mtime, dontFollow) {
          var lookup = FS.lookupPath(path4, { follow: !dontFollow });
          FS.doSetAttr(null, lookup.node, { atime, mtime, dontFollow });
        }, open(path4, flags, mode = 438) {
          if (path4 === "") {
            throw new FS.ErrnoError(44);
          }
          flags = FS_modeStringToFlags(flags);
          if (flags & 64) {
            mode = mode & 4095 | 32768;
          } else {
            mode = 0;
          }
          var node;
          var isDirPath;
          if (typeof path4 == "object") {
            node = path4;
          } else {
            isDirPath = path4.endsWith("/");
            var lookup = FS.lookupPath(path4, { follow: !(flags & 131072), noent_okay: true });
            node = lookup.node;
            path4 = lookup.path;
          }
          var created = false;
          if (flags & 64) {
            if (node) {
              if (flags & 128) {
                throw new FS.ErrnoError(20);
              }
            } else if (isDirPath) {
              throw new FS.ErrnoError(31);
            } else {
              node = FS.mknod(path4, mode | 511, 0);
              created = true;
            }
          }
          if (!node) {
            throw new FS.ErrnoError(44);
          }
          if (FS.isChrdev(node.mode)) {
            flags &= ~512;
          }
          if (flags & 65536 && !FS.isDir(node.mode)) {
            throw new FS.ErrnoError(54);
          }
          if (!created) {
            var errCode = FS.mayOpen(node, flags);
            if (errCode) {
              throw new FS.ErrnoError(errCode);
            }
          }
          if (flags & 512 && !created) {
            FS.truncate(node, 0);
          }
          flags &= ~(128 | 512 | 131072);
          var stream = FS.createStream({ node, path: FS.getPath(node), flags, seekable: true, position: 0, stream_ops: node.stream_ops, ungotten: [], error: false });
          if (stream.stream_ops.open) {
            stream.stream_ops.open(stream);
          }
          if (created) {
            FS.chmod(node, mode & 511);
          }
          return stream;
        }, close(stream) {
          if (FS.isClosed(stream)) {
            throw new FS.ErrnoError(8);
          }
          if (stream.getdents) stream.getdents = null;
          stream.node?.notifyListeners(32);
          try {
            if (stream.stream_ops.close) {
              stream.stream_ops.close(stream);
            }
          } catch (e) {
            throw e;
          } finally {
            FS.closeStream(stream.fd);
          }
          stream.fd = null;
        }, isClosed(stream) {
          return stream.fd === null;
        }, llseek(stream, offset, whence) {
          if (FS.isClosed(stream)) {
            throw new FS.ErrnoError(8);
          }
          if (!stream.seekable || !stream.stream_ops.llseek) {
            throw new FS.ErrnoError(70);
          }
          if (whence != 0 && whence != 1 && whence != 2) {
            throw new FS.ErrnoError(28);
          }
          stream.position = stream.stream_ops.llseek(stream, offset, whence);
          stream.ungotten = [];
          return stream.position;
        }, read(stream, buffer, offset, length, position) {
          if (length < 0 || position < 0) {
            throw new FS.ErrnoError(28);
          }
          if (FS.isClosed(stream)) {
            throw new FS.ErrnoError(8);
          }
          if ((stream.flags & 2097155) === 1) {
            throw new FS.ErrnoError(8);
          }
          if (FS.isDir(stream.node.mode)) {
            throw new FS.ErrnoError(31);
          }
          if (!stream.stream_ops.read) {
            throw new FS.ErrnoError(28);
          }
          var seeking = typeof position != "undefined";
          if (!seeking) {
            position = stream.position;
          } else if (!stream.seekable) {
            throw new FS.ErrnoError(70);
          }
          var bytesRead = stream.stream_ops.read(stream, buffer, offset, length, position);
          if (!seeking) stream.position += bytesRead;
          return bytesRead;
        }, write(stream, buffer, offset, length, position, canOwn) {
          if (length < 0 || position < 0) {
            throw new FS.ErrnoError(28);
          }
          if (FS.isClosed(stream)) {
            throw new FS.ErrnoError(8);
          }
          if ((stream.flags & 2097155) === 0) {
            throw new FS.ErrnoError(8);
          }
          if (FS.isDir(stream.node.mode)) {
            throw new FS.ErrnoError(31);
          }
          if (!stream.stream_ops.write) {
            throw new FS.ErrnoError(28);
          }
          if (stream.seekable && stream.flags & 1024) {
            FS.llseek(stream, 0, 2);
          }
          var seeking = typeof position != "undefined";
          if (!seeking) {
            position = stream.position;
          } else if (!stream.seekable) {
            throw new FS.ErrnoError(70);
          }
          var bytesWritten = stream.stream_ops.write(stream, buffer, offset, length, position, canOwn);
          if (!seeking) stream.position += bytesWritten;
          return bytesWritten;
        }, mmap(stream, length, position, prot, flags) {
          if ((prot & 2) !== 0 && (flags & 2) === 0 && (stream.flags & 2097155) !== 2) {
            throw new FS.ErrnoError(2);
          }
          if ((stream.flags & 2097155) === 1) {
            throw new FS.ErrnoError(2);
          }
          if (!stream.stream_ops.mmap) {
            throw new FS.ErrnoError(43);
          }
          if (!length) {
            throw new FS.ErrnoError(28);
          }
          return stream.stream_ops.mmap(stream, length, position, prot, flags);
        }, msync(stream, buffer, offset, length, mmapFlags) {
          if (!stream.stream_ops.msync) {
            return 0;
          }
          return stream.stream_ops.msync(stream, buffer, offset, length, mmapFlags);
        }, ioctl(stream, cmd, arg) {
          if (!stream.stream_ops.ioctl) {
            throw new FS.ErrnoError(59);
          }
          return stream.stream_ops.ioctl(stream, cmd, arg);
        }, readFile(path4, opts = {}) {
          opts.flags = opts.flags ?? 0;
          opts.encoding = opts.encoding ?? "binary";
          if (opts.encoding !== "utf8" && opts.encoding !== "binary") {
            abort(`Invalid encoding type "${opts.encoding}"`);
          }
          var stream = FS.open(path4, opts.flags);
          var stat = FS.stat(path4);
          var length = stat.size;
          var buf = new Uint8Array(length);
          FS.read(stream, buf, 0, length, 0);
          if (opts.encoding === "utf8") {
            buf = UTF8ArrayToString(buf);
          }
          FS.close(stream);
          return buf;
        }, writeFile(path4, data, opts = {}) {
          opts.flags = opts.flags ?? 577;
          var stream = FS.open(path4, opts.flags, opts.mode);
          data = FS_fileDataToTypedArray(data);
          FS.write(stream, data, 0, data.byteLength, void 0, opts.canOwn);
          FS.close(stream);
        }, cwd: () => FS.currentPath, chdir(path4) {
          var lookup = FS.lookupPath(path4, { follow: true });
          if (lookup.node === null) {
            throw new FS.ErrnoError(44);
          }
          if (!FS.isDir(lookup.node.mode)) {
            throw new FS.ErrnoError(54);
          }
          var errCode = FS.nodePermissions(lookup.node, "x");
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
          FS.currentPath = lookup.path;
        }, createDefaultDirectories() {
          FS.mkdir("/tmp");
          FS.mkdir("/home");
          FS.mkdir("/home/web_user");
        }, createDefaultDevices() {
          FS.mkdir("/dev");
          FS.registerDevice(FS.makedev(1, 3), { read: () => 0, write: (stream, buffer, offset, length, pos) => length, llseek: () => 0 });
          FS.mkdev("/dev/null", FS.makedev(1, 3));
          TTY.register(FS.makedev(5, 0), TTY.default_tty_ops);
          TTY.register(FS.makedev(6, 0), TTY.default_tty1_ops);
          FS.mkdev("/dev/tty", FS.makedev(5, 0));
          FS.mkdev("/dev/tty1", FS.makedev(6, 0));
          var randomBuffer = new Uint8Array(1024), randomLeft = 0;
          var randomByte = () => {
            if (randomLeft === 0) {
              randomFill(randomBuffer);
              randomLeft = randomBuffer.byteLength;
            }
            return randomBuffer[--randomLeft];
          };
          FS.createDevice("/dev", "random", randomByte);
          FS.createDevice("/dev", "urandom", randomByte);
          FS.mkdir("/dev/shm");
          FS.mkdir("/dev/shm/tmp");
        }, createSpecialDirectories() {
          FS.mkdir("/proc");
          var proc_self = FS.mkdir("/proc/self");
          FS.mkdir("/proc/self/fd");
          FS.mount({ mount() {
            var node = FS.createNode(proc_self, "fd", 16895, 73);
            node.stream_ops = { llseek: MEMFS.stream_ops.llseek };
            node.node_ops = { lookup(parent, name) {
              var fd = +name;
              var stream = FS.getStreamChecked(fd);
              var ret = { parent: null, mount: { mountpoint: "fake" }, node_ops: { readlink: () => stream.path }, id: fd + 1 };
              ret.parent = ret;
              return ret;
            }, readdir() {
              return Array.from(FS.streams.entries()).filter(([k, v]) => v).map(([k, v]) => k.toString());
            } };
            return node;
          } }, {}, "/proc/self/fd");
        }, createStandardStreams(input, output, error) {
          if (input) {
            FS.createDevice("/dev", "stdin", input);
          } else {
            FS.symlink("/dev/tty", "/dev/stdin");
          }
          if (output) {
            FS.createDevice("/dev", "stdout", null, output);
          } else {
            FS.symlink("/dev/tty", "/dev/stdout");
          }
          if (error) {
            FS.createDevice("/dev", "stderr", null, error);
          } else {
            FS.symlink("/dev/tty1", "/dev/stderr");
          }
          var stdin = FS.open("/dev/stdin", 0);
          var stdout = FS.open("/dev/stdout", 1);
          var stderr = FS.open("/dev/stderr", 1);
        }, staticInit() {
          FS.nameTable = new Array(4096);
          FS.mount(MEMFS, {}, "/");
          FS.createDefaultDirectories();
          FS.createDefaultDevices();
          FS.createSpecialDirectories();
          FS.filesystems = { MEMFS };
        }, init(input, output, error) {
          FS.initialized = true;
          input ??= Module["stdin"];
          output ??= Module["stdout"];
          error ??= Module["stderr"];
          FS.createStandardStreams(input, output, error);
        }, quit() {
          FS.initialized = false;
          for (var stream of FS.streams) {
            if (stream) {
              FS.close(stream);
            }
          }
        }, findObject(path4, dontResolveLastLink) {
          var ret = FS.analyzePath(path4, dontResolveLastLink);
          if (!ret.exists) {
            return null;
          }
          return ret.object;
        }, analyzePath(path4, dontResolveLastLink) {
          try {
            var lookup = FS.lookupPath(path4, { follow: !dontResolveLastLink });
            path4 = lookup.path;
          } catch (e) {
          }
          var ret = { isRoot: false, exists: false, error: 0, name: null, path: null, object: null, parentExists: false, parentPath: null, parentObject: null };
          try {
            var lookup = FS.lookupPath(path4, { parent: true });
            ret.parentExists = true;
            ret.parentPath = lookup.path;
            ret.parentObject = lookup.node;
            ret.name = PATH.basename(path4);
            lookup = FS.lookupPath(path4, { follow: !dontResolveLastLink });
            ret.exists = true;
            ret.path = lookup.path;
            ret.object = lookup.node;
            ret.name = lookup.node.name;
            ret.isRoot = lookup.path === "/";
          } catch (e) {
            ret.error = e.errno;
          }
          return ret;
        }, createPath(parent, path4, canRead, canWrite) {
          parent = typeof parent == "string" ? parent : FS.getPath(parent);
          var parts = path4.split("/").reverse();
          while (parts.length) {
            var part = parts.pop();
            if (!part) continue;
            var current = PATH.join2(parent, part);
            try {
              FS.mkdir(current);
            } catch (e) {
              if (e.errno != 20) throw e;
            }
            parent = current;
          }
          return current;
        }, createFile(parent, name, properties, canRead, canWrite) {
          var path4 = PATH.join2(typeof parent == "string" ? parent : FS.getPath(parent), name);
          var mode = FS_getMode(canRead, canWrite);
          return FS.create(path4, mode);
        }, createDataFile(parent, name, data, canRead, canWrite, canOwn) {
          var path4 = name;
          if (parent) {
            parent = typeof parent == "string" ? parent : FS.getPath(parent);
            path4 = name ? PATH.join2(parent, name) : parent;
          }
          var mode = FS_getMode(canRead, canWrite);
          var node = FS.create(path4, mode);
          if (data) {
            data = FS_fileDataToTypedArray(data);
            FS.chmod(node, mode | 146);
            var stream = FS.open(node, 577);
            FS.write(stream, data, 0, data.length, 0, canOwn);
            FS.close(stream);
            FS.chmod(node, mode);
          }
        }, createDevice(parent, name, input, output) {
          var path4 = PATH.join2(typeof parent == "string" ? parent : FS.getPath(parent), name);
          var mode = FS_getMode(!!input, !!output);
          FS.createDevice.major ??= 64;
          var dev = FS.makedev(FS.createDevice.major++, 0);
          FS.registerDevice(dev, { open(stream) {
            stream.seekable = false;
          }, close(stream) {
            if (output?.buffer?.length) {
              output(10);
            }
          }, read(stream, buffer, offset, length, pos) {
            var bytesRead = 0;
            for (var i = 0; i < length; i++) {
              var result;
              try {
                result = input();
              } catch (e) {
                throw new FS.ErrnoError(29);
              }
              if (result === void 0 && bytesRead === 0) {
                throw new FS.ErrnoError(6);
              }
              if (result === null || result === void 0) break;
              bytesRead++;
              buffer[offset + i] = result;
            }
            if (bytesRead) {
              stream.node.atime = Date.now();
            }
            return bytesRead;
          }, write(stream, buffer, offset, length, pos) {
            for (var i = 0; i < length; i++) {
              try {
                output(buffer[offset + i]);
              } catch (e) {
                throw new FS.ErrnoError(29);
              }
            }
            if (length) {
              stream.node.mtime = stream.node.ctime = Date.now();
            }
            return i;
          } });
          return FS.mkdev(path4, mode, dev);
        }, forceLoadFile(obj) {
          if (obj.isDevice || obj.isFolder || obj.link || obj.contents) return true;
          if (globalThis.XMLHttpRequest) {
            abort("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
          } else {
            try {
              obj.contents = readBinary(obj.url);
            } catch (e) {
              throw new FS.ErrnoError(29);
            }
          }
        }, createLazyFile(parent, name, url, canRead, canWrite) {
          class LazyUint8Array {
            lengthKnown = false;
            chunks = [];
            get(idx) {
              if (idx > this.length - 1 || idx < 0) {
                return void 0;
              }
              var chunkOffset = idx % this.chunkSize;
              var chunkNum = idx / this.chunkSize | 0;
              return this.getter(chunkNum)[chunkOffset];
            }
            setDataGetter(getter) {
              this.getter = getter;
            }
            cacheLength() {
              var xhr = new XMLHttpRequest();
              xhr.open("HEAD", url, false);
              xhr.send(null);
              if (!(xhr.status >= 200 && xhr.status < 300 || xhr.status === 304)) abort("Couldn't load " + url + ". Status: " + xhr.status);
              var datalength = Number(xhr.getResponseHeader("Content-length"));
              var header;
              var hasByteServing = (header = xhr.getResponseHeader("Accept-Ranges")) && header === "bytes";
              var usesGzip = (header = xhr.getResponseHeader("Content-Encoding")) && header === "gzip";
              var chunkSize = 1024 * 1024;
              if (!hasByteServing) chunkSize = datalength;
              var doXHR = (from, to) => {
                if (from > to) abort(`invalid range (${from}, ${to}) or no bytes requested!`);
                if (to > datalength - 1) abort(`only ${datalength} bytes available! programmer error!`);
                var xhr2 = new XMLHttpRequest();
                xhr2.open("GET", url, false);
                if (datalength !== chunkSize) xhr2.setRequestHeader("Range", "bytes=" + from + "-" + to);
                xhr2.responseType = "arraybuffer";
                if (xhr2.overrideMimeType) {
                  xhr2.overrideMimeType("text/plain; charset=x-user-defined");
                }
                xhr2.send(null);
                if (!(xhr2.status >= 200 && xhr2.status < 300 || xhr2.status === 304)) abort("Couldn't load " + url + ". Status: " + xhr2.status);
                if (xhr2.response !== void 0) {
                  return new Uint8Array(xhr2.response || []);
                }
                return intArrayFromString(xhr2.responseText ?? "", true);
              };
              var lazyArray2 = this;
              lazyArray2.setDataGetter((chunkNum) => {
                var start = chunkNum * chunkSize;
                var end = (chunkNum + 1) * chunkSize - 1;
                end = Math.min(end, datalength - 1);
                if (typeof lazyArray2.chunks[chunkNum] == "undefined") {
                  lazyArray2.chunks[chunkNum] = doXHR(start, end);
                }
                if (typeof lazyArray2.chunks[chunkNum] == "undefined") abort("doXHR failed!");
                return lazyArray2.chunks[chunkNum];
              });
              if (usesGzip || !datalength) {
                chunkSize = datalength = 1;
                datalength = this.getter(0).length;
                chunkSize = datalength;
                out("LazyFiles on gzip forces download of the whole file when length is accessed");
              }
              this._length = datalength;
              this._chunkSize = chunkSize;
              this.lengthKnown = true;
            }
            get length() {
              if (!this.lengthKnown) {
                this.cacheLength();
              }
              return this._length;
            }
            get chunkSize() {
              if (!this.lengthKnown) {
                this.cacheLength();
              }
              return this._chunkSize;
            }
          }
          if (globalThis.XMLHttpRequest) {
            if (!ENVIRONMENT_IS_WORKER) abort("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
            var lazyArray = new LazyUint8Array();
            var properties = { isDevice: false, contents: lazyArray };
          } else {
            var properties = { isDevice: false, url };
          }
          var node = FS.createFile(parent, name, properties, canRead, canWrite);
          if (properties.contents) {
            node.contents = properties.contents;
          } else if (properties.url) {
            node.contents = null;
            node.url = properties.url;
          }
          Object.defineProperties(node, { usedBytes: { get: function() {
            return this.contents.length;
          } } });
          var stream_ops = {};
          for (const [key, fn] of Object.entries(node.stream_ops)) {
            stream_ops[key] = (...args) => {
              FS.forceLoadFile(node);
              return fn(...args);
            };
          }
          function writeChunks(stream, buffer, offset, length, position) {
            var contents = stream.node.contents;
            if (position >= contents.length) return 0;
            var size = Math.min(contents.length - position, length);
            if (contents.slice) {
              for (var i = 0; i < size; i++) {
                buffer[offset + i] = contents[position + i];
              }
            } else {
              for (var i = 0; i < size; i++) {
                buffer[offset + i] = contents.get(position + i);
              }
            }
            return size;
          }
          stream_ops.read = (stream, buffer, offset, length, position) => {
            FS.forceLoadFile(node);
            return writeChunks(stream, buffer, offset, length, position);
          };
          stream_ops.mmap = (stream, length, position, prot, flags) => {
            FS.forceLoadFile(node);
            var ptr = mmapAlloc(length);
            if (!ptr) {
              throw new FS.ErrnoError(48);
            }
            writeChunks(stream, HEAP8, ptr, length, position);
            return { ptr, allocated: true };
          };
          node.stream_ops = stream_ops;
          return node;
        } };
        var SYSCALLS = { currentUmask: 18, calculateAt(dirfd, path4, allowEmpty) {
          if (PATH.isAbs(path4)) {
            return path4;
          }
          var dir;
          if (dirfd === -100) {
            dir = FS.cwd();
          } else {
            var dirstream = SYSCALLS.getStreamFromFD(dirfd);
            dir = dirstream.path;
          }
          if (path4.length == 0) {
            if (!allowEmpty) {
              throw new FS.ErrnoError(44);
            }
            return dir;
          }
          return dir + "/" + path4;
        }, writeStat(buf, stat) {
          HEAPU32[buf >> 2] = stat.dev;
          HEAPU32[buf + 4 >> 2] = stat.mode;
          HEAPU32[buf + 8 >> 2] = stat.nlink;
          HEAPU32[buf + 12 >> 2] = stat.uid;
          HEAPU32[buf + 16 >> 2] = stat.gid;
          HEAPU32[buf + 20 >> 2] = stat.rdev;
          HEAP64[buf + 24 >> 3] = BigInt(stat.size);
          HEAP32[buf + 32 >> 2] = 4096;
          HEAP32[buf + 36 >> 2] = stat.blocks;
          var atime = stat.atime.getTime();
          var mtime = stat.mtime.getTime();
          var ctime = stat.ctime.getTime();
          HEAP64[buf + 40 >> 3] = BigInt(Math.floor(atime / 1e3));
          HEAPU32[buf + 48 >> 2] = atime % 1e3 * 1e3 * 1e3;
          HEAP64[buf + 56 >> 3] = BigInt(Math.floor(mtime / 1e3));
          HEAPU32[buf + 64 >> 2] = mtime % 1e3 * 1e3 * 1e3;
          HEAP64[buf + 72 >> 3] = BigInt(Math.floor(ctime / 1e3));
          HEAPU32[buf + 80 >> 2] = ctime % 1e3 * 1e3 * 1e3;
          HEAP64[buf + 88 >> 3] = BigInt(stat.ino);
          return 0;
        }, writeStatFs(buf, stats) {
          HEAPU32[buf + 4 >> 2] = stats.bsize;
          HEAPU32[buf + 60 >> 2] = stats.bsize;
          HEAP64[buf + 8 >> 3] = BigInt(stats.blocks);
          HEAP64[buf + 16 >> 3] = BigInt(stats.bfree);
          HEAP64[buf + 24 >> 3] = BigInt(stats.bavail);
          HEAP64[buf + 32 >> 3] = BigInt(stats.files);
          HEAP64[buf + 40 >> 3] = BigInt(stats.ffree);
          HEAPU32[buf + 48 >> 2] = stats.fsid;
          HEAPU32[buf + 64 >> 2] = stats.flags;
          HEAPU32[buf + 56 >> 2] = stats.namelen;
        }, doMsync(addr, stream, len, flags, offset) {
          if (!FS.isFile(stream.node.mode)) {
            throw new FS.ErrnoError(43);
          }
          if (flags & 2) {
            return 0;
          }
          var buffer = HEAPU8.subarray(addr, addr + len);
          FS.msync(stream, buffer, offset, len, flags);
        }, getStreamFromFD(fd) {
          var stream = FS.getStreamChecked(fd);
          return stream;
        }, varargs: void 0, getStr(ptr) {
          var ret = UTF8ToString(ptr);
          return ret;
        } };
        function _fd_close(fd) {
          try {
            var stream = SYSCALLS.getStreamFromFD(fd);
            FS.close(stream);
            return 0;
          } catch (e) {
            if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
            return e.errno;
          }
        }
        var doReadv = (stream, iov, iovcnt, offset) => {
          var ret = 0;
          for (var i = 0; i < iovcnt; i++) {
            var ptr = HEAPU32[iov >> 2];
            var len = HEAPU32[iov + 4 >> 2];
            iov += 8;
            try {
              var curr = FS.read(stream, HEAP8, ptr, len, offset);
            } catch (e) {
              if (ret > 0 && e instanceof FS.ErrnoError && (e.errno == 6 || e.errno == 6)) {
                break;
              }
              throw e;
            }
            if (curr < 0) return -1;
            ret += curr;
            if (curr < len) break;
            if (typeof offset != "undefined") {
              offset += curr;
            }
          }
          return ret;
        };
        function _fd_read(fd, iov, iovcnt, pnum) {
          try {
            var stream = SYSCALLS.getStreamFromFD(fd);
            var num = doReadv(stream, iov, iovcnt);
            HEAPU32[pnum >> 2] = num;
            return 0;
          } catch (e) {
            if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
            return e.errno;
          }
        }
        var INT53_MAX = 9007199254740992;
        var INT53_MIN = -9007199254740992;
        var bigintToI53Checked = (num) => num < INT53_MIN || num > INT53_MAX ? NaN : Number(num);
        function _fd_seek(fd, offset, whence, newOffset) {
          offset = bigintToI53Checked(offset);
          try {
            if (isNaN(offset)) return 22;
            var stream = SYSCALLS.getStreamFromFD(fd);
            FS.llseek(stream, offset, whence);
            HEAP64[newOffset >> 3] = BigInt(stream.position);
            if (stream.getdents && offset === 0 && whence === 0) stream.getdents = null;
            return 0;
          } catch (e) {
            if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
            return e.errno;
          }
        }
        var doWritev = (stream, iov, iovcnt, offset) => {
          if (iovcnt == 1) {
            return FS.write(stream, HEAP8, HEAPU32[iov >> 2], HEAPU32[iov + 4 >> 2], offset);
          }
          var total = 0;
          for (var i = 0, p = iov; i < iovcnt; i++, p += 8) {
            total += HEAPU32[p + 4 >> 2];
          }
          var view = new Uint8Array(total);
          var voff = 0;
          for (var i = 0; i < iovcnt; i++, iov += 8) {
            var ptr = HEAPU32[iov >> 2];
            var len = HEAPU32[iov + 4 >> 2];
            view.set(HEAPU8.subarray(ptr, ptr + len), voff);
            voff += len;
          }
          return FS.write(stream, view, 0, total, offset);
        };
        function _fd_write(fd, iov, iovcnt, pnum) {
          try {
            var stream = SYSCALLS.getStreamFromFD(fd);
            var num = doWritev(stream, iov, iovcnt);
            HEAPU32[pnum >> 2] = num;
            return 0;
          } catch (e) {
            if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
            return e.errno;
          }
        }
        var wasmTableMirror = [];
        var getWasmTableEntry = (funcPtr) => {
          var func = wasmTableMirror[funcPtr];
          if (!func) {
            wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
          }
          return func;
        };
        var stringToUTF8 = (str, outPtr, maxBytesToWrite) => stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
        FS.createPreloadedFile = FS_createPreloadedFile;
        FS.preloadFile = FS_preloadFile;
        FS.staticInit();
        {
          if (Module["noExitRuntime"]) noExitRuntime = Module["noExitRuntime"];
          if (Module["print"]) out = Module["print"];
          if (Module["printErr"]) err = Module["printErr"];
          if (Module["arguments"]) programArgs = Module["arguments"];
          if (Module["thisProgram"]) thisProgram = Module["thisProgram"];
          var preInit = Module["preInit"];
          if (preInit) {
            if (typeof preInit == "function") Module["preInit"] = preInit = [preInit];
            while (preInit.length > 0) {
              preInit.shift()();
            }
          }
        }
        Module["getValue"] = getValue;
        Module["UTF8ToString"] = UTF8ToString;
        Module["stringToUTF8"] = stringToUTF8;
        Module["lengthBytesUTF8"] = lengthBytesUTF8;
        var _wasm_parse_query, _malloc, _free, _wasm_parse_query_raw, _wasm_free_parse_result, _wasm_parse_plpgsql, _wasm_fingerprint, _wasm_normalize_query, _wasm_parse_query_detailed, _wasm_free_detailed_result, _wasm_scan, _wasm_free_string, __emscripten_timeout, _setThrew, __emscripten_stack_restore, _emscripten_stack_get_current, memory, __indirect_function_table, wasmMemory, wasmTable;
        function assignWasmExports(wasmExports2) {
          _wasm_parse_query = Module["_wasm_parse_query"] = wasmExports2["B"];
          _malloc = Module["_malloc"] = wasmExports2["C"];
          _free = Module["_free"] = wasmExports2["E"];
          _wasm_parse_query_raw = Module["_wasm_parse_query_raw"] = wasmExports2["F"];
          _wasm_free_parse_result = Module["_wasm_free_parse_result"] = wasmExports2["G"];
          _wasm_parse_plpgsql = Module["_wasm_parse_plpgsql"] = wasmExports2["H"];
          _wasm_fingerprint = Module["_wasm_fingerprint"] = wasmExports2["I"];
          _wasm_normalize_query = Module["_wasm_normalize_query"] = wasmExports2["J"];
          _wasm_parse_query_detailed = Module["_wasm_parse_query_detailed"] = wasmExports2["K"];
          _wasm_free_detailed_result = Module["_wasm_free_detailed_result"] = wasmExports2["L"];
          _wasm_scan = Module["_wasm_scan"] = wasmExports2["M"];
          _wasm_free_string = Module["_wasm_free_string"] = wasmExports2["N"];
          __emscripten_timeout = wasmExports2["O"];
          _setThrew = wasmExports2["P"];
          __emscripten_stack_restore = wasmExports2["Q"];
          _emscripten_stack_get_current = wasmExports2["R"];
          memory = wasmMemory = wasmExports2["z"];
          __indirect_function_table = wasmTable = wasmExports2["D"];
        }
        var wasmImports = { c: ___assert_fail, x: __abort_js, w: __emscripten_runtime_keepalive_clear, p: __emscripten_throw_longjmp, o: __setitimer_js, q: _emscripten_resize_heap, m: _exit, u: _fd_close, r: _fd_read, s: _fd_seek, t: _fd_write, g: invoke_i, b: invoke_ii, a: invoke_iii, d: invoke_iiii, k: invoke_iiiii, l: invoke_ji, e: invoke_v, f: invoke_vi, h: invoke_vii, j: invoke_viii, i: invoke_viiii, y: invoke_viiiii, n: invoke_viiiiiiiiiiiii, v: _proc_exit };
        function invoke_iii(index, a1, a2) {
          var sp = stackSave();
          try {
            return getWasmTableEntry(index)(a1, a2);
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
          }
        }
        function invoke_ii(index, a1) {
          var sp = stackSave();
          try {
            return getWasmTableEntry(index)(a1);
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
          }
        }
        function invoke_i(index) {
          var sp = stackSave();
          try {
            return getWasmTableEntry(index)();
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
          }
        }
        function invoke_v(index) {
          var sp = stackSave();
          try {
            getWasmTableEntry(index)();
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
          }
        }
        function invoke_iiii(index, a1, a2, a3) {
          var sp = stackSave();
          try {
            return getWasmTableEntry(index)(a1, a2, a3);
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
          }
        }
        function invoke_viiii(index, a1, a2, a3, a4) {
          var sp = stackSave();
          try {
            getWasmTableEntry(index)(a1, a2, a3, a4);
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
          }
        }
        function invoke_viiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13) {
          var sp = stackSave();
          try {
            getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13);
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
          }
        }
        function invoke_iiiii(index, a1, a2, a3, a4) {
          var sp = stackSave();
          try {
            return getWasmTableEntry(index)(a1, a2, a3, a4);
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
          }
        }
        function invoke_viii(index, a1, a2, a3) {
          var sp = stackSave();
          try {
            getWasmTableEntry(index)(a1, a2, a3);
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
          }
        }
        function invoke_vi(index, a1) {
          var sp = stackSave();
          try {
            getWasmTableEntry(index)(a1);
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
          }
        }
        function invoke_vii(index, a1, a2) {
          var sp = stackSave();
          try {
            getWasmTableEntry(index)(a1, a2);
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
          }
        }
        function invoke_viiiii(index, a1, a2, a3, a4, a5) {
          var sp = stackSave();
          try {
            getWasmTableEntry(index)(a1, a2, a3, a4, a5);
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
          }
        }
        function invoke_ji(index, a1) {
          var sp = stackSave();
          try {
            return getWasmTableEntry(index)(a1);
          } catch (e) {
            stackRestore(sp);
            if (!(e instanceof EmscriptenEH)) throw e;
            _setThrew(1, 0);
            return 0n;
          }
        }
        async function run2() {
          preRun();
          if (runDependencies) {
            await resolveRunDependencies();
          }
          var setStatus = Module["setStatus"];
          if (setStatus) {
            setStatus("Running...");
            await new Promise((resolve) => setTimeout(resolve, 1));
            setTimeout(setStatus, 1, "");
          }
          if (ABORT) return;
          initRuntime();
          Module["onRuntimeInitialized"]?.();
          postRun();
        }
        var wasmExports;
        wasmExports = await createWasm();
        await run2();
        ;
        return Module;
      };
    })();
    if (typeof exports === "object" && typeof module === "object") {
      module.exports = PgQueryModule;
      module.exports.default = PgQueryModule;
    } else if (typeof define === "function" && define["amd"]) define([], () => PgQueryModule);
  }
});

// node_modules/libpg-query/wasm/index.cjs
var require_wasm = __commonJS({
  "node_modules/libpg-query/wasm/index.cjs"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.scan = exports.normalize = exports.fingerprint = exports.parsePlPgSQL = exports.parse = exports.SqlError = void 0;
    exports.hasSqlDetails = hasSqlDetails;
    exports.formatSqlError = formatSqlError;
    exports.loadModule = loadModule2;
    exports.parseSync = parseSync2;
    exports.parsePlPgSQLSync = parsePlPgSQLSync2;
    exports.fingerprintSync = fingerprintSync;
    exports.normalizeSync = normalizeSync;
    exports.scanSync = scanSync2;
    __exportStar(require_types2(), exports);
    var SqlError = class extends Error {
      sqlDetails;
      constructor(message, details) {
        super(message);
        this.name = "SqlError";
        this.sqlDetails = details;
      }
    };
    exports.SqlError = SqlError;
    function hasSqlDetails(error) {
      return error instanceof SqlError && error.sqlDetails !== void 0;
    }
    function formatSqlError(error, query2, options = {}) {
      const { showPosition = true, showQuery = true, color = false, maxQueryLength } = options;
      const lines = [];
      const red = color ? "\x1B[31m" : "";
      const yellow = color ? "\x1B[33m" : "";
      const reset = color ? "\x1B[0m" : "";
      lines.push(`${red}Error: ${error.message}${reset}`);
      if (error.sqlDetails) {
        const { cursorPosition, fileName, functionName, lineNumber } = error.sqlDetails;
        if (cursorPosition !== void 0 && cursorPosition >= 0) {
          lines.push(`Position: ${cursorPosition}`);
        }
        if (fileName || functionName || lineNumber) {
          const details = [];
          if (fileName)
            details.push(`file: ${fileName}`);
          if (functionName)
            details.push(`function: ${functionName}`);
          if (lineNumber)
            details.push(`line: ${lineNumber}`);
          lines.push(`Source: ${details.join(", ")}`);
        }
        if (showQuery && showPosition && cursorPosition !== void 0 && cursorPosition >= 0) {
          let displayQuery = query2;
          let adjustedPosition = cursorPosition;
          if (maxQueryLength && query2.length > maxQueryLength) {
            const start = Math.max(0, cursorPosition - Math.floor(maxQueryLength / 2));
            const end = Math.min(query2.length, start + maxQueryLength);
            displayQuery = (start > 0 ? "..." : "") + query2.substring(start, end) + (end < query2.length ? "..." : "");
            adjustedPosition = cursorPosition - start + (start > 0 ? 3 : 0);
          }
          lines.push(displayQuery);
          lines.push(" ".repeat(adjustedPosition) + `${yellow}^${reset}`);
        }
      } else if (showQuery) {
        let displayQuery = query2;
        if (maxQueryLength && query2.length > maxQueryLength) {
          displayQuery = query2.substring(0, maxQueryLength) + "...";
        }
        lines.push(`Query: ${displayQuery}`);
      }
      return lines.join("\n");
    }
    var libpg_query_js_1 = __importDefault(require_libpg_query());
    var wasmModule;
    var stale = false;
    var loading;
    var failures = 0;
    var MAX_STALE_FAILURES = 10;
    var staleFailures = 0;
    var provided;
    function createModule() {
      const module2 = provided;
      if (!module2)
        return (0, libpg_query_js_1.default)();
      return new Promise((resolve, reject) => {
        (0, libpg_query_js_1.default)({
          instantiateWasm(imports, receive) {
            WebAssembly.instantiate(module2, imports).then(receive, reject);
            return {};
          }
        }).then(resolve, reject);
      });
    }
    function instantiate() {
      if (loading)
        return loading;
      const promise = createModule().then((module2) => {
        wasmModule = module2;
        stale = false;
        staleFailures = 0;
        loading = void 0;
      }, (error) => {
        loading = void 0;
        throw error;
      });
      loading = promise;
      promise.catch(() => {
      });
      return promise;
    }
    instantiate();
    function callWasm(fn) {
      const proc = globalThis.process;
      const exitCode = proc?.exitCode;
      try {
        return fn();
      } catch (error) {
        failures++;
        stale = true;
        if (++staleFailures >= MAX_STALE_FAILURES)
          wasmModule = void 0;
        instantiate();
        if (proc)
          proc.exitCode = exitCode;
        if (error instanceof Error)
          throw error;
        const reason = typeof error === "object" && error !== null ? error.message ?? error.constructor?.name : error;
        throw new Error(`libpg_query terminated (${reason}), most likely out of WASM memory; parse large inputs in smaller pieces`, { cause: error });
      }
    }
    function ensureLoaded() {
      if (!wasmModule)
        throw new Error("WASM module not initialized. Call `loadModule()` first.");
    }
    async function loadModule2(...args) {
      const wasm = args[0]?.wasm;
      if (wasm !== void 0) {
        provided = wasm instanceof WebAssembly.Module ? wasm : await WebAssembly.compile(wasm);
        await loading?.catch(() => {
        });
        stale = true;
      }
      while (!wasmModule || stale)
        await instantiate();
    }
    function awaitInit(fn) {
      return (async (...args) => {
        while (!wasmModule || stale)
          await instantiate();
        return fn(...args);
      });
    }
    var SURROGATE = /[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g;
    function stringToPtr(str) {
      ensureLoaded();
      if (typeof str !== "string") {
        throw new TypeError(`Expected a string, got ${typeof str}`);
      }
      if (str.includes("\0")) {
        throw new Error("Query must not contain a NUL (U+0000) character");
      }
      const wellFormed = str.replace(SURROGATE, (s2) => s2.length === 2 ? s2 : "\uFFFD");
      const size = wasmModule.lengthBytesUTF8(wellFormed) + 1;
      const ptr = wasmModule._malloc(size);
      if (!ptr) {
        throw new Error("Failed to allocate memory for query");
      }
      wasmModule.stringToUTF8(wellFormed, ptr, size);
      return ptr;
    }
    function ptrToString(ptr) {
      ensureLoaded();
      if (typeof ptr !== "number") {
        throw new TypeError(`Expected a number, got ${typeof ptr}`);
      }
      return wasmModule.UTF8ToString(ptr);
    }
    exports.parse = awaitInit(async (query2) => {
      if (query2 === null || query2 === void 0) {
        throw new Error("Query cannot be null or undefined");
      }
      if (query2 === "") {
        throw new Error("Query cannot be empty");
      }
      const queryPtr = stringToPtr(query2);
      const failuresBefore = failures;
      let resultPtr = 0;
      try {
        resultPtr = callWasm(() => wasmModule._wasm_parse_query_raw(queryPtr));
        if (!resultPtr) {
          throw new Error("Failed to parse query: memory allocation failed");
        }
        const parseTreePtr = wasmModule.getValue(resultPtr, "i32");
        const stderrBufferPtr = wasmModule.getValue(resultPtr + 4, "i32");
        const errorPtr = wasmModule.getValue(resultPtr + 8, "i32");
        if (errorPtr) {
          const messagePtr = wasmModule.getValue(errorPtr, "i32");
          const funcnamePtr = wasmModule.getValue(errorPtr + 4, "i32");
          const filenamePtr = wasmModule.getValue(errorPtr + 8, "i32");
          const lineno = wasmModule.getValue(errorPtr + 12, "i32");
          const cursorpos = wasmModule.getValue(errorPtr + 16, "i32");
          const message = messagePtr ? wasmModule.UTF8ToString(messagePtr) : "Unknown error";
          const funcname = funcnamePtr ? wasmModule.UTF8ToString(funcnamePtr) : void 0;
          const filename = filenamePtr ? wasmModule.UTF8ToString(filenamePtr) : void 0;
          throw new SqlError(message, {
            message,
            cursorPosition: cursorpos > 0 ? cursorpos - 1 : 0,
            // Convert to 0-based
            fileName: filename,
            functionName: funcname,
            lineNumber: lineno > 0 ? lineno : void 0
          });
        }
        if (!parseTreePtr) {
          throw new Error("libpg_query returned no parse tree: out of WASM memory (heap limit is WASM_MAXIMUM_MEMORY, 1 GiB); parse large inputs in smaller pieces");
        }
        const parseTreeStr = wasmModule.UTF8ToString(parseTreePtr);
        return JSON.parse(parseTreeStr);
      } finally {
        if (failures === failuresBefore) {
          wasmModule._free(queryPtr);
          if (resultPtr) {
            wasmModule._wasm_free_parse_result(resultPtr);
          }
        }
      }
    });
    exports.parsePlPgSQL = awaitInit(async (query2) => {
      const queryPtr = stringToPtr(query2);
      const failuresBefore = failures;
      let resultPtr = 0;
      try {
        resultPtr = callWasm(() => wasmModule._wasm_parse_plpgsql(queryPtr));
        const resultStr = ptrToString(resultPtr);
        if (!resultStr.startsWith("{")) {
          throw new Error(resultStr);
        }
        return JSON.parse(resultStr);
      } finally {
        if (failures === failuresBefore) {
          wasmModule._free(queryPtr);
          if (resultPtr) {
            wasmModule._wasm_free_string(resultPtr);
          }
        }
      }
    });
    exports.fingerprint = awaitInit(async (query2) => {
      const queryPtr = stringToPtr(query2);
      const failuresBefore = failures;
      let resultPtr = 0;
      try {
        resultPtr = callWasm(() => wasmModule._wasm_fingerprint(queryPtr));
        const resultStr = ptrToString(resultPtr);
        if (resultStr.startsWith("syntax error") || resultStr.startsWith("deparse error") || resultStr.startsWith("ERROR")) {
          throw new Error(resultStr);
        }
        return resultStr;
      } finally {
        if (failures === failuresBefore) {
          wasmModule._free(queryPtr);
          if (resultPtr) {
            wasmModule._wasm_free_string(resultPtr);
          }
        }
      }
    });
    exports.normalize = awaitInit(async (query2) => {
      const queryPtr = stringToPtr(query2);
      const failuresBefore = failures;
      let resultPtr = 0;
      try {
        resultPtr = callWasm(() => wasmModule._wasm_normalize_query(queryPtr));
        const resultStr = ptrToString(resultPtr);
        if (resultStr.startsWith("syntax error") || resultStr.startsWith("deparse error") || resultStr.startsWith("ERROR")) {
          throw new Error(resultStr);
        }
        return resultStr;
      } finally {
        if (failures === failuresBefore) {
          wasmModule._free(queryPtr);
          if (resultPtr) {
            wasmModule._wasm_free_string(resultPtr);
          }
        }
      }
    });
    function parseSync2(query2) {
      if (!wasmModule) {
        throw new Error("WASM module not initialized. Call loadModule() first.");
      }
      if (query2 === null || query2 === void 0) {
        throw new Error("Query cannot be null or undefined");
      }
      if (query2 === "") {
        throw new Error("Query cannot be empty");
      }
      const queryPtr = stringToPtr(query2);
      const failuresBefore = failures;
      let resultPtr = 0;
      try {
        resultPtr = callWasm(() => wasmModule._wasm_parse_query_raw(queryPtr));
        if (!resultPtr) {
          throw new Error("Failed to parse query: memory allocation failed");
        }
        const parseTreePtr = wasmModule.getValue(resultPtr, "i32");
        const stderrBufferPtr = wasmModule.getValue(resultPtr + 4, "i32");
        const errorPtr = wasmModule.getValue(resultPtr + 8, "i32");
        if (errorPtr) {
          const messagePtr = wasmModule.getValue(errorPtr, "i32");
          const funcnamePtr = wasmModule.getValue(errorPtr + 4, "i32");
          const filenamePtr = wasmModule.getValue(errorPtr + 8, "i32");
          const lineno = wasmModule.getValue(errorPtr + 12, "i32");
          const cursorpos = wasmModule.getValue(errorPtr + 16, "i32");
          const message = messagePtr ? wasmModule.UTF8ToString(messagePtr) : "Unknown error";
          const funcname = funcnamePtr ? wasmModule.UTF8ToString(funcnamePtr) : void 0;
          const filename = filenamePtr ? wasmModule.UTF8ToString(filenamePtr) : void 0;
          throw new SqlError(message, {
            message,
            cursorPosition: cursorpos > 0 ? cursorpos - 1 : 0,
            // Convert to 0-based
            fileName: filename,
            functionName: funcname,
            lineNumber: lineno > 0 ? lineno : void 0
          });
        }
        if (!parseTreePtr) {
          throw new Error("libpg_query returned no parse tree: out of WASM memory (heap limit is WASM_MAXIMUM_MEMORY, 1 GiB); parse large inputs in smaller pieces");
        }
        const parseTreeStr = wasmModule.UTF8ToString(parseTreePtr);
        return JSON.parse(parseTreeStr);
      } finally {
        if (failures === failuresBefore) {
          wasmModule._free(queryPtr);
          if (resultPtr) {
            wasmModule._wasm_free_parse_result(resultPtr);
          }
        }
      }
    }
    function parsePlPgSQLSync2(query2) {
      if (!wasmModule) {
        throw new Error("WASM module not initialized. Call loadModule() first.");
      }
      const queryPtr = stringToPtr(query2);
      const failuresBefore = failures;
      let resultPtr = 0;
      try {
        resultPtr = callWasm(() => wasmModule._wasm_parse_plpgsql(queryPtr));
        const resultStr = ptrToString(resultPtr);
        if (!resultStr.startsWith("{")) {
          throw new Error(resultStr);
        }
        return JSON.parse(resultStr);
      } finally {
        if (failures === failuresBefore) {
          wasmModule._free(queryPtr);
          if (resultPtr) {
            wasmModule._wasm_free_string(resultPtr);
          }
        }
      }
    }
    function fingerprintSync(query2) {
      if (!wasmModule) {
        throw new Error("WASM module not initialized. Call loadModule() first.");
      }
      const queryPtr = stringToPtr(query2);
      const failuresBefore = failures;
      let resultPtr = 0;
      try {
        resultPtr = callWasm(() => wasmModule._wasm_fingerprint(queryPtr));
        const resultStr = ptrToString(resultPtr);
        if (resultStr.startsWith("syntax error") || resultStr.startsWith("deparse error") || resultStr.startsWith("ERROR")) {
          throw new Error(resultStr);
        }
        return resultStr;
      } finally {
        if (failures === failuresBefore) {
          wasmModule._free(queryPtr);
          if (resultPtr) {
            wasmModule._wasm_free_string(resultPtr);
          }
        }
      }
    }
    function normalizeSync(query2) {
      if (!wasmModule) {
        throw new Error("WASM module not initialized. Call loadModule() first.");
      }
      const queryPtr = stringToPtr(query2);
      const failuresBefore = failures;
      let resultPtr = 0;
      try {
        resultPtr = callWasm(() => wasmModule._wasm_normalize_query(queryPtr));
        const resultStr = ptrToString(resultPtr);
        if (resultStr.startsWith("syntax error") || resultStr.startsWith("deparse error") || resultStr.startsWith("ERROR")) {
          throw new Error(resultStr);
        }
        return resultStr;
      } finally {
        if (failures === failuresBefore) {
          wasmModule._free(queryPtr);
          if (resultPtr) {
            wasmModule._wasm_free_string(resultPtr);
          }
        }
      }
    }
    exports.scan = awaitInit(async (query2) => {
      const queryPtr = stringToPtr(query2);
      const failuresBefore = failures;
      let resultPtr = 0;
      try {
        resultPtr = callWasm(() => wasmModule._wasm_scan(queryPtr));
        const resultStr = ptrToString(resultPtr);
        if (resultStr.startsWith("syntax error") || resultStr.startsWith("deparse error") || resultStr.startsWith("ERROR")) {
          throw new Error(resultStr);
        }
        return JSON.parse(resultStr);
      } finally {
        if (failures === failuresBefore) {
          wasmModule._free(queryPtr);
          if (resultPtr) {
            wasmModule._wasm_free_string(resultPtr);
          }
        }
      }
    });
    function scanSync2(query2) {
      if (!wasmModule) {
        throw new Error("WASM module not initialized. Call loadModule() first.");
      }
      const queryPtr = stringToPtr(query2);
      const failuresBefore = failures;
      let resultPtr = 0;
      try {
        resultPtr = callWasm(() => wasmModule._wasm_scan(queryPtr));
        const resultStr = ptrToString(resultPtr);
        if (resultStr.startsWith("syntax error") || resultStr.startsWith("deparse error") || resultStr.startsWith("ERROR")) {
          throw new Error(resultStr);
        }
        return JSON.parse(resultStr);
      } finally {
        if (failures === failuresBefore) {
          wasmModule._free(queryPtr);
          if (resultPtr) {
            wasmModule._wasm_free_string(resultPtr);
          }
        }
      }
    }
  }
});

// src/rolelock-src/core/util.mjs
import { createHash } from "node:crypto";
function normalizeText(text2) {
  let t = String(text2 ?? "");
  if (t.charCodeAt(0) === 65279) t = t.slice(1);
  if (t.indexOf("\r") !== -1) t = t.replace(/\r\n?/g, "\n");
  return t;
}
function findBidi(text2) {
  let line = 1;
  let inFlag = false;
  for (let i = 0; i < text2.length; i++) {
    const c = text2.charCodeAt(i);
    if (c === 10) {
      line++;
      inFlag = false;
      continue;
    }
    if (c < 1564) {
      inFlag = false;
      continue;
    }
    if (BIDI.has(c) || INVISIBLE.has(c)) return line;
    if (c >= 55296 && c <= 56319) {
      const cp = text2.codePointAt(i);
      i++;
      if (cp === BLACK_FLAG) inFlag = true;
      else if (isTag(cp)) {
        if (!inFlag) return line;
        if (cp === 917631) inFlag = false;
      } else inFlag = false;
      continue;
    }
    inFlag = false;
  }
  return 0;
}
function isMixedScript(name) {
  const s2 = String(name ?? "");
  if (s2.length > 256) return false;
  let ascii = true;
  for (let i = 0; i < s2.length; i++) if (s2.charCodeAt(i) > 127) {
    ascii = false;
    break;
  }
  if (ascii) return false;
  return LATIN.test(s2) && CONFUSABLE.test(s2);
}
function compareBytes(a, b) {
  return Buffer.compare(Buffer.from(String(a), "utf8"), Buffer.from(String(b), "utf8"));
}
var sha256Hex, UNSAFE_RANGES, esc, UNSAFE, stripUnsafe, BIDI, INVISIBLE, BLACK_FLAG, isTag, CONFUSABLE, LATIN, ByteText;
var init_util = __esm({
  "src/rolelock-src/core/util.mjs"() {
    sha256Hex = (data) => createHash("sha256").update(data).digest("hex");
    UNSAFE_RANGES = [[0, 8], [11, 31], [127, 159], [1564, 1564], [6158, 6158], [8203, 8207], [8232, 8233], [8234, 8238], [8288, 8292], [8294, 8297], [65279, 65279], [917504, 917631]];
    esc = (c) => "\\u{" + c.toString(16) + "}";
    UNSAFE = new RegExp(`[${UNSAFE_RANGES.map(([a, b]) => a === b ? esc(a) : `${esc(a)}-${esc(b)}`).join("")}]`, "gu");
    stripUnsafe = (s2) => String(s2 ?? "").replace(UNSAFE, "?");
    BIDI = /* @__PURE__ */ new Set([1564, 8206, 8207, 8234, 8235, 8236, 8237, 8238, 8294, 8295, 8296, 8297]);
    INVISIBLE = /* @__PURE__ */ new Set([6158, 8203, 8288, 8289, 8290, 8291, 8292, 65279]);
    BLACK_FLAG = 127988;
    isTag = (cp) => cp >= 917504 && cp <= 917631;
    CONFUSABLE = /[\p{Script=Cyrillic}\p{Script=Greek}\p{Script=Armenian}\p{Script=Cherokee}]/u;
    LATIN = /[A-Za-z\p{Script=Latin}]/u;
    ByteText = class {
      constructor(text2) {
        this.text = text2;
        this.buf = Buffer.from(text2, "utf8");
        const starts = [0];
        for (let i = 0; i < this.buf.length; i++) if (this.buf[i] === 10) starts.push(i + 1);
        this.lineStarts = starts;
      }
      get length() {
        return this.buf.length;
      }
      lineOf(byteOffset) {
        const s2 = this.lineStarts;
        let lo = 0, hi = s2.length - 1;
        const off = Math.max(0, Math.min(byteOffset | 0, this.buf.length));
        while (lo < hi) {
          const mid = lo + hi + 1 >> 1;
          if (s2[mid] <= off) lo = mid;
          else hi = mid - 1;
        }
        return lo + 1;
      }
      colOf(byteOffset) {
        const line = this.lineOf(byteOffset);
        return Math.max(0, (byteOffset | 0) - this.lineStarts[line - 1]) + 1;
      }
      slice(start, end) {
        return this.buf.subarray(Math.max(0, start), Math.min(this.buf.length, end ?? this.buf.length)).toString("utf8");
      }
      // First byte at or after `from` that is not whitespace or inside a SQL comment.
      skipSpaceAndComments(from, to = this.buf.length) {
        const b = this.buf;
        let i = from;
        while (i < to) {
          const c = b[i];
          if (c === 32 || c === 9 || c === 10 || c === 13 || c === 12) {
            i++;
            continue;
          }
          if (c === 45 && b[i + 1] === 45) {
            while (i < to && b[i] !== 10) i++;
            continue;
          }
          if (c === 47 && b[i + 1] === 42) {
            let depth = 1;
            i += 2;
            while (i < to && depth > 0) {
              if (b[i] === 47 && b[i + 1] === 42) {
                depth++;
                i += 2;
              } else if (b[i] === 42 && b[i + 1] === 47) {
                depth--;
                i += 2;
              } else i++;
            }
            continue;
          }
          break;
        }
        return i;
      }
    };
  }
});

// src/rolelock-src/core/sql/parse.mjs
async function initParser({ wasm, expectedSha256 } = {}) {
  if (expectedSha256 !== void 0 && isModule(wasm)) throw new ParserLoadError("wasm-hash-uncheckable");
  expectedSha256 ??= WASM_SHA256;
  if (PARSER.ready) return;
  if (PARSER.loading) return PARSER.loading;
  if (!wasm) throw new ParserLoadError("wasm-missing");
  let source = wasm;
  if (!isModule(wasm)) {
    source = wasm instanceof Uint8Array ? wasm : new Uint8Array(wasm);
    if (!wasmMatchesPin(source, expectedSha256)) throw new ParserLoadError("wasm-hash-mismatch");
  }
  PARSER.loading = pg.loadModule({ wasm: source }).then(() => {
    PARSER.ready = true;
  }).catch(() => {
    PARSER.loading = null;
    throw new ParserLoadError("wasm-load-failed");
  });
  return PARSER.loading;
}
function requireParser() {
  if (!PARSER.ready) throw new ParserLoadError("not-initialised");
}
function errorCode(e) {
  if (e instanceof RangeError) return "parser-crash";
  if (typeof WebAssembly !== "undefined" && e instanceof WebAssembly.RuntimeError) return "parser-crash";
  if (e && e.name === "SqlError") {
    return /memory exhausted/.test(String(e.message).slice(0, 40)) ? "too-deep" : "syntax";
  }
  return "parser-error";
}
function cursorOf(e) {
  const p = e?.sqlDetails?.cursorPosition;
  return Number.isInteger(p) && p > 0 ? p : 0;
}
function tryParse(sql) {
  requireParser();
  try {
    return { ok: true, value: pg.parseSync(sql) };
  } catch (e) {
    return { ok: false, code: errorCode(e), cursor: cursorOf(e) };
  }
}
function tryParsePlpgsql(sql) {
  requireParser();
  try {
    return { ok: true, value: pg.parsePlPgSQLSync(sql) };
  } catch (e) {
    return { ok: false, code: errorCode(e), cursor: cursorOf(e) };
  }
}
function tryScan(sql) {
  requireParser();
  try {
    return { ok: true, value: pg.scanSync(sql).tokens };
  } catch (e) {
    return { ok: false, code: e instanceof RangeError ? "parser-crash" : "scan-failed", cursor: 0 };
  }
}
function parseExpression(text2) {
  const r = tryParse(`SELECT ${text2}`);
  if (!r.ok) return { ok: false, code: r.code };
  const sel = r.value.stmts?.[0]?.stmt?.SelectStmt;
  const val = sel?.targetList?.[0]?.ResTarget?.val;
  if (!val || r.value.stmts.length !== 1 || sel.targetList.length !== 1) return { ok: false, code: "not-an-expression" };
  return { ok: true, value: val };
}
function preParseCheck(text2, limits = SQL_LIMITS) {
  const bytes = Buffer.byteLength(text2, "utf8");
  if (bytes > limits.maxBytes) return { code: "too-large", line: 1 };
  let depth = 0, tokens = 0, inWord = false, line = 1;
  for (let i = 0; i < text2.length; i++) {
    const c = text2.charCodeAt(i);
    if (c === 10) line++;
    if (c === 40 || c === 91 || c === 123) {
      if (++depth > limits.maxDepth) return { code: "too-deep", line };
    } else if (c === 41 || c === 93 || c === 125) {
      if (depth > 0) depth--;
    }
    const space = c === 32 || c === 9 || c === 10 || c === 13;
    if (!space && !inWord && ++tokens > limits.maxTokens) return { code: "too-many-tokens", line };
    inWord = !space;
  }
  return null;
}
function pushStatements(out, stmts, base2, chunkEnd) {
  for (const s2 of stmts ?? []) {
    const rel = s2.stmt_location ?? 0;
    const start = out.bt.skipSpaceAndComments(base2 + rel, chunkEnd);
    const end = s2.stmt_len ? base2 + rel + s2.stmt_len : chunkEnd;
    const kind = kindOf(s2.stmt);
    out.statements.push({
      index: out.statements.length,
      kind,
      base: base2,
      node: s2.stmt[kind],
      start,
      end,
      line: out.bt.lineOf(start),
      endLine: out.bt.lineOf(Math.max(start, end - 1)),
      text: out.bt.slice(start, end)
    });
  }
}
function parseSqlFile(path4, text2, limits = SQL_LIMITS) {
  const bt = new ByteText(text2);
  const out = { path: path4, bt, statements: [], unparsed: [], meta: [], recovered: false };
  if (typeof text2 === "string" && text2.replace(/^\uFEFF/, "") === "") return out;
  const pre = preParseCheck(text2, limits);
  if (pre) {
    out.unparsed.push({ path: path4, line: pre.line, col: 1, code: pre.code, whole: true });
    return out;
  }
  const whole = tryParse(text2);
  if (whole.ok) {
    pushStatements(out, whole.value.stmts, 0, bt.length);
    return out;
  }
  if (whole.code === "parser-crash") {
    out.unparsed.push({ path: path4, line: 1, col: 1, code: whole.code, whole: true });
    return out;
  }
  out.recovered = true;
  const scanned = tryScan(text2);
  if (!scanned.ok) {
    out.unparsed.push({ path: path4, line: 1, col: 1, code: scanned.code, whole: true });
    return out;
  }
  const tokens = scanned.value;
  const chunks = [];
  let chunkStart = -1;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (isComment(t)) continue;
    if (chunkStart < 0) {
      if (t.text === ";") continue;
      if (t.text.startsWith("\\")) {
        let lineEnd = bt.buf.indexOf(10, t.start);
        if (lineEnd < 0) lineEnd = bt.length;
        const word = bt.slice(t.start + 1, Math.min(lineEnd, t.start + 14)).toLowerCase();
        out.meta.push({ path: path4, line: bt.lineOf(t.start), command: (word.match(META_NAME) || ["?"])[0] });
        while (i + 1 < tokens.length && tokens[i + 1].start < lineEnd) i++;
        continue;
      }
      chunkStart = t.start;
    }
    if (t.text === ";") {
      chunks.push([chunkStart, t.end]);
      chunkStart = -1;
    }
  }
  if (chunkStart >= 0) chunks.push([chunkStart, bt.length]);
  if (chunks.length > (limits.maxChunks ?? SQL_LIMITS.maxChunks)) {
    out.unparsed.push({ path: path4, line: 1, col: 1, code: "too-many-statements", whole: true });
    return out;
  }
  for (const [a, b] of chunks) {
    const sql = bt.slice(a, b);
    const r = tryParse(sql);
    if (r.ok) {
      pushStatements(out, r.value.stmts, a, b);
    } else {
      const cursorByte = r.cursor ? Buffer.byteLength(sql.slice(0, r.cursor - 1), "utf8") : 0;
      out.unparsed.push({ path: path4, line: bt.lineOf(a + cursorByte), col: bt.colOf(a + cursorByte), code: r.code, statementLine: bt.lineOf(a) });
    }
  }
  return out;
}
var pg, WASM_SHA256, PARSER, ParserLoadError, wasmMatchesPin, isModule, parserReady, SQL_LIMITS, kindOf, isComment, META_NAME;
var init_parse = __esm({
  "src/rolelock-src/core/sql/parse.mjs"() {
    pg = __toESM(require_wasm(), 1);
    init_util();
    WASM_SHA256 = "355c489d8b0bf2bac28b48408f656e818852d7000e1e66a67503ad2bc7cc6062";
    PARSER = { ready: false, loading: null, failure: null };
    ParserLoadError = class extends Error {
      constructor(code2) {
        super(`parser could not be loaded (${code2})`);
        this.code = code2;
      }
    };
    wasmMatchesPin = (bytes, expectedSha256 = WASM_SHA256) => sha256Hex(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes)) === expectedSha256;
    isModule = (w) => typeof WebAssembly !== "undefined" && w instanceof WebAssembly.Module;
    parserReady = () => PARSER.ready;
    SQL_LIMITS = Object.freeze({ maxBytes: 4 * 1024 * 1024, maxDepth: 1e3, maxTokens: 4e5, maxChunks: 2e4 });
    kindOf = (stmt) => stmt && typeof stmt === "object" ? Object.keys(stmt)[0] : "Unknown";
    isComment = (t) => t.tokenName === "SQL_COMMENT" || t.tokenName === "C_COMMENT";
    META_NAME = /^[a-z!?]{1,12}/;
  }
});

// src/rolelock-src/core/sql/ast.mjs
function strings(list) {
  const out = [];
  for (const item of list ?? []) {
    if (item?.String) out.push(item.String.sval ?? "");
    else if (item?.A_Star) out.push("*");
    else out.push(null);
  }
  return out;
}
function rangeVarName(rv) {
  if (!rv) return null;
  return { schema: rv.schemaname ?? null, name: rv.relname ?? "", alias: rv.alias?.aliasname ?? null };
}
function typeName(tn) {
  if (!tn) return null;
  const parts = strings(tn.names);
  const name = parts[parts.length - 1] ?? "";
  const schema = parts.length > 1 ? parts[parts.length - 2] : null;
  return { schema: schema === "pg_catalog" ? null : schema, name, array: Array.isArray(tn.arrayBounds) && tn.arrayBounds.length > 0, setof: !!tn.setof };
}
function literal(node) {
  let n = node;
  for (let i = 0; i < 4 && n; i++) {
    if (n.TypeCast) {
      n = n.TypeCast.arg;
      continue;
    }
    break;
  }
  const c = n?.A_Const;
  if (!c) return null;
  if (c.isnull) return { kind: "null", value: null };
  if (c.sval) return { kind: "string", value: c.sval.sval ?? "" };
  if (c.ival) return { kind: "number", value: c.ival.ival ?? 0 };
  if (c.fval) return { kind: "number", value: Number(c.fval.fval) };
  if (c.boolval) return { kind: "bool", value: !!c.boolval.boolval };
  if (c.bsval) return { kind: "string", value: c.bsval.bsval ?? "" };
  if ("ival" in c) return { kind: "number", value: 0 };
  if ("boolval" in c) return { kind: "bool", value: false };
  return null;
}
function isCallerId(node, depth = 0) {
  if (!node || depth > 6) return false;
  if (node.TypeCast) return isCallerId(node.TypeCast.arg, depth + 1);
  if (node.FuncCall) {
    const p = funcNameParts(node.FuncCall);
    return p.length === 2 && p[0] === "auth" && p[1] === "uid";
  }
  if (node.SubLink && node.SubLink.subLinkType === "EXPR_SUBLINK") {
    const sel = node.SubLink.subselect?.SelectStmt;
    if (sel && !sel.fromClause && sel.targetList?.length === 1) return isCallerId(sel.targetList[0].ResTarget?.val, depth + 1);
  }
  if (node.A_Expr && node.A_Expr.kind === "AEXPR_OP") {
    const op = strings(node.A_Expr.name)[0];
    if (op === "->>") {
      const l = node.A_Expr.lexpr;
      const lit2 = literal(node.A_Expr.rexpr);
      const fc = l?.FuncCall ? funcNameParts(l.FuncCall) : null;
      return !!(fc && fc[0] === "auth" && fc[1] === "jwt" && lit2?.value === "sub");
    }
  }
  return false;
}
function walk(root, visit, limit = 2e5) {
  const stack = [[root, null]];
  let n = 0;
  while (stack.length) {
    const [cur, parentType] = stack.pop();
    if (++n > limit) return false;
    if (Array.isArray(cur)) {
      for (let i = cur.length - 1; i >= 0; i--) stack.push([cur[i], parentType]);
      continue;
    }
    if (!cur || typeof cur !== "object") continue;
    const keys = Object.keys(cur);
    if (keys.length === 1 && /^[A-Z]/.test(keys[0]) && cur[keys[0]] && typeof cur[keys[0]] === "object") {
      const t = keys[0];
      if (visit(t, cur[t], parentType) === false) continue;
      stack.push([cur[t], t]);
      continue;
    }
    for (let i = keys.length - 1; i >= 0; i--) {
      const v = cur[keys[i]];
      if (v && typeof v === "object") stack.push([v, parentType]);
    }
  }
  return true;
}
function roleNames(list, emptyMeansPublic = true) {
  const out = [];
  for (const r of list ?? []) {
    const rs = r?.RoleSpec;
    if (!rs) continue;
    if (rs.roletype === "ROLESPEC_PUBLIC") out.push("public");
    else if (rs.roletype === "ROLESPEC_CSTRING") out.push(rs.rolename ?? "");
    else if (rs.roletype === "ROLESPEC_CURRENT_USER" || rs.roletype === "ROLESPEC_SESSION_USER" || rs.roletype === "ROLESPEC_CURRENT_ROLE") out.push("postgres");
  }
  if (!out.length && emptyMeansPublic) out.push("public");
  return out;
}
var SEP, tableKey, splitKey, typeOf, funcNameParts;
var init_ast = __esm({
  "src/rolelock-src/core/sql/ast.mjs"() {
    SEP = String.fromCharCode(0);
    tableKey = (schema, name) => `${schema}${SEP}${name}`;
    splitKey = (key) => String(key).split(SEP);
    typeOf = (wrapper) => wrapper && typeof wrapper === "object" && !Array.isArray(wrapper) ? Object.keys(wrapper)[0] : null;
    funcNameParts = (fc) => strings(fc?.funcname).map((s2) => s2 == null ? "" : s2);
  }
});

// src/rolelock-src/core/sql/plpgsql.mjs
function parseStatementText(query2) {
  const r = tryParse(query2);
  if (!r.ok) return { ok: false, code: r.code };
  const stmts = (r.value.stmts ?? []).map((s2) => s2.stmt);
  return { ok: true, value: stmts };
}
function splitAssign(query2) {
  const t = tryScan(query2);
  if (!t.ok) return null;
  let depth = 0;
  for (const tok of t.value) {
    if (tok.text === "(" || tok.text === "[") depth++;
    else if (tok.text === ")" || tok.text === "]") depth--;
    else if (depth === 0 && (tok.text === ":=" || tok.text === "=")) {
      const buf = Buffer.from(query2, "utf8");
      return { lhs: buf.subarray(0, tok.start).toString("utf8").trim(), rhs: buf.subarray(tok.end).toString("utf8").trim() };
    }
  }
  return null;
}
function datumTarget(datums, varno) {
  const d = datums?.[varno ?? 0];
  if (!d) return null;
  if (d.PLpgSQL_recfield) {
    const parent = datums[d.PLpgSQL_recfield.recparentno ?? 0];
    const rec = parent?.PLpgSQL_rec?.refname ?? parent?.PLpgSQL_row?.refname ?? null;
    return { record: rec ? rec.toLowerCase() : null, field: d.PLpgSQL_recfield.fieldname ?? null, variable: null };
  }
  const v = d.PLpgSQL_var ?? d.PLpgSQL_rec ?? d.PLpgSQL_row;
  return v ? { record: null, field: null, variable: (v.refname ?? "").toLowerCase() } : null;
}
function loopTargetNames(target, datums) {
  if (!target || typeof target !== "object") return null;
  const k = Object.keys(target)[0];
  const t = target[k];
  if (k === "PLpgSQL_row") {
    const names = (t?.fields ?? []).map((f) => {
      const byNo = f?.varno != null ? datumTarget(datums, f.varno) : null;
      return String(byNo?.variable || f?.name || "").toLowerCase();
    });
    if (!names.length || names.some((n) => !n || n === "(unnamed row)")) return null;
    return names;
  }
  const name = String(t?.refname ?? "").toLowerCase();
  if (!name || name === "(unnamed row)") return null;
  return [name];
}
function intoNames(target, datums) {
  if (!target || typeof target !== "object") return [];
  const k = Object.keys(target)[0];
  const t = target[k];
  if (k === "PLpgSQL_row") return (t?.fields ?? []).map((f) => String(f?.name ?? "").toLowerCase()).filter(Boolean);
  if (t?.refname) return [String(t.refname).toLowerCase()];
  const d = datumTarget(datums, t?.dno);
  return d?.variable ? [d.variable] : [];
}
function handlerFacts(h) {
  const names = (h?.conditions ?? []).map((c) => String(c?.PLpgSQL_condition?.condname ?? "").toLowerCase());
  const actions = h?.action ?? [];
  const last = actions[actions.length - 1];
  const lastRaise = last?.PLpgSQL_stmt_raise;
  const reraises = !!lastRaise && (LEVELS[lastRaise.elog_level ?? 21] ?? "exception") === "exception";
  return { catchesPlain: !names.length || names.some((n) => CATCHES_PLAIN.has(n)), reraises };
}
function makeSummary() {
  return { statements: [], dynamic: [], assigns: [], declares: [], intos: [], loopVars: [], foriVars: [], vars: [], raises: [], returns: [], exprs: [], unparsed: [], loops: [] };
}
function summariseFunction(fn) {
  const S = makeSummary();
  const datums = fn.datums ?? [];
  S.params = [];
  const condStack = [];
  const loopStack = [];
  let steps = 0;
  const expr = (e, lineno) => {
    const q = exprText(e);
    if (q == null) return null;
    const r = parseExpression(q);
    if (!r.ok) {
      S.unparsed.push({ lineno, code: r.code });
      return null;
    }
    S.exprs.push({ node: r.value, lineno });
    return r.value;
  };
  const sqlStmts = (e, lineno) => {
    const q = exprText(e);
    if (q == null) return [];
    const r = parseStatementText(q);
    if (!r.ok) {
      S.unparsed.push({ lineno, code: r.code });
      return [];
    }
    return r.value;
  };
  const conds = () => condStack.map((c) => ({ ...c }));
  const tryStack = [];
  const swallowedHere = (plain) => tryStack.some((handlers) => handlers.some((h) => (plain ? h.catchesPlain : true) && !h.reraises));
  for (const d of datums) {
    const v = d?.PLpgSQL_var ?? d?.PLpgSQL_rec ?? d?.PLpgSQL_row;
    const name = String(v?.refname ?? "").toLowerCase();
    if (name && name !== "(unnamed row)" && !S.vars.includes(name)) S.vars.push(name);
  }
  for (const d of datums) {
    const v = d?.PLpgSQL_var;
    if (!v?.default_val || !v.refname) continue;
    const lineno = v.lineno ?? 1;
    S.declares.push({ lineno, target: { record: null, field: null, variable: String(v.refname).toLowerCase() }, value: expr(v.default_val, lineno) });
  }
  const loop = () => loopStack.length ? loopStack[loopStack.length - 1] : null;
  const visitList = (list, inherited) => {
    for (const s2 of list ?? []) visit(s2, inherited);
  };
  const withCond = (c, fnBody) => {
    condStack.push(c);
    try {
      fnBody();
    } finally {
      condStack.pop();
    }
  };
  const visit = (wrapper) => {
    if (++steps > 2e4) {
      S.unparsed.push({ lineno: 0, code: "body-too-large" });
      return;
    }
    const kind = wrapper ? Object.keys(wrapper)[0] : null;
    const s2 = kind ? wrapper[kind] : null;
    const lineno = s2?.lineno ?? 0;
    switch (kind) {
      case "PLpgSQL_stmt_block": {
        const handlers = (s2.exceptions?.PLpgSQL_exception_block?.exc_list ?? []).map((h) => handlerFacts(h.PLpgSQL_exception));
        if (handlers.length) tryStack.push(handlers);
        try {
          visitList(s2.body);
        } finally {
          if (handlers.length) tryStack.pop();
        }
        for (const h of s2.exceptions?.PLpgSQL_exception_block?.exc_list ?? []) {
          withCond({ kind: "exception", expr: null, negated: false, lineno }, () => visitList(h.PLpgSQL_exception?.action));
        }
        return;
      }
      case "PLpgSQL_stmt_if": {
        const c = expr(s2.cond, lineno);
        withCond({ kind: "if", expr: c, negated: false, lineno }, () => visitList(s2.then_body));
        const prior = [{ kind: "if", expr: c, negated: true, lineno }];
        for (const el of s2.elsif_list ?? []) {
          const e = el.PLpgSQL_if_elsif;
          const ec = expr(e?.cond, e?.lineno ?? lineno);
          for (const p of prior) condStack.push(p);
          withCond({ kind: "if", expr: ec, negated: false, lineno: e?.lineno ?? lineno }, () => visitList(e?.stmts));
          for (let i = 0; i < prior.length; i++) condStack.pop();
          prior.push({ kind: "if", expr: ec, negated: true, lineno: e?.lineno ?? lineno });
        }
        if (s2.else_body) {
          for (const p of prior) condStack.push(p);
          visitList(s2.else_body);
          for (let i = 0; i < prior.length; i++) condStack.pop();
        }
        return;
      }
      case "PLpgSQL_stmt_case": {
        const t = s2.t_expr ? expr(s2.t_expr, lineno) : null;
        for (const w of s2.case_when_list ?? []) {
          const cw = w.PLpgSQL_case_when;
          const c = expr(cw?.expr, cw?.lineno ?? lineno);
          withCond({ kind: "case", expr: c, subject: t, negated: false, lineno }, () => visitList(cw?.stmts));
        }
        if (s2.have_else) withCond({ kind: "case-else", expr: null, negated: false, lineno }, () => visitList(s2.else_stmts));
        return;
      }
      case "PLpgSQL_stmt_loop":
      case "PLpgSQL_stmt_while":
      case "PLpgSQL_stmt_fori":
      case "PLpgSQL_stmt_foreach_a": {
        const c = s2.cond ? expr(s2.cond, lineno) : null;
        const lower = s2.lower ? expr(s2.lower, lineno) : null;
        const upper = s2.upper ? expr(s2.upper, lineno) : null;
        if (kind === "PLpgSQL_stmt_fori") {
          const name = String(s2.var?.PLpgSQL_var?.refname ?? "").toLowerCase();
          if (name) S.foriVars.push({ lineno, variable: name, nodes: [lower, upper, s2.step ? expr(s2.step, lineno) : null] });
        }
        const over = s2.expr ? expr(s2.expr, lineno) : null;
        if (kind === "PLpgSQL_stmt_foreach_a") {
          const d = datums[s2.varno ?? 0];
          const names = d?.PLpgSQL_recfield ? null : loopTargetNames(d, datums);
          if (!names) S.unparsed.push({ lineno, code: "loop-target-unreadable" });
          else if (over) for (const variable of names) S.loopVars.push({ lineno, variable, nodes: [over] });
        }
        loopStack.push({ kind, lineno, query: null, variable: null });
        withCond({ kind: "loop", expr: c, negated: false, lineno }, () => visitList(s2.body));
        loopStack.pop();
        return;
      }
      case "PLpgSQL_stmt_fors":
      case "PLpgSQL_stmt_forc": {
        const q = sqlStmts(s2.query ?? s2.argquery, lineno);
        const names = s2.var ? loopTargetNames(s2.var, datums) : null;
        if (!names) S.unparsed.push({ lineno, code: "loop-target-unreadable" });
        loopStack.push({ kind, lineno, query: q[0] ?? null, variable: names?.[0] ?? null });
        for (const st of q) S.statements.push({ node: st, lineno, conditions: conds(), loop: loop(), inLoopHeader: true });
        for (const variable of names ?? []) S.loopVars.push({ lineno, variable, nodes: q });
        withCond({ kind: "loop", expr: null, negated: false, lineno }, () => visitList(s2.body));
        loopStack.pop();
        return;
      }
      case "PLpgSQL_stmt_dynfors": {
        S.dynamic.push({ lineno, expr: expr(s2.query, lineno), conditions: conds(), loop: loop(), kind: "dynamic-for" });
        for (const p of s2.params ?? []) expr(p, lineno);
        if (s2.var) S.intos.push({ lineno, names: intoNames(s2.var, datums), nodes: [], dynamic: true });
        loopStack.push({ kind, lineno, query: null, variable: null });
        withCond({ kind: "loop", expr: null, negated: false, lineno }, () => visitList(s2.body));
        loopStack.pop();
        return;
      }
      case "PLpgSQL_stmt_dynexecute":
        S.dynamic.push({ lineno, expr: expr(s2.query, lineno), conditions: conds(), loop: loop(), kind: "execute" });
        for (const p of s2.params ?? []) expr(p, lineno);
        if (s2.into) S.intos.push({ lineno, names: intoNames(s2.target, datums), nodes: [], dynamic: true });
        return;
      case "PLpgSQL_stmt_return_query":
        if (s2.dynquery) S.dynamic.push({ lineno, expr: expr(s2.dynquery, lineno), conditions: conds(), loop: loop(), kind: "return-query-execute" });
        else for (const st of sqlStmts(s2.query, lineno)) S.statements.push({ node: st, lineno, conditions: conds(), loop: loop() });
        return;
      case "PLpgSQL_stmt_open":
        if (s2.dynquery) S.dynamic.push({ lineno, expr: expr(s2.dynquery, lineno), conditions: conds(), loop: loop(), kind: "open-execute" });
        else if (s2.query) for (const st of sqlStmts(s2.query, lineno)) S.statements.push({ node: st, lineno, conditions: conds(), loop: loop() });
        return;
      case "PLpgSQL_stmt_execsql": {
        const q = sqlStmts(s2.sqlstmt, lineno);
        for (const st of q) S.statements.push({ node: st, lineno, conditions: conds(), loop: loop() });
        if (s2.into) S.intos.push({ lineno, names: intoNames(s2.target, datums), nodes: q, dynamic: false });
        return;
      }
      case "PLpgSQL_stmt_perform":
      case "PLpgSQL_stmt_call":
        for (const st of sqlStmts(s2.expr, lineno)) S.statements.push({ node: st, lineno, conditions: conds(), loop: loop() });
        return;
      case "PLpgSQL_stmt_assign": {
        const q = exprText(s2.expr);
        const target = datumTarget(datums, s2.varno);
        const parts = q != null ? splitAssign(q) : null;
        let value2 = null;
        if (parts) {
          const r = parseExpression(parts.rhs);
          if (r.ok) {
            value2 = r.value;
            S.exprs.push({ node: value2, lineno });
          } else S.unparsed.push({ lineno, code: r.code });
        } else S.unparsed.push({ lineno, code: "assign-unreadable" });
        S.assigns.push({ lineno, target, value: value2, conditions: conds() });
        return;
      }
      case "PLpgSQL_stmt_raise": {
        for (const p of s2.params ?? []) expr(p, lineno);
        const level = LEVELS[s2.elog_level ?? 21] ?? "exception";
        const plain = !s2.condname && !(s2.options ?? []).some((o) => o.PLpgSQL_raise_option?.opt_type === 0);
        S.raises.push({ lineno, level, conditions: conds(), ...level === "exception" && swallowedHere(plain) ? { swallowed: true } : {} });
        return;
      }
      case "PLpgSQL_stmt_assert":
        S.raises.push({ lineno, level: "exception", assert: expr(s2.cond, lineno), conditions: conds(), ...swallowedHere(false) ? { swallowed: true } : {} });
        return;
      case "PLpgSQL_stmt_return":
      case "PLpgSQL_stmt_return_next":
        S.returns.push({ lineno, expr: s2.expr ? expr(s2.expr, lineno) : null, retvarno: s2.retvarno ?? null, conditions: conds() });
        return;
      case "PLpgSQL_stmt_exit":
        if (s2.cond) expr(s2.cond, lineno);
        return;
      case "PLpgSQL_stmt_fetch":
        if (s2.target) S.intos.push({ lineno, names: intoNames(s2.target, datums), nodes: [], dynamic: true });
        return;
      case "PLpgSQL_stmt_getdiag":
        for (const it of s2.diag_items ?? []) {
          const d = datumTarget(datums, it?.PLpgSQL_diag_item?.target);
          if (d?.variable) S.intos.push({ lineno, names: [d.variable], nodes: [], dynamic: true });
        }
        return;
      case "PLpgSQL_stmt_close":
      case "PLpgSQL_stmt_commit":
      case "PLpgSQL_stmt_rollback":
        return;
      default:
        S.unparsed.push({ lineno, code: "unknown-plpgsql-statement" });
    }
  };
  const action = fn.action;
  if (action) visit(action);
  return S;
}
function summarisePlpgsql(statementText) {
  const r = tryParsePlpgsql(statementText);
  if (!r.ok) return { ok: false, code: r.code, funcs: [] };
  const funcs = [];
  for (const f of r.value.plpgsql_funcs ?? []) {
    const fn = f.PLpgSQL_function;
    if (!fn) continue;
    if (!fn.action) {
      funcs.push(null);
      continue;
    }
    funcs.push(summariseFunction(fn));
  }
  return { ok: true, funcs };
}
function isFormatCall(node) {
  const fc = node?.FuncCall;
  if (!fc) return null;
  const p = strings(fc.funcname);
  const name = p[p.length - 1];
  return name === "format" && (p.length === 1 || p[0] === "pg_catalog") ? fc : null;
}
function applyFormat(template, args) {
  let out = "";
  let ai = 0;
  for (let i = 0; i < template.length; i++) {
    const c = template[i];
    if (c !== "%") {
      out += c;
      continue;
    }
    const n = template[i + 1];
    i++;
    if (n === "%") out += "%";
    else if (n === "I" || n === "L" || n === "s") {
      if (ai >= args.length) return null;
      const a = args[ai++];
      out += n === "I" ? quoteIdent(a) : n === "L" ? quoteLiteral(a) : a;
    } else return null;
  }
  return out;
}
function templateShape(template) {
  const filled = applyFormatLoose(template);
  if (filled == null) return null;
  const r = tryParse(filled);
  if (!r.ok || (r.value.stmts ?? []).length !== 1) return null;
  const stmt = r.value.stmts[0].stmt;
  return { kind: Object.keys(stmt)[0], stmt };
}
function applyFormatLoose(template) {
  let out = "";
  for (let i = 0; i < template.length; i++) {
    const c = template[i];
    if (c !== "%") {
      out += c;
      continue;
    }
    const n = template[i + 1];
    i++;
    if (n === "%") out += "%";
    else if (n === "I" || n === "s") out += "rc_dynamic_name";
    else if (n === "L") out += "'x'";
    else return null;
  }
  return out;
}
function tableLoopShape(loopInfo) {
  const sel = loopInfo?.query?.SelectStmt;
  if (!sel || !loopInfo.variable) return null;
  const from = sel.fromClause ?? [];
  if (from.length !== 1 || !from[0].RangeVar) return null;
  const rv = from[0].RangeVar;
  const rel = `${rv.schemaname ?? ""}.${rv.relname}`;
  const catalog = { ".pg_tables": ["schemaname", "tablename"], "pg_catalog.pg_tables": ["schemaname", "tablename"], "information_schema.tables": ["table_schema", "table_name"] }[rel];
  if (!catalog) return null;
  const tl = sel.targetList ?? [];
  if (tl.length !== 1) return null;
  const f = strings(tl[0].ResTarget?.val?.ColumnRef?.fields);
  if (f[f.length - 1] !== catalog[1]) return null;
  const w = sel.whereClause?.A_Expr;
  if (!w || w.kind !== "AEXPR_OP" || strings(w.name)[0] !== "=") return null;
  const lf = strings(w.lexpr?.ColumnRef?.fields);
  const lit2 = literal(w.rexpr);
  if (lf[lf.length - 1] !== catalog[0] || lit2?.kind !== "string") return null;
  return { schema: lit2.value, field: catalog[1], variable: loopInfo.variable };
}
function resolveDynamic(dyn) {
  const e = dyn.expr;
  if (!e) return { kind: "unresolved", shape: null };
  const lit2 = literal(e);
  if (lit2?.kind === "string") return { kind: "resolved", sql: [lit2.value] };
  const fc = isFormatCall(e);
  if (fc) {
    const args = fc.args ?? [];
    const tpl = literal(args[0]);
    if (tpl?.kind !== "string") return { kind: "unresolved", shape: null };
    const rest = args.slice(1);
    const values = rest.map(literal);
    if (values.every((v) => v && v.kind !== "null")) {
      const sql = applyFormat(tpl.value, values.map((v) => String(v.value)));
      if (sql != null) return { kind: "resolved", sql: [sql] };
    }
    const loopShape = tableLoopShape(dyn.loop);
    if (loopShape && rest.length === 1 && refersToLoopField(rest[0], loopShape)) {
      return { kind: "table-loop", schema: loopShape.schema, template: tpl.value, shape: templateShape(tpl.value) };
    }
    return { kind: "unresolved", shape: templateShape(tpl.value) };
  }
  return { kind: "unresolved", shape: null };
}
function refersToLoopField(arg, shape) {
  let n = arg;
  const fc = n?.FuncCall;
  if (fc) {
    const p = strings(fc.funcname);
    if (p[p.length - 1] === "quote_ident" && fc.args?.length === 1) n = fc.args[0];
  }
  const f = strings(n?.ColumnRef?.fields);
  return f.length === 2 && f[0] === shape.variable && f[1] === shape.field;
}
var LEVELS, exprText, CATCHES_PLAIN, quoteIdent, quoteLiteral;
var init_plpgsql = __esm({
  "src/rolelock-src/core/sql/plpgsql.mjs"() {
    init_parse();
    init_ast();
    LEVELS = { 21: "exception", 19: "warning", 18: "notice", 17: "info", 15: "log", 14: "debug" };
    exprText = (e) => e?.PLpgSQL_expr?.query ?? null;
    CATCHES_PLAIN = /* @__PURE__ */ new Set(["others", "raise_exception", "plpgsql_error", "p0001", "p0000"]);
    quoteIdent = (s2) => /^[a-z_][a-z0-9_$]{0,62}$/.test(s2) ? s2 : `"${String(s2).replace(/"/g, '""')}"`;
    quoteLiteral = (s2) => `'${String(s2).replace(/'/g, "''")}'`;
  }
});

// src/rolelock-src/core/sql/derive.mjs
function collectRefs(root, opts) {
  const out = { columns: [], calls: [], newOld: [], params: [], writes: [], unresolved: 0, callerCompares: [] };
  const model = opts.model;
  const sp = opts.searchPath ?? ["public", "extensions"];
  let budget = 5e4;
  const relCols = (key) => (model.tables.get(key) ?? model.views.get(key))?.columns ?? null;
  const relComplete = (key) => {
    const r = model.tables.get(key) ?? model.views.get(key);
    return r ? r.columnsComplete !== false : false;
  };
  const resolveCol = (fields2, frames) => {
    const f = fields2.filter((x) => x !== null);
    if (!f.length || f[f.length - 1] === "*") return null;
    if (f.length === 1) {
      const name2 = f[0];
      for (let i = frames.length - 1; i >= 0; i--) {
        const fr = frames[i];
        for (const rel of fr) if (rel.key && relCols(rel.key)?.has(name2)) return { table: rel.key, column: name2 };
        const incomplete = fr.filter((rel) => rel.key && !relComplete(rel.key));
        if (incomplete.length === 1 && fr.length === 1) return { table: incomplete[0].key, column: name2 };
      }
      if (opts.params?.has(name2)) return { param: name2 };
      return null;
    }
    if (f.length === 2) {
      const [a, name2] = f;
      if (opts.trigger && (a === "new" || a === "old")) return { record: a, column: name2 };
      for (let i = frames.length - 1; i >= 0; i--) {
        for (const rel of frames[i]) if (rel.alias === a || rel.key && splitKey(rel.key)[1] === a && !rel.alias) return rel.key ? { table: rel.key, column: name2 } : null;
      }
      if (opts.params?.has(a)) return { param: a, field: name2 };
      const r2 = resolveRelation(model, { schema: null, name: a }, sp);
      return r2 ? { table: r2.key, column: name2 } : null;
    }
    const name = f[f.length - 1];
    const r = resolveRelation(model, { schema: f[f.length - 3], name: f[f.length - 2] }, sp);
    return r ? { table: r.key, column: name } : null;
  };
  const frameOf = (fromList) => {
    const fr = [];
    const add = (item) => {
      if (!item) return;
      if (item.RangeVar) {
        const rv = item.RangeVar;
        const r = resolveRelation(model, { schema: rv.schemaname ?? null, name: rv.relname }, sp);
        fr.push({ alias: rv.alias?.aliasname ?? null, key: r?.key ?? null, name: rv.relname });
      } else if (item.JoinExpr) {
        add(item.JoinExpr.larg);
        add(item.JoinExpr.rarg);
      } else if (item.RangeSubselect) {
        fr.push({ alias: item.RangeSubselect.alias?.aliasname ?? null, key: null });
      } else if (item.RangeFunction) {
        fr.push({ alias: item.RangeFunction.alias?.aliasname ?? null, key: null });
      }
    };
    for (const x of fromList ?? []) add(x);
    return fr;
  };
  const record = (ref, node, frames) => {
    if (opts.onRef) opts.onRef(ref, node);
    if (!ref) {
      out.unresolved++;
      return;
    }
    if (ref.param) out.params.push(ref);
    else if (ref.record) out.newOld.push(ref);
    else out.columns.push({ table: ref.table, column: ref.column });
  };
  const visit = (node, frames, depth) => {
    if (!node || typeof node !== "object") return;
    if (--budget < 0 || depth > 400) {
      out.truncated = true;
      return;
    }
    if (Array.isArray(node)) {
      for (const x of node) visit(x, frames, depth + 1);
      return;
    }
    const keys = Object.keys(node);
    if (keys.length !== 1 || !/^[A-Z]/.test(keys[0])) {
      for (const k of keys) visit(node[k], frames, depth + 1);
      return;
    }
    const type = keys[0];
    const n = node[type];
    switch (type) {
      case "ColumnRef":
        record(resolveCol(strings(n.fields), frames), n, frames);
        return;
      case "ParamRef":
        out.params.push({ index: n.number ?? 0 });
        return;
      case "FuncCall": {
        const p = strings(n.funcname);
        out.calls.push({ schema: p.length > 1 ? p[p.length - 2] : null, name: p[p.length - 1] ?? "", nargs: (n.args ?? []).length });
        visit(n.args, frames, depth + 1);
        visit(n.agg_filter, frames, depth + 1);
        return;
      }
      case "A_Expr": {
        const op = strings(n.name)[0];
        if (n.kind === "AEXPR_OP" && op === "=") {
          const l = n.lexpr, r = n.rexpr;
          const side = isCallerId(r) ? l : isCallerId(l) ? r : null;
          if (side) {
            let s2 = side;
            while (s2?.TypeCast) s2 = s2.TypeCast.arg;
            if (s2?.ColumnRef) {
              const ref = resolveCol(strings(s2.ColumnRef.fields), frames);
              if (ref?.table) out.callerCompares.push({ table: ref.table, column: ref.column, depth: frames.length });
            }
          }
        }
        visit(n.lexpr, frames, depth + 1);
        visit(n.rexpr, frames, depth + 1);
        return;
      }
      case "SelectStmt": {
        if (n.larg || n.rarg) {
          visit(n.larg ? { SelectStmt: n.larg } : null, frames, depth + 1);
          visit(n.rarg ? { SelectStmt: n.rarg } : null, frames, depth + 1);
          return;
        }
        const f2 = [...frames, frameOf(n.fromClause)];
        for (const x of n.fromClause ?? []) visitFromQuals(x, f2, depth);
        visit(n.targetList, f2, depth + 1);
        visit(n.whereClause, f2, depth + 1);
        visit(n.havingClause, f2, depth + 1);
        visit(n.groupClause, f2, depth + 1);
        visit(n.valuesLists, frames, depth + 1);
        visit(n.withClause, frames, depth + 1);
        return;
      }
      case "UpdateStmt": {
        const rv = n.relation;
        const r = resolveRelation(model, { schema: rv?.schemaname ?? null, name: rv?.relname }, sp);
        const fr = [{ alias: rv?.alias?.aliasname ?? null, key: r?.key ?? null }, ...frameOf(n.fromClause)];
        const f2 = [...frames, fr];
        const cols = [];
        for (const t of n.targetList ?? []) {
          const rt = t.ResTarget;
          if (!rt) continue;
          const v = rt.val?.MultiAssignRef ? rt.val.MultiAssignRef.source : rt.val;
          cols.push({ column: rt.name, value: v });
          visit(v, f2, depth + 1);
        }
        out.writes.push({ op: "update", table: r?.key ?? null, tableName: rv?.relname ?? null, columns: cols, where: n.whereClause ?? null });
        visit(n.whereClause, f2, depth + 1);
        visit(n.returningList, f2, depth + 1);
        return;
      }
      case "InsertStmt": {
        const rv = n.relation;
        const r = resolveRelation(model, { schema: rv?.schemaname ?? null, name: rv?.relname }, sp);
        const names = (n.cols ?? []).map((c) => c.ResTarget?.name).filter(Boolean);
        const cols = [];
        const sel = n.selectStmt?.SelectStmt;
        const rows = sel?.valuesLists ?? null;
        if (rows) {
          for (const row of rows) {
            const items = row.List?.items ?? [];
            items.forEach((v, i) => cols.push({ column: names[i] ?? null, value: v }));
          }
        } else if (sel?.targetList) {
          sel.targetList.forEach((t, i) => cols.push({ column: names[i] ?? t.ResTarget?.name ?? null, value: t.ResTarget?.val }));
        }
        const upd = [];
        for (const t of n.onConflictClause?.targetList ?? []) upd.push({ column: t.ResTarget?.name, value: t.ResTarget?.val });
        out.writes.push({ op: n.onConflictClause ? "upsert" : "insert", table: r?.key ?? null, tableName: rv?.relname ?? null, columns: cols, onConflictUpdate: upd, allColumns: names.length === 0 });
        visit(n.selectStmt, frames, depth + 1);
        visit(upd.map((u) => u.value), [...frames, [{ alias: "excluded", key: r?.key ?? null }, { alias: null, key: r?.key ?? null }]], depth + 1);
        return;
      }
      case "DeleteStmt": {
        const rv = n.relation;
        const r = resolveRelation(model, { schema: rv?.schemaname ?? null, name: rv?.relname }, sp);
        out.writes.push({ op: "delete", table: r?.key ?? null, tableName: rv?.relname ?? null, columns: [] });
        visit(n.whereClause, [...frames, [{ alias: rv?.alias?.aliasname ?? null, key: r?.key ?? null }, ...frameOf(n.usingClause)]], depth + 1);
        return;
      }
      case "SubLink":
        visit(n.testexpr, frames, depth + 1);
        visit(n.subselect, frames, depth + 1);
        return;
      default:
        for (const k of Object.keys(n)) visit(n[k], frames, depth + 1);
    }
  };
  const visitFromQuals = (item, frames, depth) => {
    if (item?.JoinExpr) {
      visit(item.JoinExpr.quals, frames, depth + 1);
      visitFromQuals(item.JoinExpr.larg, frames, depth);
      visitFromQuals(item.JoinExpr.rarg, frames, depth);
    } else if (item?.RangeSubselect) visit(item.RangeSubselect.subquery, frames, depth + 1);
  };
  visit(root, opts.frames ?? [], 0);
  return out;
}
var init_derive = __esm({
  "src/rolelock-src/core/sql/derive.mjs"() {
    init_ast();
    init_state();
  }
});

// src/rolelock-src/core/privileged.mjs
var ROLE_COLS, MONEY_COLS, APPROVAL_COLS, STATUS_COLS, PRIV_NAME, isPrivilegedColumn, hasPrivilegedColumn;
var init_privileged = __esm({
  "src/rolelock-src/core/privileged.mjs"() {
    ROLE_COLS = /^(role|roles|user_role|user_roles|app_role|member_role|account_role|user_type|account_type|is_admin|admin|is_super_admin|is_superadmin|super_admin|superadmin|is_superuser|superuser|is_staff|is_moderator|permissions|access_level|permission_level)$/;
    MONEY_COLS = /^(plan|plan_type|plan_id|plan_name|tier|subscription|subscription_[a-z0-9_]{1,40}|is_pro|is_premium|premium|is_paid|has_paid|is_subscribed|is_vip|credit|credits|credit_balance|ai_credits|balance|wallet_balance|tokens_remaining|token_balance|usage_limit|quota|quota_[a-z0-9_]{1,40}|payment_status|paid|trial_ends_at|premium_until|max_[a-z0-9_]{1,40}|credits_[a-z0-9_]{1,40}|[a-z0-9]{1,20}_credits|coins|coin_balance|points_balance|(generations|messages|requests|images|tokens|uses|queries|searches)_(left|remaining)|membership_(tier|level|type|plan)|account_(tier|level)|user_(tier|level)|is_unlimited|has_lifetime_access|lifetime_access)$/;
    APPROVAL_COLS = /^(approved|is_approved|approval_status|verification_status|verified|is_verified|kyc_[a-z0-9_]{1,40})$/;
    STATUS_COLS = /^(status|account_status|user_status|profile_status|member_status)$/;
    PRIV_NAME = (k) => typeof k === "string" && k.length <= 63 && (ROLE_COLS.test(k) || MONEY_COLS.test(k) || APPROVAL_COLS.test(k) || STATUS_COLS.test(k));
    isPrivilegedColumn = (tableKey2, column) => PRIV_NAME(column) || column === "raw_app_meta_data" && (tableKey2 == null || String(tableKey2).endsWith("users"));
    hasPrivilegedColumn = (rel) => !rel || rel.columnsComplete === false || [...rel.columns?.keys?.() ?? []].some((c) => isPrivilegedColumn(rel.key, c));
  }
});

// src/rolelock-src/core/sql/state.mjs
function createModel({ label = "migrations", defaultGrants = true } = {}) {
  const model = {
    label,
    options: { defaultGrants },
    files: [],
    schemas: /* @__PURE__ */ new Map(),
    tables: /* @__PURE__ */ new Map(),
    views: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Map(),
    functions: /* @__PURE__ */ new Map(),
    triggers: /* @__PURE__ */ new Map(),
    defaultPrivileges: /* @__PURE__ */ new Map(),
    roleMemberships: [],
    wouldErrors: [],
    unknownEffects: [],
    // ATTACH / INHERIT / OWNER TO on a relation with a privileged column: the ledger's S4 touch points.
    relationChanges: [],
    unparsed: [],
    meta: [],
    notes: [],
    mixedScript: [],
    seq: 0,
    derived: null
  };
  const base2 = { file: null, line: 0, seq: 0, source: "supabase" };
  for (const s2 of ["public", ...EXTERNAL_SCHEMAS]) {
    model.schemas.set(s2, { name: s2, exposure: s2 === "public" ? "exposed" : s2 === "auth" ? "internal" : "unknown", external: s2 !== "public", where: base2 });
  }
  const ext = (schema, name, cols, rls) => {
    const t = newTable(schema, name, base2, model);
    t.external = true;
    t.columnsComplete = false;
    t.rls.enabled = !!rls;
    for (const c of cols) t.columns.set(c, newColumn(c, { schema: null, name: c === "id" ? "uuid" : "unknown", array: false }, base2));
    model.tables.set(t.key, t);
  };
  ext("auth", "users", ["id", "email", "phone", "role", "raw_user_meta_data", "raw_app_meta_data", "created_at"], true);
  ext("storage", "objects", ["id", "bucket_id", "name", "owner", "owner_id", "metadata", "path_tokens"], true);
  ext("storage", "buckets", ["id", "name", "owner", "public"], true);
  const dp = defaultPrivsFor(model, "public");
  for (const r of SUPABASE_ROLES) {
    const m = /* @__PURE__ */ new Map();
    for (const p of TABLE_PRIVS) m.set(p, { ...base2, source: "default" });
    dp.tables.set(r, m);
    dp.functions.set(r, { ...base2, source: "default" });
  }
  return model;
}
function defaultPrivsFor(model, schema) {
  let d = model.defaultPrivileges.get(schema);
  if (!d) {
    d = { tables: /* @__PURE__ */ new Map(), functions: /* @__PURE__ */ new Map() };
    model.defaultPrivileges.set(schema, d);
  }
  return d;
}
function newTable(schema, name, where2, model) {
  return {
    kind: "table",
    schema,
    name,
    key: tableKey(schema, name),
    external: false,
    columns: /* @__PURE__ */ new Map(),
    columnsComplete: true,
    rls: { enabled: false, forced: false, where: null },
    policies: /* @__PURE__ */ new Map(),
    grants: /* @__PURE__ */ new Map(),
    checks: [],
    // Primary keys, UNIQUE constraints and unique indexes: { kind, name, columns } (Hunt round 3, H3-8). Only rule C
    // reads them, to tell whether a lookup by a user's id can return more than one row. A key that may be gone is
    // removed, never kept.
    keys: [],
    owner: null,
    exposure: model.schemas.get(schema)?.exposure ?? "unknown",
    where: where2
  };
}
function newColumn(name, type, where2) {
  return { name, type, default: null, generated: false, identity: false, notNull: false, checks: [], references: null, where: where2 };
}
function prov(model, ctx, extra) {
  return { file: ctx.file, line: ctx.line, seq: ctx.seq, source: "explicit", conditional: !!ctx.conditional, via: ctx.via ?? null, ...extra };
}
function unknownEffect(model, ctx, code2, detail = {}) {
  model.unknownEffects.push({ file: ctx.file, line: ctx.line, code: code2, kind: detail.kind ?? null, table: detail.table ?? null, via: ctx.via ?? null, conditional: !!ctx.conditional });
}
function wouldError(model, ctx, code2, detail = {}) {
  model.wouldErrors.push({ file: ctx.file, line: ctx.line, code: code2, object: detail.object ?? null, seq: ctx.seq, fileIndex: ctx.fileIndex ?? -1, conditional: !!ctx.conditional });
}
function note(model, ctx, code2, detail) {
  model.notes.push({ file: ctx.file, line: ctx.line, code: code2, detail: detail ?? null });
}
function checkName(model, ctx, name) {
  if (name && isMixedScript(name)) model.mixedScript.push({ file: ctx.file, line: ctx.line });
}
function creationSchema(model, ctx, schema, rv = null) {
  if (isTemp(rv)) return TEMP_SCHEMA;
  if (schema) return schema;
  for (const s2 of ctx.searchPath.path) if (model.schemas.has(s2)) return s2;
  return "public";
}
function resolveRelation(model, { schema, name }, searchPath = DEFAULT_SEARCH_PATH) {
  const look = (s2) => {
    const k = tableKey(s2, name);
    if (model.tables.has(k)) return { kind: "table", key: k, obj: model.tables.get(k) };
    if (model.views.has(k)) return { kind: "view", key: k, obj: model.views.get(k) };
    return null;
  };
  if (schema) return look(schema);
  const temp = look(TEMP_SCHEMA);
  if (temp) return temp;
  for (const s2 of searchPath) {
    const r = look(s2);
    if (r) return r;
  }
  return null;
}
function relationOrNull(model, ctx, rv) {
  const n = rangeVarName(rv);
  if (!n) return null;
  return resolveRelation(model, n, ctx.searchPath.path);
}
function fnKey(schema, name, argTypes) {
  return `${schema}.${name}(${argTypes.join(",")})`;
}
function argTypeLabel(t) {
  if (!t) return "?";
  const alias = { int4: "integer", int: "integer", int8: "bigint", int2: "smallint", bool: "boolean", float8: "double precision", float4: "real", varchar: "character varying", bpchar: "character", timestamptz: "timestamp with time zone" };
  return (alias[t.name] ?? t.name) + (t.array ? "[]" : "");
}
function findFunctions(model, schema, name, searchPath = DEFAULT_SEARCH_PATH) {
  const out = [];
  const schemas = schema ? [schema] : searchPath;
  for (const s2 of schemas) {
    for (const f of model.functions.values()) if (f.schema === s2 && f.name === name) out.push(f);
    if (out.length) break;
  }
  return out;
}
function resolveFunctionObject(model, ctx, owa) {
  const parts = strings(owa?.objname);
  const name = parts[parts.length - 1] ?? "";
  const schema = parts.length > 1 ? parts[parts.length - 2] : null;
  if (owa?.args_unspecified || !owa?.objargs) {
    const c2 = findFunctions(model, schema, name, ctx.searchPath.path);
    return { candidates: c2, schema, name, exact: false };
  }
  const types2 = (owa.objargs ?? []).map((a) => argTypeLabel(typeName(a?.TypeName ?? a)));
  const c = findFunctions(model, schema, name, ctx.searchPath.path).filter((f) => f.argTypes.join(",") === types2.join(","));
  return { candidates: c, schema, name, exact: true, types: types2 };
}
function applyParsedFile(model, parsed, opts = {}) {
  model.files.push(parsed.path);
  for (const u of parsed.unparsed) model.unparsed.push({ ...u, kind: "statement" });
  for (const m of parsed.meta) model.meta.push(m);
  const ctx = { file: parsed.path, line: 0, seq: 0, fileIndex: opts.fileIndex ?? -1, searchPath: { path: [...DEFAULT_SEARCH_PATH] }, bt: parsed.bt, conditional: false, via: null, seed: !!opts.seed };
  for (const stmt of parsed.statements) {
    ctx.line = stmt.line;
    ctx.seq = ++model.seq;
    ctx.stmt = stmt;
    try {
      applyStatement(model, stmt.kind, stmt.node, ctx);
    } catch (e) {
      model.unparsed.push({ path: parsed.path, line: stmt.line, col: 1, code: e instanceof RangeError ? "too-deep" : "model-error", kind: "statement" });
    }
    if (stmt.kind === "TransactionStmt" && stmt.node?.kind === "TRANS_STMT_COMMIT") dropTemp(model, (o) => o.dropOnCommit);
  }
  dropTemp(model, () => true);
}
function dropTemp(model, which) {
  for (const [kind, map] of [["view", model.views], ["table", model.tables]]) {
    for (const [key, obj] of [...map]) if (obj.schema === TEMP_SCHEMA && which(obj)) dropRelation(model, { kind, key, obj });
  }
}
function applyStatement(model, kind, node, ctx) {
  if (CALLS_IN.has(kind)) migrationCalls(model, node, ctx, kind);
  const h = HANDLERS[kind];
  if (h) return h(model, node, ctx);
  if (HARMLESS.has(kind)) return;
  unknownEffect(model, ctx, "unsupported-statement", { kind });
}
function addColumn(model, ctx, t, cd) {
  checkName(model, ctx, cd.colname);
  const type = typeName(cd.typeName);
  const c = newColumn(cd.colname, type, prov(model, ctx));
  bindColumnType(model, ctx, c, cd.typeName);
  for (const k of cd.constraints ?? []) {
    const con = k.Constraint;
    if (con?.contype === "CONSTR_CHECK" && con.raw_expr) {
      const name = con.conname ?? generatedCheckName(t.name, checkRefs(con.raw_expr), t.checks);
      t.checks.push({ name, generated: !con.conname, expr: con.raw_expr, columns: [cd.colname], where: prov(model, ctx) });
    }
  }
  for (const k of cd.constraints ?? []) {
    const con = k.Constraint;
    if (!con) continue;
    if (con.contype === "CONSTR_DEFAULT") c.default = con.raw_expr ?? null;
    else if (con.contype === "CONSTR_GENERATED") {
      c.generated = true;
      c.generatedExpr = con.raw_expr ?? null;
    } else if (con.contype === "CONSTR_IDENTITY") c.identity = true;
    else if (con.contype === "CONSTR_NOTNULL" || con.contype === "CONSTR_PRIMARY") c.notNull = true;
    if (con.contype === "CONSTR_PRIMARY" || con.contype === "CONSTR_UNIQUE") (t.keys ??= []).push({ kind: con.contype === "CONSTR_PRIMARY" ? "primary" : "unique", name: con.conname ?? null, columns: [cd.colname] });
    else if (con.contype === "CONSTR_CHECK" && con.raw_expr) c.checks.push(con.raw_expr);
    else if (con.contype === "CONSTR_FOREIGN") c.references = fkTarget(con);
  }
  if (cd.raw_default) c.default = cd.raw_default;
  t.columns.set(cd.colname, c);
  return c;
}
function fkTarget(con) {
  const r = rangeVarName(con.pktable);
  const cols = strings(con.pk_attrs ?? []);
  return r && cols.length === 1 ? { ...r, column: cols[0] } : r;
}
function addTableConstraint(model, ctx, t, con) {
  if (con.contype === "CONSTR_FOREIGN") {
    const cols2 = strings(con.fk_attrs);
    const c = cols2.length === 1 ? t.columns?.get(cols2[0]) : null;
    if (c && con.pktable) c.references = fkTarget(con);
    return;
  }
  if ((con.contype === "CONSTR_PRIMARY" || con.contype === "CONSTR_UNIQUE") && con.keys?.length) {
    (t.keys ??= []).push({ kind: con.contype === "CONSTR_PRIMARY" ? "primary" : "unique", name: con.conname ?? null, columns: strings(con.keys) });
    return;
  }
  if (con.contype !== "CONSTR_CHECK" || !con.raw_expr) return;
  const cols = /* @__PURE__ */ new Set();
  walk(con.raw_expr, (type, node) => {
    if (type === "ColumnRef") {
      const f = strings(node.fields);
      const name2 = f[f.length - 1];
      if (name2 && t.columns.has(name2)) cols.add(name2);
    }
  });
  const name = con.conname ?? generatedCheckName(t.name, checkRefs(con.raw_expr), t.checks);
  const entry2 = { name, generated: !con.conname, expr: con.raw_expr, columns: [...cols], where: prov(model, ctx) };
  t.checks.push(entry2);
  for (const cn of cols) t.columns.get(cn).checks.push(con.raw_expr);
}
function dropKeysNamed(t, name) {
  if (!t.keys?.length || !name) return;
  const exact = t.keys.filter((k) => k.name === name);
  const gone = exact.length ? exact : t.keys.filter((k) => !k.name && k.kind !== "index" && (/_pkey$/.test(name) && k.kind === "primary" || /_key\d*$/.test(name) && k.kind === "unique"));
  t.keys = t.keys.filter((k) => !gone.includes(k));
}
function checkRefs(expr) {
  const out = /* @__PURE__ */ new Set();
  walk(expr, (type, node) => {
    if (type !== "ColumnRef") return;
    const f = strings(node.fields);
    if (f.length) out.add(f[f.length - 1]);
  });
  return [...out];
}
function makeObjectName(name1, name2, label) {
  let n1 = name1.length;
  let n2 = name2 ? name2.length : 0;
  let overhead = (name2 ? 1 : 0) + (label ? label.length + 1 : 0);
  const avail = NAMEDATALEN - 1 - overhead;
  while (n1 + n2 > avail) {
    if (n1 > n2) n1--;
    else n2--;
  }
  return [name1.slice(0, n1), name2 ? name2.slice(0, n2) : null, label].filter((x) => x != null).join("_");
}
function generatedCheckName(rel, refs, existing) {
  const col = refs.length === 1 ? refs[0] : null;
  const taken = new Set(existing.map((e) => e.name));
  let label = "check";
  for (let pass = 1; ; pass++) {
    const name = makeObjectName(rel, col, label);
    if (!taken.has(name)) return name;
    label = `check${pass}`;
  }
}
function addDomainCheck(dom, con) {
  const name = con.conname ?? generatedCheckName(dom.name, [], dom.checks);
  dom.checks.push({ name, generated: !con.conname, expr: con.raw_expr, columns: [] });
}
function dropChecksOnColumn(t, cn) {
  const gone = (t.checks ?? []).filter((e) => e.columns.includes(cn) || e.expr && checkRefs(e.expr).includes(cn));
  if (!gone.length) return;
  const exprs = new Set(gone.map((e) => e.expr));
  t.checks = t.checks.filter((e) => !gone.includes(e));
  for (const col of t.columns?.values() ?? []) col.checks = col.checks.filter((x) => !exprs.has(x));
}
function descendantsOf(model, key, seen = /* @__PURE__ */ new Set()) {
  const out = [];
  for (const t of model.tables.values()) {
    if (seen.has(t.key) || !(t.parentKeys ?? []).includes(key)) continue;
    seen.add(t.key);
    out.push(t, ...descendantsOf(model, t.key, seen));
  }
  return out;
}
function copyCheckEntries(from, to) {
  for (const e of from.checks ?? []) if (e.columns.every((cn) => to.columns.has(cn))) to.checks.push({ ...e, columns: [...e.columns], copied: true });
}
function checksMatching(list, name) {
  const exact = list.filter((e) => e.name === name);
  if (exact.length) return exact;
  if (!name) return [];
  const guessed = list.filter((e) => e.generated || e.copied);
  const byColumn = guessed.filter((e) => e.columns.some((cn) => String(name).includes(cn)));
  if (byColumn.length) return byColumn;
  return /_check\d*$/.test(String(name)) ? guessed : [];
}
function dropChecksNamed(list, name, columns) {
  const gone = checksMatching(list, name);
  for (const e of gone) {
    list.splice(list.indexOf(e), 1);
    for (const col of columns) col.checks = col.checks.filter((x) => x !== e.expr);
  }
  return gone;
}
function renameCheck(list, from, to, columns) {
  const hit = checksMatching(list, from);
  if (hit.length === 1) {
    hit[0].name = to;
    hit[0].generated = false;
    hit[0].copied = false;
    return;
  }
  dropChecksNamed(list, from, columns);
}
function alterCmd(model, ctx, obj, cmd) {
  const st = cmd.subtype;
  const isView = obj.kind === "view";
  if (AT_EVALUATES.has(st) && cmd.def) migrationCalls(model, cmd.def, ctx, "AlterTableStmt");
  switch (st) {
    case "AT_AddColumn": {
      const cd = cmd.def?.ColumnDef;
      if (!cd || isView) return unknownEffect(model, ctx, "alter-add-column", { kind: st, table: obj.name });
      if (obj.columns.has(cd.colname)) {
        if (!cmd.missing_ok) wouldError(model, ctx, "column-exists", { object: cd.colname });
        return;
      }
      addColumn(model, ctx, obj, cd);
      return;
    }
    case "AT_DropColumn": {
      if (obj.columns.has(cmd.name) && !isView) {
        const deps = columnDependents(model, obj.key, cmd.name);
        if (deps.policies.length || deps.triggers.length) {
          if (cmd.behavior !== "DROP_CASCADE") wouldError(model, ctx, "column-has-dependents", { object: cmd.name });
          dropDependents(model, { policies: deps.policies.map((d) => d.ref), triggers: deps.triggers });
        }
        if (deps.unsure) unknownEffect(model, ctx, "dropped-column-policy-unresolved", { kind: st, table: obj.name });
      }
      if (!obj.columns.delete(cmd.name)) {
        if (!cmd.missing_ok && obj.columnsComplete) wouldError(model, ctx, "column-missing", { object: cmd.name });
      }
      if (obj.keys) obj.keys = obj.keys.filter((k) => !k.columns.includes(cmd.name));
      for (const g of obj.grants?.values() ?? []) for (const e of g.values()) e.columns.delete(cmd.name);
      dropChecksOnColumn(obj, cmd.name);
      return;
    }
    case "AT_AlterColumnType": {
      const c = obj.columns.get(cmd.name);
      if (!c) return obj.columnsComplete ? wouldError(model, ctx, "column-missing", { object: cmd.name }) : void 0;
      c.type = typeName(cmd.def?.ColumnDef?.typeName) ?? c.type;
      bindColumnType(model, ctx, c, cmd.def?.ColumnDef?.typeName);
      c.where = prov(model, ctx);
      return;
    }
    case "AT_ColumnDefault": {
      const c = obj.columns.get(cmd.name);
      if (!c) return obj.columnsComplete ? wouldError(model, ctx, "column-missing", { object: cmd.name }) : void 0;
      c.default = cmd.def ?? null;
      return;
    }
    case "AT_AddConstraint": {
      const con = cmd.def?.Constraint;
      if (con && !isView) addTableConstraint(model, ctx, obj, con);
      return;
    }
    case "AT_DropConstraint": {
      if (isView) return;
      const cols = [...obj.columns.values()];
      const gone = dropChecksNamed(obj.checks, cmd.name, cols);
      dropKeysNamed(obj, cmd.name);
      if (gone.length) {
        const exprs = new Set(gone.map((e) => e.expr));
        for (const d of descendantsOf(model, obj.key)) {
          d.checks = (d.checks ?? []).filter((e) => !(e.copied && exprs.has(e.expr)) && !(e.copied && gone.some((g) => g.name === e.name)));
          for (const col of d.columns?.values() ?? []) col.checks = col.checks.filter((x) => !exprs.has(x));
        }
      }
      const known = new Set(obj.checks.map((e) => e.expr));
      for (const col of cols) if (cmd.name && String(cmd.name).includes(col.name)) col.checks = col.checks.filter((x) => known.has(x));
      return;
    }
    case "AT_EnableRowSecurity":
      obj.rls.enabled = true;
      obj.rls.where = prov(model, ctx);
      return;
    case "AT_DisableRowSecurity":
      obj.rls.enabled = false;
      obj.rls.where = prov(model, ctx);
      return;
    case "AT_ForceRowSecurity":
      obj.rls.forced = true;
      return;
    case "AT_NoForceRowSecurity":
      obj.rls.forced = false;
      return;
    case "AT_EnableTrig":
    case "AT_EnableAlwaysTrig":
    case "AT_EnableReplicaTrig":
    case "AT_DisableTrig": {
      const k = `${obj.key}${SEP}${cmd.name}`;
      const tr = model.triggers.get(k);
      if (!tr) return obj.external ? void 0 : wouldError(model, ctx, "trigger-missing", { object: cmd.name });
      tr.enabled = st !== "AT_DisableTrig" && st !== "AT_EnableReplicaTrig";
      tr.enabledWhere = prov(model, ctx);
      return;
    }
    case "AT_EnableTrigAll":
    case "AT_DisableTrigAll":
    case "AT_EnableTrigUser":
    case "AT_DisableTrigUser":
      for (const tr of model.triggers.values()) {
        if (tr.table !== obj.key) continue;
        tr.enabled = st.startsWith("AT_Enable");
        tr.enabledWhere = prov(model, ctx);
      }
      return;
    case "AT_ChangeOwner": {
      obj.owner = cmd.newowner?.rolename ?? null;
      const api = cmd.newowner?.roletype === "ROLESPEC_PUBLIC" || API_OWNER.has(String(obj.owner ?? ""));
      if (api) unknownEffect(model, ctx, "owner-is-api-role", { kind: st, table: obj.name });
      if (api || hasPrivilegedColumn(obj)) model.relationChanges.push({ file: ctx.file, line: ctx.line, kind: st, table: obj.key, detail: obj.owner, outcome: api ? "unknown-effect:owner-is-api-role" : "cleared:owner-not-api-role" });
      return;
    }
    case "AT_AttachPartition":
    case "AT_AddInherit":
    case "AT_DropInherit": {
      const otherRv = st === "AT_AttachPartition" ? cmd.def?.PartitionCmd?.name : cmd.def?.RangeVar;
      const otherRel = otherRv ? relationOrNull(model, ctx, otherRv) : null;
      const other = otherRel?.obj ?? null;
      const privileged = hasPrivilegedColumn(obj) || hasPrivilegedColumn(other);
      const known = (o) => !!o && model.tables.get(o.key) === o && !o.external && o.columnsComplete !== false && o.columns instanceof Map;
      if (otherRel?.kind === "table" && known(obj) && known(other)) {
        const child = st === "AT_AttachPartition" ? other : obj;
        const parent = st === "AT_AttachPartition" ? obj : other;
        const covers2 = [...parent.columns.keys()].every((c) => child.columns.has(c));
        if (child !== parent && covers2) {
          if (st === "AT_DropInherit") child.parentKeys = (child.parentKeys ?? []).filter((k) => k !== parent.key);
          else if (!(child.parentKeys ?? []).includes(parent.key)) (child.parentKeys ??= []).push(parent.key);
          if (privileged) model.relationChanges.push({ file: ctx.file, line: ctx.line, kind: st, table: obj.key, detail: other.key, outcome: "cleared:hierarchy-modelled" });
          return;
        }
      }
      if (!privileged) return;
      unknownEffect(model, ctx, "relation-change-on-privileged-table", { kind: st, table: obj.name });
      model.relationChanges.push({ file: ctx.file, line: ctx.line, kind: st, table: obj.key, detail: other?.key ?? rangeVarName(otherRv)?.name ?? null, outcome: "unknown-effect:relation-change-on-privileged-table" });
      return;
    }
    case "AT_SetRelOptions":
      applyRelOptions(obj, cmd.def?.List?.items);
      return;
    case "AT_ResetRelOptions":
      for (const o of cmd.def?.List?.items ?? []) {
        const name = o.DefElem?.defname;
        if (name === "security_invoker") obj.securityInvoker = false;
        if (name === "security_barrier") obj.securityBarrier = false;
      }
      return;
    case "AT_EnableRule":
    case "AT_EnableAlwaysRule":
    case "AT_EnableReplicaRule":
    case "AT_DisableRule":
      return unknownEffect(model, ctx, "rule-toggled", { kind: st, table: obj.name });
    default:
      if (HARMLESS_AT.has(st)) return;
      unknownEffect(model, ctx, "unsupported-alter-table", { kind: st, table: obj.name });
  }
}
function applyRelOptions(v, options) {
  for (const o of options ?? []) {
    const d = o.DefElem;
    if (!d) continue;
    const val = d.arg == null ? true : literal(d.arg)?.value ?? d.arg?.String?.sval ?? d.arg?.Boolean?.boolval;
    const truthy = val === true || val === 1 || typeof val === "string" && ["true", "on", "1", "yes"].includes(val.toLowerCase());
    if (d.defname === "security_invoker") v.securityInvoker = truthy;
    if (d.defname === "security_barrier") v.securityBarrier = truthy;
  }
}
function dropRelation(model, rel, depth = 0) {
  const map = rel.kind === "view" ? model.views : model.tables;
  map.delete(rel.key);
  for (const [k, tr] of model.triggers) if (tr.table === rel.key) model.triggers.delete(k);
  if (depth > 32) return;
  for (const v of [...model.views.values()]) {
    if (v.base === rel.key || [...v.columns.values()].some((src) => src?.table === rel.key)) dropRelation(model, { kind: "view", key: v.key, obj: v }, depth + 1);
  }
}
function rekeyRelation(model, oldKey, newKey) {
  for (const tr of model.triggers.values()) {
    if (tr.table !== oldKey) continue;
    model.triggers.delete(tr.key);
    tr.table = newKey;
    tr.key = `${newKey}${SEP}${tr.name}`;
    model.triggers.set(tr.key, tr);
  }
  const t = model.tables.get(newKey);
  for (const p of t?.policies?.values() ?? []) p.table = newKey;
  for (const v of model.views.values()) {
    if (v.base === oldKey) v.base = newKey;
    for (const [k, src] of v.columns) if (src?.table === oldKey) v.columns.set(k, { ...src, table: newKey });
  }
  for (const other of model.tables.values()) if (other.parentKeys) other.parentKeys = other.parentKeys.map((k) => k === oldKey ? newKey : k);
}
function renameField(columnRefNode, newName) {
  const f = columnRefNode.fields;
  if (Array.isArray(f) && f.length) f[f.length - 1] = { String: { sval: newName } };
}
function columnDependents(model, tkey, col) {
  const out = { policies: [], triggers: [], unsure: false };
  const lastIs = (type, node) => type === "ColumnRef" && strings(node.fields).at(-1) === col;
  for (const u of model.tables.values()) {
    for (const p of u.policies.values()) {
      if (!exprMentions(p.using, lastIs) && !exprMentions(p.withCheck, lastIs)) continue;
      const nodes = [];
      for (const k of ["using", "withCheck"]) {
        if (!p[k] || !exprMentions(p[k], lastIs)) continue;
        p[k] = structuredClone(p[k]);
        collectRefs(p[k], {
          model,
          frames: [[{ alias: null, key: u.key }]],
          onRef(ref, node) {
            if (strings(node.fields).at(-1) !== col) return;
            if (ref?.table === tkey && ref.column === col) nodes.push(node);
            else if (!ref) out.unsure = true;
          }
        });
      }
      if (nodes.length) out.policies.push({ ref: { table: u, policy: p }, nodes });
    }
  }
  for (const tr of model.triggers.values()) {
    if (tr.table !== tkey) continue;
    const inWhen = exprMentions(tr.when, (type, node) => {
      if (type !== "ColumnRef") return false;
      const f = strings(node.fields);
      return f.length === 2 && (f[0] === "new" || f[0] === "old") && f[1] === col;
    });
    if (tr.columns.includes(col) || inWhen) out.triggers.push(tr);
  }
  return out;
}
function functionDependents(model, f) {
  const out = { triggers: [], policies: [], unsure: false };
  for (const tr of model.triggers.values()) {
    if (tr.fnKey) {
      if (tr.fnKey === f.key) out.triggers.push(tr);
    } else if (tr.function.name === f.name) {
      const now = findFunctions(model, tr.function.schema, tr.function.name, tr.searchPath ?? DEFAULT_SEARCH_PATH).filter((g) => g.inArgs.length === 0);
      if (now.length === 1 && now[0] === f) out.triggers.push(tr);
    }
  }
  const sameName = [...model.functions.values()].filter((g) => g.name === f.name);
  for (const u of model.tables.values()) {
    for (const p of u.policies.values()) {
      const calls = (type, node) => {
        if (type !== "FuncCall") return false;
        const parts = strings(node.funcname);
        if (parts.at(-1) !== f.name) return false;
        const schema = parts.length > 1 ? parts.at(-2) : null;
        return schema ? schema === f.schema : DEFAULT_SEARCH_PATH.includes(f.schema);
      };
      if (!exprMentions(p.using, calls) && !exprMentions(p.withCheck, calls)) continue;
      if (sameName.length > 1) out.unsure = true;
      else out.policies.push({ table: u, policy: p });
    }
  }
  return out;
}
function dropDependents(model, deps) {
  for (const tr of deps.triggers) model.triggers.delete(tr.key);
  for (const { table, policy } of deps.policies) if (table.policies.get(policy.name) === policy) table.policies.delete(policy.name);
}
function followFunction(model, ctx, deps, old, f) {
  for (const tr of deps.triggers) {
    tr.fnKey = f.key;
    tr.function = { schema: f.schema, name: f.name };
  }
  for (const { policy } of deps.policies) {
    for (const k of ["using", "withCheck"]) {
      if (!policy[k]) continue;
      policy[k] = structuredClone(policy[k]);
      walk(policy[k], (type, node) => {
        if (type !== "FuncCall") return;
        const parts = strings(node.funcname);
        if (parts.at(-1) !== old.name || parts.length > 1 && parts.at(-2) !== old.schema) return;
        node.funcname = [{ String: { sval: f.schema } }, { String: { sval: f.name } }];
      });
    }
  }
  if (deps.unsure) unknownEffect(model, ctx, "moved-function-dependents-unresolved", { kind: "RenameStmt" });
}
function bindColumnType(model, ctx, c, tn) {
  if (!tn) return;
  const parts = strings(tn.names);
  c.typeRef = parts.length ? findType(model, ctx, parts) : null;
}
function moveType(model, ty, schema, name) {
  for (const rel of [...model.tables.values(), ...model.views.values()]) {
    for (const c of rel.columns?.values() ?? []) {
      if (c.typeRef || !c.type?.name || c.type.array) continue;
      if (c.type.name === ty.name && (!c.type.schema || c.type.schema === ty.schema)) c.typeRef = ty;
    }
  }
  model.types.delete(ty.key);
  ty.schema = schema;
  ty.name = name;
  ty.key = tableKey(schema, name);
  model.types.set(ty.key, ty);
}
function findType(model, ctx, parts) {
  const name = parts[parts.length - 1];
  const schema = parts.length > 1 ? parts[parts.length - 2] : null;
  for (const s2 of schema ? [schema] : ctx.searchPath.path) {
    const t = model.types.get(tableKey(s2, name));
    if (t) return t;
  }
  return null;
}
function describeView(model, ctx, v) {
  const sel = v.query?.SelectStmt;
  if (!sel) return;
  const from = sel.fromClause ?? [];
  const simple = from.length === 1 && from[0].RangeVar && !sel.groupClause && !sel.havingClause && !sel.distinctClause && !sel.limitCount && !sel.limitOffset && !sel.withClause && !sel.op?.startsWith?.("SETOP_U") && (sel.op == null || sel.op === "SETOP_NONE");
  if (from.length === 1 && from[0].RangeVar) {
    const base2 = relationOrNull(model, ctx, from[0].RangeVar);
    if (base2) v.base = base2.key;
  }
  let hasAggregate = false;
  for (const rt of sel.targetList ?? []) {
    const r = rt.ResTarget;
    const val = r?.val;
    if (val?.ColumnRef) {
      const f = strings(val.ColumnRef.fields);
      if (f[f.length - 1] === "*") {
        const base2 = v.base ? model.tables.get(v.base) ?? model.views.get(v.base) : null;
        if (base2) for (const cn of base2.columns.keys()) v.columns.set(cn, { table: base2.key, column: cn });
        else v.columnsComplete = false;
      } else {
        const cn = f[f.length - 1];
        v.columns.set(r.name ?? cn, v.base ? { table: v.base, column: cn } : null);
      }
    } else {
      if (val?.FuncCall && val.FuncCall.agg_star) hasAggregate = true;
      if (r?.name) v.columns.set(r.name, null);
      else v.columnsComplete = false;
    }
  }
  v.updatable = !!(simple && v.base && !hasAggregate);
}
function privList(privileges, all) {
  if (!privileges || !privileges.length) return [...all];
  return privileges.map((p) => p.AccessPriv?.priv_name).filter(Boolean).flatMap((p) => p === "all" ? all : [p]);
}
function grantEntry(obj, role, priv) {
  let g = obj.grants.get(role);
  if (!g) obj.grants.set(role, g = /* @__PURE__ */ new Map());
  let e = g.get(priv);
  if (!e) g.set(priv, e = { table: null, columns: /* @__PURE__ */ new Map() });
  return e;
}
function applyDefaultTableGrants(model, ctx, obj) {
  for (const s2 of [obj.schema, "*"]) {
    const dp = model.defaultPrivileges.get(s2);
    if (!dp) continue;
    for (const [role, privs] of dp.tables) {
      for (const [p, pv] of privs) {
        const e = grantEntry(obj, role, p);
        if (!e.table) e.table = { ...pv, appliedAt: prov(model, ctx) };
      }
    }
  }
}
function applyGrant(model, n, ctx) {
  const isGrant = !!n.is_grant;
  if (!isGrant && n.grant_option) return;
  const grantees = roleNames(n.grantees, false);
  const objtype = n.objtype ?? "OBJECT_TABLE";
  if (objtype === "OBJECT_TABLE" || objtype === "OBJECT_VIEW" || objtype === "OBJECT_FOREIGN_TABLE") {
    let targets = [];
    if (n.targtype === "ACL_TARGET_ALL_IN_SCHEMA") {
      for (const o of n.objects ?? []) {
        const s2 = o.String?.sval;
        for (const t of [...model.tables.values(), ...model.views.values()]) if (t.schema === s2 && !t.external) targets.push(t);
      }
    } else {
      for (const o of n.objects ?? []) {
        const rv = o.RangeVar;
        const rel = relationOrNull(model, ctx, rv);
        if (!rel) {
          if (!isExternalSchema(rv?.schemaname ?? "")) wouldError(model, ctx, "relation-missing", { object: rv?.relname });
          if (isGrant && grantees.some((g) => g === "public" || API_ROLES.includes(g))) unknownEffect(model, ctx, "grant-on-unknown-relation", { kind: "GrantStmt", table: rv?.relname });
          continue;
        }
        targets.push(rel.obj);
      }
    }
    for (const priv of n.privileges?.length ? n.privileges : [{ AccessPriv: { priv_name: "all" } }]) {
      const ap = priv.AccessPriv ?? {};
      const cols = strings(ap.cols);
      const names = ap.priv_name === "all" || !ap.priv_name ? cols.length ? COLUMN_PRIVS : TABLE_PRIVS : [ap.priv_name];
      for (const obj of targets) {
        for (const role of grantees) {
          for (const p of names) {
            const e = grantEntry(obj, role, p);
            if (cols.length) {
              for (const c of cols) {
                if (isGrant) e.columns.set(c, prov(model, ctx));
                else e.columns.delete(c);
                if (isGrant && obj.columnsComplete && obj.columns && !obj.columns.has(c)) wouldError(model, ctx, "column-missing", { object: c });
              }
            } else if (isGrant) {
              e.table = prov(model, ctx);
            } else {
              e.table = null;
              e.columns.clear();
              e.revokedAt = prov(model, ctx);
            }
          }
        }
      }
    }
    return;
  }
  if (objtype === "OBJECT_FUNCTION" || objtype === "OBJECT_PROCEDURE" || objtype === "OBJECT_ROUTINE") {
    let fns = [];
    if (n.targtype === "ACL_TARGET_ALL_IN_SCHEMA") {
      for (const o of n.objects ?? []) for (const f of model.functions.values()) if (f.schema === o.String?.sval) fns.push(f);
    } else {
      for (const o of n.objects ?? []) {
        const r = resolveFunctionObject(model, ctx, o.ObjectWithArgs);
        if (!r.candidates.length && !isExternalSchema(r.schema ?? "")) wouldError(model, ctx, "function-missing", { object: r.name });
        if (r.candidates.length > 1 && !r.exact) wouldError(model, ctx, "function-ambiguous", { object: r.name });
        else fns.push(...r.candidates);
      }
    }
    for (const f of fns) {
      for (const role of grantees) {
        if (isGrant) f.execute.set(role, prov(model, ctx));
        else {
          f.execute.delete(role);
          f.executeRevoked.set(role, prov(model, ctx));
        }
      }
    }
    return;
  }
  if (objtype === "OBJECT_SCHEMA") {
    for (const o of n.objects ?? []) {
      const s2 = model.schemas.get(o.String?.sval);
      if (!s2) continue;
      if (!s2.usage) s2.usage = /* @__PURE__ */ new Map();
      for (const role of grantees) {
        if (isGrant) s2.usage.set(role, prov(model, ctx));
        else s2.usage.delete(role);
      }
    }
    return;
  }
}
function hasPrivilege(obj, role, priv, column = null) {
  for (const r of role === "public" ? ["public"] : [role, "public"]) {
    const e = obj?.grants?.get(r)?.get(priv);
    if (!e) continue;
    if (e.table) return { granted: true, via: "table", role: r, where: e.table, source: e.table.source };
    if (column != null && e.columns.has(column)) return { granted: true, via: "column", role: r, where: e.columns.get(column), source: "explicit" };
  }
  return { granted: false, via: null, role: null, where: null, source: null };
}
function canExecute(f, role) {
  for (const r of [role, "public"]) {
    const p = f?.execute?.get(r);
    if (p) return { granted: true, role: r, where: p, source: p.source };
  }
  return { granted: false, role: null, where: null, source: null };
}
function applyFnSet(f, vss, ctx = null) {
  if (!vss) return;
  if (vss.kind === "VAR_RESET_ALL") {
    f.searchPath = null;
    return;
  }
  if (vss.name !== "search_path") return;
  if (vss.kind === "VAR_RESET" || vss.kind === "VAR_SET_DEFAULT") f.searchPath = null;
  else if (vss.kind === "VAR_SET_CURRENT") f.searchPath = ctx?.searchPath?.path?.length ? [...ctx.searchPath.path] : null;
  else {
    const vals = (vss.args ?? []).map((a) => literal(a)?.value ?? strings(a?.ColumnRef?.fields)[0]).filter((v) => typeof v === "string");
    f.searchPath = vals.flatMap((v) => v.split(",")).map((v) => v.trim().replace(/^"|"$/g, "")).filter(Boolean);
  }
}
function defineFunction(model, n, ctx) {
  const parts = strings(n.funcname);
  const name = parts[parts.length - 1] ?? "";
  const schema = creationSchema(model, ctx, parts.length > 1 ? parts[parts.length - 2] : null);
  checkName(model, ctx, name);
  const args = [];
  for (const p of n.parameters ?? []) {
    const fp = p.FunctionParameter;
    if (!fp) continue;
    if (fp.name) checkName(model, ctx, fp.name);
    args.push({ name: fp.name ?? null, type: typeName(fp.argType), mode: fp.mode ?? "FUNC_PARAM_IN", hasDefault: !!fp.defexpr, ...fp.defexpr ? { defexpr: fp.defexpr } : {} });
  }
  const inArgs = args.filter((a) => IN_MODES.has(a.mode));
  const argTypes = inArgs.map((a) => argTypeLabel(a.type));
  const key = fnKey(schema, name, argTypes);
  const existing = model.functions.get(key);
  if (existing && !n.replace) {
    wouldError(model, ctx, "function-exists", { object: key });
    return;
  }
  let language = "sql", securityDefiner = false, bodyText = null, asDef = null, searchPath = null;
  const f = {
    kind: n.is_procedure ? "procedure" : "function",
    key,
    schema,
    name,
    args,
    inArgs,
    argTypes,
    returns: typeName(n.returnType),
    returnsTrigger: false,
    language,
    securityDefiner,
    searchPath,
    bodyText,
    body: null,
    // CREATE OR REPLACE keeps the old privileges; a new function gets PUBLIC plus the schema's default privileges.
    execute: existing ? existing.execute : /* @__PURE__ */ new Map(),
    executeRevoked: existing ? existing.executeRevoked : /* @__PURE__ */ new Map(),
    where: prov(model, ctx),
    firstWhere: existing ? existing.firstWhere : prov(model, ctx)
  };
  for (const o of n.options ?? []) {
    const d = o.DefElem;
    if (!d) continue;
    if (d.defname === "language") f.language = (d.arg?.String?.sval ?? "sql").toLowerCase();
    else if (d.defname === "security") f.securityDefiner = !!d.arg?.Boolean?.boolval;
    else if (d.defname === "set") applyFnSet(f, d.arg?.VariableSetStmt, ctx);
    else if (d.defname === "as") {
      asDef = d;
      const items = strings(d.arg?.List?.items);
      f.bodyText = items.length === 1 ? items[0] : null;
    }
  }
  f.returnsTrigger = f.returns?.name === "trigger" || f.returns?.name === "event_trigger";
  if (!existing) {
    f.execute.set("public", { file: null, line: 0, seq: ctx.seq, source: "pg-default" });
    for (const s2 of [schema, "*"]) {
      const dp = model.defaultPrivileges.get(s2);
      if (!dp) continue;
      if (dp.revokedPublicExecute) f.execute.delete("public");
      for (const [role, pv] of dp.functions) if (!f.execute.has(role)) f.execute.set(role, { ...pv, appliedAt: prov(model, ctx) });
    }
  }
  f.body = readBody(model, ctx, n, f, asDef);
  model.functions.set(key, f);
  if (existing && existing.returnsTrigger !== f.returnsTrigger) note(model, ctx, "function-return-type-changed");
}
function bodyBaseLine(ctx, asLocation) {
  if (!ctx.bt || !ctx.stmt || asLocation == null) return ctx.line;
  const abs = (ctx.stmt.base ?? 0) + asLocation;
  const buf = ctx.bt.buf;
  for (let i = abs; i < Math.min(buf.length, abs + 4096); i++) {
    if (buf[i] === 36 || buf[i] === 39) return ctx.bt.lineOf(i);
  }
  return ctx.line;
}
function readBody(model, ctx, n, f, asDef) {
  const baseLine = bodyBaseLine(ctx, asDef?.location);
  const body = { language: f.language, read: "full", baseLine, sql: [], plpgsql: null, unparsed: [] };
  if (n.sql_body) {
    const list = n.sql_body.List?.items ?? [n.sql_body];
    for (const s2 of list) {
      const k = typeOf(s2);
      if (k === "List") for (const x of s2.List.items ?? []) body.sql.push({ node: x, line: ctx.line });
      else body.sql.push({ node: s2, line: ctx.line });
    }
    return body;
  }
  if (f.bodyText == null) {
    body.read = "none";
    body.unparsed.push({ line: ctx.line, code: "no-body" });
    return body;
  }
  if (f.language === "sql") {
    const r = tryParse(f.bodyText);
    if (!r.ok) {
      body.read = "none";
      body.unparsed.push({ line: baseLine, code: r.code });
      return body;
    }
    for (const s2 of r.value.stmts ?? []) {
      const k = typeOf(s2.stmt);
      const line = baseLine + countNewlines(f.bodyText, s2.stmt_location ?? 0);
      body.sql.push({ node: s2.stmt, line, kind: k });
    }
    return body;
  }
  if (f.language === "plpgsql") {
    const text2 = ctx.stmt?.text ?? ctx.functionText;
    if (!text2) {
      body.read = "none";
      body.unparsed.push({ line: baseLine, code: "body-text-missing" });
      return body;
    }
    const s2 = summarisePlpgsql(text2);
    const sum = s2.ok ? s2.funcs.find(Boolean) : null;
    if (!sum) {
      body.read = "none";
      body.unparsed.push({ line: baseLine, code: s2.code ?? "plpgsql-unreadable" });
      return body;
    }
    lineify(sum, baseLine);
    body.plpgsql = sum;
    for (const u of sum.unparsed) body.unparsed.push({ line: u.line, code: u.code });
    if (sum.unparsed.length) body.read = "partial";
    return body;
  }
  body.read = "none";
  body.unparsed.push({ line: baseLine, code: "language-not-read" });
  return body;
}
function countNewlines(text2, byteOffset) {
  const b = Buffer.from(text2, "utf8").subarray(0, byteOffset);
  let n = 0;
  for (const c of b) if (c === 10) n++;
  return n;
}
function lineify(sum, baseLine) {
  for (const k of ["statements", "dynamic", "assigns", "declares", "intos", "loopVars", "foriVars", "raises", "returns", "exprs", "unparsed"]) {
    for (const x of sum[k] ?? []) x.line = baseLine + Math.max(0, (x.lineno ?? 1) - 1);
  }
}
function migrationCalls(model, n, ctx, kind) {
  let hit = false;
  walk(n, (type, node) => {
    if (hit) return false;
    if (type !== "FuncCall") return;
    const p = strings(node.funcname);
    const fns = findFunctions(model, p.length > 1 ? p[p.length - 2] : null, p[p.length - 1], ctx.searchPath.path);
    if (fns.some((f) => bodyChangesSchema(f, model))) hit = true;
  });
  if (!hit) hit = firesSchemaChange(model, n, ctx, kind);
  if (hit) unknownEffect(model, ctx, "migration-calls-schema-function", { kind });
}
function firesSchemaChange(model, n, ctx, kind) {
  const events = DML_EVENTS[kind];
  if (!events) return false;
  const rels = kind === "TruncateStmt" ? (n.relations ?? []).map((r) => r.RangeVar ?? r) : [n.relation];
  for (const rv of rels) {
    const rel = rv ? relationOrNull(model, ctx, rv) : null;
    if (!rel) continue;
    for (const tr of model.triggers.values()) {
      if (tr.table !== rel.key || !events.some((e) => tr.events?.has?.(e))) continue;
      if (!tr.enabled && !tr.enabledWhere?.conditional) continue;
      const fns = tr.fnKey ? [model.functions.get(tr.fnKey)].filter(Boolean) : findFunctions(model, tr.function?.schema ?? null, tr.function?.name ?? "", tr.searchPath ?? ctx.searchPath.path);
      if (fns.some((f) => bodyChangesSchema(f, model))) return true;
    }
    if (rel.kind === "table" && (kind === "InsertStmt" || kind === "MergeStmt")) {
      const t = rel.obj;
      const exprs = [...[...t.columns?.values() ?? []].flatMap((c) => [c.default, c.generatedExpr]), ...(t.checks ?? []).map((c) => c.expr)].filter(Boolean);
      for (const e of exprs) {
        let hit = false;
        walk(e, (type, node) => {
          if (hit) return false;
          if (type !== "FuncCall") return;
          const p = strings(node.funcname);
          if (findFunctions(model, p.length > 1 ? p[p.length - 2] : null, p[p.length - 1], DEFAULT_SEARCH_PATH).some((f) => bodyChangesSchema(f, model))) hit = true;
        });
        if (hit) return true;
      }
    }
  }
  return false;
}
function bodyChangesSchema(f, model = null, depth = 0, busy = /* @__PURE__ */ new Set()) {
  const b = f?.body;
  if (!b || b.read === "none") return f?.language !== "sql" || !!b;
  if (depth > MAX_CALL_DEPTH || busy.has(f.key)) return true;
  let nodes;
  if (b.plpgsql) {
    if (b.plpgsql.dynamic.length) return true;
    if (b.plpgsql.statements.some((s2) => !DATA_ONLY.has(typeOf(s2.node)))) return true;
    nodes = [...b.plpgsql.statements.map((s2) => s2.node), ...(b.plpgsql.exprs ?? []).map((e) => e.node), ...(b.plpgsql.declares ?? []).map((d) => d.value)];
  } else {
    if (b.sql.some((s2) => !DATA_ONLY.has(typeOf(s2.node)))) return true;
    nodes = b.sql.map((s2) => s2.node);
  }
  if (!model) return false;
  const path4 = f.searchPath ?? DEFAULT_SEARCH_PATH;
  busy.add(f.key);
  try {
    for (const node of nodes) {
      let hit = false;
      const complete = walk(node, (type, x) => {
        if (hit) return false;
        if (type !== "FuncCall") return;
        const p = strings(x.funcname);
        const callees = findFunctions(model, p.length > 1 ? p[p.length - 2] : null, p[p.length - 1], path4);
        if (callees.some((g) => bodyChangesSchema(g, model, depth + 1, busy))) hit = true;
      });
      if (hit || complete === false) return true;
    }
  } finally {
    busy.delete(f.key);
  }
  return false;
}
function applyBlockSummary(model, sum, ctx, baseLine) {
  lineify(sum, baseLine);
  for (const u of sum.unparsed) unknownEffect(model, { ...ctx, line: u.line }, "do-block-partly-unreadable", { kind: u.code });
  for (const e of [...sum.exprs ?? [], ...(sum.declares ?? []).map((d) => ({ node: d.value, line: d.line }))]) if (e.node) migrationCalls(model, e.node, { ...ctx, line: e.line, via: "do-block" }, "DoStmt");
  const items = [
    ...sum.statements.filter((s2) => !s2.inLoopHeader).map((s2) => ({ t: "s", line: s2.line, s: s2 })),
    ...sum.dynamic.map((d) => ({ t: "d", line: d.line, d }))
  ].sort((a, b) => a.line - b.line);
  for (const it of items) {
    const sub = { ...ctx, line: it.line, via: "do-block", conditional: ctx.conditional || (it.s ?? it.d).conditions.length > 0, stmt: null };
    if (it.t === "s") {
      const k = typeOf(it.s.node);
      if (k === "CreateFunctionStmt" || k === "DoStmt") {
        unknownEffect(model, sub, "nested-definition-in-do-block", { kind: k });
        continue;
      }
      applyStatement(model, k, it.s.node[k], sub);
      continue;
    }
    const r = resolveDynamic(it.d);
    if (r.kind === "resolved") {
      for (const sql of r.sql) applySqlText(model, sql, { ...sub, via: "dynamic-sql" });
    } else if (r.kind === "table-loop") {
      const tables = [...model.tables.values()].filter((t) => t.schema === r.schema && !t.external);
      for (const t of tables) {
        const sql = r.template.split("%I").join(`"${t.name.replace(/"/g, '""')}"`);
        if (sql.includes("%")) {
          unknownEffect(model, sub, "dynamic-sql", { kind: r.shape?.kind ?? null });
          break;
        }
        applySqlText(model, sql, { ...sub, via: "dynamic-sql-loop" });
      }
      note(model, sub, "recognised-table-loop", r.shape?.kind ?? null);
    } else if (r.shape && DATA_ONLY.has(r.shape.kind)) {
      note(model, sub, "dynamic-data-statement", r.shape.kind);
    } else {
      unknownEffect(model, sub, "dynamic-sql", { kind: r.shape?.kind ?? null });
    }
  }
}
function applySqlText(model, sql, ctx) {
  const r = tryParse(sql);
  if (!r.ok) return unknownEffect(model, ctx, "dynamic-sql-unparsed", {});
  for (const s2 of r.value.stmts ?? []) {
    const k = typeOf(s2.stmt);
    applyStatement(model, k, s2.stmt[k], { ...ctx, stmt: null });
  }
}
function buildModel(parsedFiles, opts = {}) {
  const model = createModel(opts);
  parsedFiles.forEach((p, i) => applyParsedFile(model, p, { fileIndex: i, seed: !!p.seed }));
  return model;
}
var TABLE_PRIVS, COLUMN_PRIVS, API_ROLES, SUPABASE_ROLES, DEFAULT_SEARCH_PATH, EXTERNAL_SCHEMAS, HARMLESS, HARMLESS_AT, RELATION_CHANGE_AT, API_OWNER, DATA_ONLY, OBJ_RELATION, TEMP_SCHEMA, isTemp, isExternalSchema, IN_MODES, CALLS_IN, HANDLERS, LIKE_CONSTRAINTS, LIKE_DEFAULTS, NAMEDATALEN, AT_EVALUATES, exprMentions, DML_EVENTS, MAX_CALL_DEPTH;
var init_state = __esm({
  "src/rolelock-src/core/sql/state.mjs"() {
    init_ast();
    init_plpgsql();
    init_derive();
    init_parse();
    init_util();
    init_privileged();
    TABLE_PRIVS = ["select", "insert", "update", "delete", "truncate", "references", "trigger", "maintain"];
    COLUMN_PRIVS = ["select", "insert", "update", "references"];
    API_ROLES = ["anon", "authenticated"];
    SUPABASE_ROLES = ["anon", "authenticated", "service_role"];
    DEFAULT_SEARCH_PATH = ["public", "extensions"];
    EXTERNAL_SCHEMAS = ["auth", "storage", "extensions", "realtime", "graphql", "graphql_public", "vault", "net", "cron", "pgsodium", "supabase_functions", "pg_catalog", "information_schema", "pgbouncer"];
    HARMLESS = /* @__PURE__ */ new Set([
      "CommentStmt",
      "IndexStmt",
      "CreateExtensionStmt",
      "AlterExtensionStmt",
      "AlterExtensionContentsStmt",
      "TransactionStmt",
      "CreateSeqStmt",
      "AlterSeqStmt",
      "NotifyStmt",
      "ListenStmt",
      "UnlistenStmt",
      "TruncateStmt",
      "VacuumStmt",
      "ExplainStmt",
      "CopyStmt",
      "LockStmt",
      "CreatePublicationStmt",
      "AlterPublicationStmt",
      "ClusterStmt",
      "ReindexStmt",
      "RefreshMatViewStmt",
      "CreateStatsStmt",
      "AlterStatsStmt",
      "CheckPointStmt",
      "DeallocateStmt",
      "PrepareStmt",
      "DiscardStmt",
      "CreateCastStmt",
      "DefineStmt",
      "CreateOpClassStmt",
      "CreateOpFamilyStmt",
      "AlterOpFamilyStmt",
      "CreateConversionStmt",
      "SecLabelStmt",
      "CreateRoleStmt",
      "DropRoleStmt",
      "CreatedbStmt",
      "DropdbStmt",
      "AlterDatabaseSetStmt",
      "AlterDatabaseStmt",
      "AlterRoleSetStmt",
      "CompositeTypeStmt",
      "CreateRangeStmt",
      "AlterTSDictionaryStmt",
      "AlterTSConfigurationStmt",
      "InsertStmt",
      "UpdateStmt",
      "DeleteStmt",
      "MergeStmt",
      "CreateForeignServerStmt",
      "CreateFdwStmt",
      "CreateUserMappingStmt",
      "ImportForeignSchemaStmt",
      "CreateSubscriptionStmt",
      "AlterSubscriptionStmt",
      "CreateTableSpaceStmt",
      "AlterCollationStmt",
      "ConstraintsSetStmt",
      "CreateAmStmt",
      "CreateTransformStmt",
      "AlterEventTrigStmt"
    ]);
    HARMLESS_AT = /* @__PURE__ */ new Set([
      "AT_AddIndex",
      "AT_AddIndexConstraint",
      "AT_ReAddIndex",
      "AT_SetStatistics",
      "AT_SetStorage",
      "AT_SetCompression",
      "AT_ClusterOn",
      "AT_DropCluster",
      "AT_SetLogged",
      "AT_SetUnLogged",
      "AT_ReplicaIdentity",
      "AT_SetNotNull",
      "AT_DropNotNull",
      "AT_SetIdentity",
      "AT_AddIdentity",
      "AT_DropIdentity",
      "AT_ValidateConstraint",
      "AT_SetTableSpace",
      "AT_DetachPartition",
      "AT_DetachPartitionFinalize",
      "AT_SetAccessMethod",
      "AT_SetAttNotNull",
      "AT_SetExpression",
      "AT_DropExpression",
      "AT_CookedColumnDefault",
      "AT_SetOptions",
      "AT_ResetOptions",
      "AT_AlterConstraint",
      "AT_DropOids"
    ]);
    RELATION_CHANGE_AT = /* @__PURE__ */ new Set(["AT_AttachPartition", "AT_AddInherit", "AT_DropInherit"]);
    API_OWNER = /* @__PURE__ */ new Set(["anon", "authenticated", "public"]);
    DATA_ONLY = /* @__PURE__ */ new Set(["SelectStmt", "InsertStmt", "UpdateStmt", "DeleteStmt", "MergeStmt", "NotifyStmt", "VariableSetStmt", "TruncateStmt", "CommentStmt", "IndexStmt", "VacuumStmt", "RefreshMatViewStmt", "LockStmt", "CopyStmt"]);
    OBJ_RELATION = /* @__PURE__ */ new Set(["OBJECT_TABLE", "OBJECT_VIEW", "OBJECT_MATVIEW", "OBJECT_FOREIGN_TABLE"]);
    TEMP_SCHEMA = "pg_temp";
    isTemp = (rv) => rv?.relpersistence === "t" || rv?.schemaname === TEMP_SCHEMA;
    isExternalSchema = (s2) => EXTERNAL_SCHEMAS.includes(s2);
    IN_MODES = /* @__PURE__ */ new Set([void 0, null, "FUNC_PARAM_IN", "FUNC_PARAM_INOUT", "FUNC_PARAM_VARIADIC", "FUNC_PARAM_DEFAULT"]);
    CALLS_IN = /* @__PURE__ */ new Set(["InsertStmt", "UpdateStmt", "DeleteStmt", "MergeStmt", "CreateTableAsStmt", "IndexStmt", "TruncateStmt"]);
    HANDLERS = {
      // CREATE UNIQUE INDEX on plain columns, with no WHERE, is a key (H3-8). Every other index changes no access.
      IndexStmt(model, n, ctx) {
        if (!n.unique || n.whereClause) return;
        const cols = (n.indexParams ?? []).map((p) => p.IndexElem?.name ?? null);
        if (!cols.length || cols.some((c) => !c)) return;
        const rel = relationOrNull(model, ctx, n.relation);
        if (rel?.kind === "table") (rel.obj.keys ??= []).push({ kind: "index", name: n.idxname ?? null, columns: cols });
      },
      VariableSetStmt(model, n, ctx) {
        if (n.name === "search_path" && (n.kind === "VAR_SET_VALUE" || n.kind == null)) {
          const vals = (n.args ?? []).map((a) => literal(a)?.value ?? strings(a?.ColumnRef?.fields)[0]).filter((v) => typeof v === "string");
          ctx.searchPath.path = vals.flatMap((v) => v.split(",")).map((v) => v.trim().replace(/^"|"$/g, "")).filter((v) => v && v !== "$user");
          if (!ctx.searchPath.path.length) ctx.searchPath.path = ["public"];
        } else if (n.name === "search_path" && (n.kind === "VAR_SET_DEFAULT" || n.kind === "VAR_RESET")) {
          ctx.searchPath.path = [...DEFAULT_SEARCH_PATH];
        } else if (n.name === "role" || n.name === "session_authorization") {
          note(model, ctx, "set-role");
        }
      },
      CreateSchemaStmt(model, n, ctx) {
        const name = n.schemaname ?? n.authrole?.rolename ?? "";
        checkName(model, ctx, name);
        if (model.schemas.has(name)) {
          if (!n.if_not_exists && !model.schemas.get(name).external) wouldError(model, ctx, "schema-exists", { object: name });
          return;
        }
        model.schemas.set(name, { name, exposure: name === "public" ? "exposed" : "unknown", external: false, where: prov(model, ctx) });
        for (const elt of n.schemaElts ?? []) {
          const k = typeOf(elt);
          applyStatement(model, k, elt[k], { ...ctx, searchPath: { path: [name, ...ctx.searchPath.path] } });
        }
      },
      CreateStmt(model, n, ctx) {
        const rv = rangeVarName(n.relation);
        const schema = creationSchema(model, ctx, rv.schema, n.relation);
        const key = tableKey(schema, rv.name);
        checkName(model, ctx, rv.name);
        if (model.tables.has(key) || model.views.has(key)) {
          if (!n.if_not_exists) wouldError(model, ctx, "table-exists", { object: key });
          return;
        }
        if (!model.schemas.has(schema) && schema !== TEMP_SCHEMA) wouldError(model, ctx, "schema-missing", { object: schema });
        const t = newTable(schema, rv.name, prov(model, ctx), model);
        if (n.oncommit === "ONCOMMIT_DROP") t.dropOnCommit = true;
        for (const elt of n.tableElts ?? []) {
          if (elt.ColumnDef) addColumn(model, ctx, t, elt.ColumnDef);
          else if (elt.Constraint) addTableConstraint(model, ctx, t, elt.Constraint);
          else if (elt.TableLikeClause) {
            const src = relationOrNull(model, ctx, elt.TableLikeClause.relation);
            if (src?.obj?.columns) {
              const opts = elt.TableLikeClause.options ?? 0;
              const withChecks = (opts & LIKE_CONSTRAINTS) !== 0;
              const withDefaults = (opts & LIKE_DEFAULTS) !== 0;
              for (const [cn, c] of src.obj.columns) t.columns.set(cn, { ...c, checks: withChecks ? [...c.checks] : [], default: withDefaults ? c.default : null, where: prov(model, ctx) });
              if (withChecks) copyCheckEntries(src.obj, t);
              if (!src.obj.columnsComplete) t.columnsComplete = false;
            } else {
              t.columnsComplete = false;
              note(model, ctx, "like-unknown-table");
            }
          }
        }
        for (const rv2 of n.inhRelations ?? []) {
          const parent = relationOrNull(model, ctx, rv2?.RangeVar ?? rv2);
          if (parent?.kind === "table" && parent.obj?.columns) {
            for (const [cn, c] of parent.obj.columns) if (!t.columns.has(cn)) t.columns.set(cn, { ...c, checks: [...c.checks], where: prov(model, ctx) });
            copyCheckEntries(parent.obj, t);
            if (!parent.obj.columnsComplete) t.columnsComplete = false;
            (t.parentKeys ??= []).push(parent.key);
          } else {
            t.columnsComplete = false;
            const pn = rangeVarName(rv2?.RangeVar ?? rv2);
            if (!isExternalSchema(pn?.schema ?? "")) wouldError(model, ctx, "relation-missing", { object: pn?.name ?? null });
            unknownEffect(model, ctx, "parent-table-unknown", { kind: "CreateStmt", table: rv2.name });
          }
        }
        model.tables.set(key, t);
        applyDefaultTableGrants(model, ctx, t);
      },
      CreateTableAsStmt(model, n, ctx) {
        const rv = rangeVarName(n.into?.rel);
        if (!rv) return unknownEffect(model, ctx, "unsupported-statement", { kind: "CreateTableAsStmt" });
        const schema = creationSchema(model, ctx, rv.schema, n.into.rel);
        const key = tableKey(schema, rv.name);
        if (model.tables.has(key) || model.views.has(key)) {
          if (!n.if_not_exists) wouldError(model, ctx, "table-exists", { object: key });
          return;
        }
        const t = newTable(schema, rv.name, prov(model, ctx), model);
        if (n.into.onCommit === "ONCOMMIT_DROP") t.dropOnCommit = true;
        if (n.objtype === "OBJECT_MATVIEW") t.kind = "matview";
        const sel = n.query?.SelectStmt;
        const from = sel?.fromClause ?? [];
        const single = from.length === 1 && from[0].RangeVar ? from[0].RangeVar : null;
        const src = single ? relationOrNull(model, ctx, single) : null;
        const cols = [];
        let complete = !!sel && !sel.op?.startsWith?.("SETOP_U") && (sel.op == null || sel.op === "SETOP_NONE");
        for (const rt of sel?.targetList ?? []) {
          const r = rt.ResTarget;
          const fields2 = r?.val?.ColumnRef?.fields ?? [];
          const star = fields2.length && fields2[fields2.length - 1]?.A_Star;
          if (star) {
            const qual = strings(fields2.slice(0, -1));
            const matches = src && (!qual.length || qual[qual.length - 1] === (single.alias?.aliasname ?? single.relname));
            if (matches && src.obj?.columns) {
              for (const [cn, c] of src.obj.columns) cols.push({ name: cn, type: c.type, typeRef: c.typeRef ?? null });
              if (src.obj.columnsComplete === false) complete = false;
            } else complete = false;
            continue;
          }
          const f = strings(fields2);
          const name = r?.name ?? (fields2.length ? f[f.length - 1] : null);
          if (!name) {
            cols.push({ name: null, type: null, typeRef: null });
            continue;
          }
          const from0 = !r?.name || fields2.length ? src?.obj?.columns?.get(f[f.length - 1]) ?? null : null;
          cols.push({ name, type: from0?.type ?? null, typeRef: from0?.typeRef ?? null });
        }
        const colNames = strings(n.into?.colNames);
        if (colNames.length && !complete) cols.length = 0;
        else if (colNames.length) {
          colNames.forEach((nm, i) => {
            if (i < cols.length) cols[i] = { ...cols[i], name: nm };
            else complete = false;
          });
        }
        for (const c of cols) {
          if (!c.name) {
            complete = false;
            continue;
          }
          const col = newColumn(c.name, c.type, prov(model, ctx));
          col.typeRef = c.typeRef;
          t.columns.set(c.name, col);
        }
        t.columnsComplete = complete;
        model.tables.set(key, t);
        applyDefaultTableGrants(model, ctx, t);
      },
      AlterTableStmt(model, n, ctx) {
        const rel = relationOrNull(model, ctx, n.relation);
        const rv = rangeVarName(n.relation);
        if (!rel) {
          if (!n.missing_ok && !isExternalSchema(rv.schema ?? "")) wouldError(model, ctx, "relation-missing", { object: rv.name });
          for (const c of n.cmds ?? []) {
            const st = c.AlterTableCmd?.subtype;
            if (st && !HARMLESS_AT.has(st) && st !== "AT_AddConstraint") unknownEffect(model, ctx, "alter-unknown-relation", { kind: st, table: rv.name });
            if (RELATION_CHANGE_AT.has(st) || st === "AT_ChangeOwner") model.relationChanges.push({ file: ctx.file, line: ctx.line, kind: st, table: rv.name, detail: st === "AT_ChangeOwner" ? c.AlterTableCmd?.newowner?.rolename ?? null : null, outcome: "unknown-effect:alter-unknown-relation" });
          }
          return;
        }
        const obj = rel.obj;
        for (const c of n.cmds ?? []) alterCmd(model, ctx, obj, c.AlterTableCmd ?? {});
      },
      CreatePolicyStmt(model, n, ctx) {
        const rel = relationOrNull(model, ctx, n.table);
        const rv = rangeVarName(n.table);
        checkName(model, ctx, n.policy_name);
        if (!rel) {
          if (!isExternalSchema(rv.schema ?? "")) wouldError(model, ctx, "relation-missing", { object: rv.name });
          unknownEffect(model, ctx, "policy-on-unknown-relation", { table: rv.name });
          return;
        }
        const t = rel.obj;
        if (t.policies.has(n.policy_name)) {
          wouldError(model, ctx, "policy-exists", { object: n.policy_name });
          return;
        }
        t.policies.set(n.policy_name, {
          name: n.policy_name,
          table: t.key,
          command: n.cmd_name ?? "all",
          roles: roleNames(n.roles),
          permissive: n.permissive === true,
          using: n.qual ?? null,
          withCheck: n.with_check ?? null,
          where: prov(model, ctx)
        });
      },
      AlterPolicyStmt(model, n, ctx) {
        const rel = relationOrNull(model, ctx, n.table);
        const p = rel?.obj?.policies?.get(n.policy_name);
        if (!p) {
          wouldError(model, ctx, "policy-missing", { object: n.policy_name });
          unknownEffect(model, ctx, "alter-unknown-policy", { table: rangeVarName(n.table)?.name });
          return;
        }
        if (n.roles) p.roles = roleNames(n.roles);
        if (n.qual) p.using = n.qual;
        if (n.with_check) p.withCheck = n.with_check;
        p.where = prov(model, ctx);
      },
      CreateFunctionStmt(model, n, ctx) {
        defineFunction(model, n, ctx);
      },
      // ALTER FUNCTION / TYPE / SCHEMA ... OWNER TO (30 Nov 2026): harmless unless the new owner is an API role, which can
      // then replace or alter the object.
      AlterOwnerStmt(model, n, ctx) {
        const r = n.newowner;
        if (r?.roletype === "ROLESPEC_PUBLIC" || API_OWNER.has(String(r?.rolename ?? ""))) unknownEffect(model, ctx, "owner-is-api-role", { kind: n.objectType ?? "AlterOwnerStmt" });
      },
      AlterFunctionStmt(model, n, ctx) {
        const r = resolveFunctionObject(model, ctx, n.func);
        if (r.candidates.length !== 1) {
          if (!r.candidates.length && !isExternalSchema(r.schema ?? "")) wouldError(model, ctx, "function-missing", { object: r.name });
          unknownEffect(model, ctx, "alter-unknown-function", { kind: "AlterFunctionStmt" });
          return;
        }
        const f = r.candidates[0];
        for (const a of n.actions ?? []) {
          const d = a.DefElem;
          if (d?.defname === "security") f.securityDefiner = !!d.arg?.Boolean?.boolval;
          else if (d?.defname === "set") applyFnSet(f, d.arg?.VariableSetStmt, ctx);
        }
        f.where = prov(model, ctx, { kind: "alter" });
      },
      CreateTrigStmt(model, n, ctx) {
        const rel = relationOrNull(model, ctx, n.relation);
        const rv = rangeVarName(n.relation);
        checkName(model, ctx, n.trigname);
        if (!rel) {
          if (!isExternalSchema(rv.schema ?? "")) wouldError(model, ctx, "relation-missing", { object: rv.name });
          unknownEffect(model, ctx, "trigger-on-unknown-relation", { table: rv.name });
          return;
        }
        const key = `${rel.key}${SEP}${n.trigname}`;
        if (model.triggers.has(key) && !n.replace) {
          wouldError(model, ctx, "trigger-exists", { object: n.trigname });
          return;
        }
        const timingBits = n.timing ?? 0;
        const ev = n.events ?? 0;
        const fparts = strings(n.funcname);
        const bound = findFunctions(model, fparts.length > 1 ? fparts[fparts.length - 2] : null, fparts[fparts.length - 1] ?? "", ctx.searchPath.path).filter((f) => f.inArgs.length === 0);
        model.triggers.set(key, {
          key,
          name: n.trigname,
          table: rel.key,
          timing: timingBits & 64 ? "instead" : timingBits & 2 ? "before" : "after",
          events: new Set([ev & 4 && "insert", ev & 8 && "delete", ev & 16 && "update", ev & 32 && "truncate"].filter(Boolean)),
          columns: strings(n.columns),
          when: n.whenClause ?? null,
          level: n.row ? "row" : "statement",
          function: { schema: fparts.length > 1 ? fparts[fparts.length - 2] : null, name: fparts[fparts.length - 1] ?? "" },
          ...bound.length === 1 ? { fnKey: bound[0].key } : {},
          searchPath: [...ctx.searchPath.path],
          args: strings(n.args),
          enabled: true,
          constraint: !!n.isconstraint,
          where: prov(model, ctx)
        });
      },
      ViewStmt(model, n, ctx) {
        const rv = rangeVarName(n.view);
        const schema = creationSchema(model, ctx, rv.schema, n.view);
        const key = tableKey(schema, rv.name);
        checkName(model, ctx, rv.name);
        if (model.tables.has(key)) return wouldError(model, ctx, "relation-exists", { object: key });
        const existing = model.views.get(key);
        if (existing && !n.replace) return wouldError(model, ctx, "view-exists", { object: key });
        const v = {
          kind: "view",
          schema,
          name: rv.name,
          key,
          query: n.query ?? null,
          securityInvoker: false,
          securityBarrier: false,
          checkOption: n.withCheckOption && n.withCheckOption !== "NO_CHECK_OPTION" ? n.withCheckOption : null,
          updatable: false,
          base: null,
          columns: /* @__PURE__ */ new Map(),
          columnsComplete: true,
          grants: existing ? existing.grants : /* @__PURE__ */ new Map(),
          exposure: model.schemas.get(schema)?.exposure ?? "unknown",
          where: prov(model, ctx)
        };
        applyRelOptions(v, n.options);
        describeView(model, ctx, v);
        model.views.set(key, v);
        if (!existing) applyDefaultTableGrants(model, ctx, v);
      },
      CreateEnumStmt(model, n, ctx) {
        const parts = strings(n.typeName);
        const schema = creationSchema(model, ctx, parts.length > 1 ? parts[parts.length - 2] : null);
        const name = parts[parts.length - 1];
        const key = tableKey(schema, name);
        if (model.types.has(key)) return wouldError(model, ctx, "type-exists", { object: key });
        model.types.set(key, { kind: "enum", schema, name, key, labels: strings(n.vals), checks: [], baseType: null, where: prov(model, ctx) });
      },
      AlterEnumStmt(model, n, ctx) {
        const parts = strings(n.typeName);
        const t = findType(model, ctx, parts);
        if (!t) return wouldError(model, ctx, "type-missing", { object: parts.join(".") });
        if (n.oldVal) {
          const i = t.labels.indexOf(n.oldVal);
          if (i >= 0) t.labels[i] = n.newVal;
        } else if (n.newVal && !t.labels.includes(n.newVal)) t.labels.push(n.newVal);
        t.where = prov(model, ctx);
      },
      CreateDomainStmt(model, n, ctx) {
        const parts = strings(n.domainname);
        const schema = creationSchema(model, ctx, parts.length > 1 ? parts[parts.length - 2] : null);
        const name = parts[parts.length - 1];
        const key = tableKey(schema, name);
        if (model.types.has(key)) return wouldError(model, ctx, "type-exists", { object: key });
        const dom = { kind: "domain", schema, name, key, labels: [], checks: [], baseType: typeName(n.typeName), where: prov(model, ctx) };
        for (const c of (n.constraints ?? []).map((x) => x.Constraint)) if (c?.contype === "CONSTR_CHECK" && c.raw_expr) addDomainCheck(dom, c);
        model.types.set(key, dom);
      },
      // ALTER DOMAIN (Hunt round 3, H3-1). Its CHECKs limit every column of the domain, so ADD and DROP CONSTRAINT are
      // followed. Defaults, NOT NULL and VALIDATE don't change which non-null values are allowed.
      AlterDomainStmt(model, n, ctx) {
        const parts = strings(n.typeName);
        const t = findType(model, ctx, parts);
        if (!t || t.kind !== "domain") {
          const schema = parts.length > 1 ? parts[parts.length - 2] : null;
          if (schema && isExternalSchema(schema)) return;
          if (!(n.subtype === "X" && n.missing_ok)) wouldError(model, ctx, "type-missing", { object: parts.join(".") });
          return unknownEffect(model, ctx, "alter-unknown-domain", { kind: "AlterDomainStmt" });
        }
        if (n.subtype === "C") {
          const con = n.def?.Constraint;
          if (con?.contype === "CONSTR_CHECK" && con.raw_expr) addDomainCheck(t, con);
          return;
        }
        if (n.subtype === "X") {
          if (!dropChecksNamed(t.checks, n.name, []).length && !n.missing_ok) wouldError(model, ctx, "constraint-missing", { object: n.name });
          return;
        }
        if (["T", "N", "O", "V"].includes(n.subtype)) return;
        unknownEffect(model, ctx, "alter-domain-unknown", { kind: `AlterDomainStmt:${n.subtype}` });
      },
      GrantStmt(model, n, ctx) {
        applyGrant(model, n, ctx);
      },
      GrantRoleStmt(model, n, ctx) {
        const grantees = roleNames(n.grantee_roles, false);
        const granted = (n.granted_roles ?? []).map((r) => r.AccessPriv?.priv_name ?? r.RoleSpec?.rolename).filter(Boolean);
        model.roleMemberships.push({ granted, grantees, revoke: !n.is_grant, where: prov(model, ctx) });
        if (n.is_grant && grantees.some((g) => g === "public" || API_ROLES.includes(g))) unknownEffect(model, ctx, "role-granted-to-api-role", { kind: "GrantRoleStmt" });
      },
      AlterRoleStmt(model, n, ctx) {
        const role = n.role?.rolename ?? (n.role?.roletype === "ROLESPEC_PUBLIC" ? "public" : null);
        if (role && (role === "public" || API_ROLES.includes(role))) unknownEffect(model, ctx, "api-role-altered", { kind: "AlterRoleStmt" });
      },
      AlterDefaultPrivilegesStmt(model, n, ctx) {
        let schemas = null, roles = null;
        for (const o of n.options ?? []) {
          const d = o.DefElem;
          if (d?.defname === "schemas") schemas = strings(d.arg?.List?.items);
          if (d?.defname === "roles") roles = roleNames(d.arg?.List?.items, false);
        }
        if (roles && !roles.includes("postgres") && !roles.includes("supabase_admin")) return note(model, ctx, "default-privileges-other-role");
        const a = n.action ?? {};
        const grantees = roleNames(a.grantees, false);
        const privs = privList(a.privileges, a.objtype === "OBJECT_FUNCTION" || a.objtype === "OBJECT_ROUTINE" ? ["execute"] : TABLE_PRIVS);
        for (const s2 of schemas ?? ["*"]) {
          const dp = defaultPrivsFor(model, s2);
          if (a.objtype === "OBJECT_TABLE") {
            for (const g of grantees) {
              let m = dp.tables.get(g);
              if (!m) dp.tables.set(g, m = /* @__PURE__ */ new Map());
              for (const p of privs) {
                if (a.is_grant) m.set(p, prov(model, ctx));
                else if (!a.grant_option) m.delete(p);
              }
            }
          } else if (a.objtype === "OBJECT_FUNCTION" || a.objtype === "OBJECT_ROUTINE") {
            for (const g of grantees) {
              if (a.is_grant) dp.functions.set(g, prov(model, ctx));
              else if (!a.grant_option) {
                dp.functions.delete(g);
                if (g === "public" && !schemas) dp.revokedPublicExecute = prov(model, ctx);
              }
            }
          }
        }
      },
      RenameStmt(model, n, ctx) {
        const t = n.renameType;
        if (t === "OBJECT_TABLE" || t === "OBJECT_VIEW" || t === "OBJECT_MATVIEW") {
          const rel = relationOrNull(model, ctx, n.relation);
          if (!rel) return n.missing_ok ? void 0 : wouldError(model, ctx, "relation-missing", { object: rangeVarName(n.relation)?.name });
          const map = rel.kind === "view" ? model.views : model.tables;
          map.delete(rel.key);
          rel.obj.name = n.newname;
          rel.obj.key = tableKey(rel.obj.schema, n.newname);
          map.set(rel.obj.key, rel.obj);
          rekeyRelation(model, rel.key, rel.obj.key);
          return;
        }
        if (t === "OBJECT_COLUMN") {
          const rel = relationOrNull(model, ctx, n.relation);
          const c = rel?.obj?.columns?.get(n.subname);
          if (!c) return n.missing_ok ? void 0 : wouldError(model, ctx, "column-missing", { object: n.subname });
          const deps = columnDependents(model, rel.key, n.subname);
          if (deps.unsure) unknownEffect(model, ctx, "renamed-column-policy-unresolved", { kind: "RenameStmt", table: rel.obj.name });
          for (const d of deps.policies) for (const node of d.nodes) renameField(node, n.newname);
          for (const tr of deps.triggers) {
            tr.columns = tr.columns.map((x) => x === n.subname ? n.newname : x);
            if (tr.when) {
              tr.when = structuredClone(tr.when);
              walk(tr.when, (type, node) => {
                if (type !== "ColumnRef") return;
                const f = strings(node.fields);
                if (f.length === 2 && (f[0] === "new" || f[0] === "old") && f[1] === n.subname) renameField(node, n.newname);
              });
            }
          }
          for (const chk of rel.obj.checks ?? []) chk.columns = chk.columns.map((x) => x === n.subname ? n.newname : x);
          for (const k of rel.obj.keys ?? []) k.columns = k.columns.map((x) => x === n.subname ? n.newname : x);
          rel.obj.columns.delete(n.subname);
          c.name = n.newname;
          c.where = prov(model, ctx);
          rel.obj.columns.set(n.newname, c);
          for (const g of rel.obj.grants?.values() ?? []) for (const e of g.values()) if (e.columns.has(n.subname)) {
            e.columns.set(n.newname, e.columns.get(n.subname));
            e.columns.delete(n.subname);
          }
          return;
        }
        if (t === "OBJECT_POLICY") {
          const rel = relationOrNull(model, ctx, n.relation);
          const p = rel?.obj?.policies?.get(n.subname);
          if (!p) return wouldError(model, ctx, "policy-missing", { object: n.subname });
          rel.obj.policies.delete(n.subname);
          p.name = n.newname;
          rel.obj.policies.set(n.newname, p);
          return;
        }
        if (t === "OBJECT_TRIGGER") {
          const rel = relationOrNull(model, ctx, n.relation);
          const k = rel ? `${rel.key}${SEP}${n.subname}` : null;
          const tr = k ? model.triggers.get(k) : null;
          if (!tr) return wouldError(model, ctx, "trigger-missing", { object: n.subname });
          model.triggers.delete(k);
          tr.name = n.newname;
          tr.key = `${rel.key}${SEP}${n.newname}`;
          model.triggers.set(tr.key, tr);
          return;
        }
        if (t === "OBJECT_FUNCTION" || t === "OBJECT_PROCEDURE" || t === "OBJECT_ROUTINE") {
          const r = resolveFunctionObject(model, ctx, n.object?.ObjectWithArgs);
          if (r.candidates.length !== 1) return unknownEffect(model, ctx, "rename-unknown-function", { kind: t });
          const f = r.candidates[0];
          const old = { schema: f.schema, name: f.name };
          const deps = functionDependents(model, f);
          model.functions.delete(f.key);
          f.name = n.newname;
          f.key = fnKey(f.schema, f.name, f.argTypes);
          model.functions.set(f.key, f);
          followFunction(model, ctx, deps, old, f);
          return;
        }
        if (t === "OBJECT_SCHEMA") {
          unknownEffect(model, ctx, "schema-renamed", { kind: t });
          return;
        }
        if (t === "OBJECT_TABCONSTRAINT") {
          const rel = relationOrNull(model, ctx, n.relation);
          if (rel?.kind === "table") renameCheck(rel.obj.checks, n.subname, n.newname, [...rel.obj.columns.values()]);
          return;
        }
        if (t === "OBJECT_DOMCONSTRAINT") {
          const dom = findType(model, ctx, strings(n.object?.List?.items ?? n.object?.TypeName?.names));
          if (dom?.kind === "domain") renameCheck(dom.checks, n.subname, n.newname, []);
          else unknownEffect(model, ctx, "unsupported-rename", { kind: t });
          return;
        }
        if (t === "OBJECT_TYPE" || t === "OBJECT_DOMAIN") {
          const parts = strings(n.object?.List?.items ?? n.object?.TypeName?.names);
          const ty = findType(model, ctx, parts);
          if (!ty) {
            if (!n.missing_ok && !isExternalSchema(parts.length > 1 ? parts[parts.length - 2] : "")) wouldError(model, ctx, "type-missing", { object: parts.join(".") });
            return;
          }
          moveType(model, ty, ty.schema, n.newname);
          return;
        }
        if (t === "OBJECT_INDEX" || t === "OBJECT_SEQUENCE") return;
        unknownEffect(model, ctx, "unsupported-rename", { kind: t });
      },
      AlterObjectSchemaStmt(model, n, ctx) {
        if (OBJ_RELATION.has(n.objectType)) {
          const rel = relationOrNull(model, ctx, n.relation);
          if (!rel) return n.missing_ok ? void 0 : wouldError(model, ctx, "relation-missing", { object: rangeVarName(n.relation)?.name });
          const map = rel.kind === "view" ? model.views : model.tables;
          map.delete(rel.key);
          rel.obj.schema = n.newschema;
          rel.obj.key = tableKey(n.newschema, rel.obj.name);
          rel.obj.exposure = model.schemas.get(n.newschema)?.exposure ?? "unknown";
          map.set(rel.obj.key, rel.obj);
          rekeyRelation(model, rel.key, rel.obj.key);
          return;
        }
        if (n.objectType === "OBJECT_FUNCTION" || n.objectType === "OBJECT_PROCEDURE") {
          const r = resolveFunctionObject(model, ctx, n.object?.ObjectWithArgs);
          if (r.candidates.length !== 1) return unknownEffect(model, ctx, "move-unknown-function", { kind: n.objectType });
          const f = r.candidates[0];
          const old = { schema: f.schema, name: f.name };
          const deps = functionDependents(model, f);
          model.functions.delete(f.key);
          f.schema = n.newschema;
          f.key = fnKey(f.schema, f.name, f.argTypes);
          model.functions.set(f.key, f);
          followFunction(model, ctx, deps, old, f);
          return;
        }
        if (n.objectType === "OBJECT_TYPE" || n.objectType === "OBJECT_DOMAIN") {
          const parts = strings(n.object?.List?.items ?? n.object?.TypeName?.names);
          const ty = findType(model, ctx, parts);
          if (!ty) {
            if (!n.missing_ok && !isExternalSchema(parts.length > 1 ? parts[parts.length - 2] : "")) wouldError(model, ctx, "type-missing", { object: parts.join(".") });
            return;
          }
          moveType(model, ty, n.newschema, ty.name);
          return;
        }
        if (n.objectType === "OBJECT_SEQUENCE" || n.objectType === "OBJECT_EXTENSION") return;
        unknownEffect(model, ctx, "unsupported-set-schema", { kind: n.objectType });
      },
      DropStmt(model, n, ctx) {
        const rt = n.removeType;
        for (const o of n.objects ?? []) {
          if (OBJ_RELATION.has(rt)) {
            const parts = strings(o.List?.items);
            const name = parts[parts.length - 1];
            const schema = parts.length > 1 ? parts[parts.length - 2] : null;
            const rel = resolveRelation(model, { schema, name }, ctx.searchPath.path);
            if (!rel) {
              if (!n.missing_ok) wouldError(model, ctx, "relation-missing", { object: name });
              continue;
            }
            const viewDeps = [...model.views.values()].filter((v) => v !== rel.obj && (v.base === rel.key || [...v.columns.values()].some((src) => src?.table === rel.key)));
            if (viewDeps.length && n.behavior !== "DROP_CASCADE") {
              wouldError(model, ctx, "relation-has-dependents", { object: name });
              continue;
            }
            dropRelation(model, rel);
          } else if (rt === "OBJECT_POLICY" || rt === "OBJECT_TRIGGER" || rt === "OBJECT_RULE") {
            const parts = strings(o.List?.items);
            const objName = parts[parts.length - 1];
            const rparts = parts.slice(0, -1);
            const rel = resolveRelation(model, { schema: rparts.length > 1 ? rparts[rparts.length - 2] : null, name: rparts[rparts.length - 1] }, ctx.searchPath.path);
            if (rt === "OBJECT_RULE") {
              if (rel) unknownEffect(model, ctx, "rule-dropped", { table: rel.obj.name });
              continue;
            }
            if (!rel) {
              if (!n.missing_ok) wouldError(model, ctx, "relation-missing", { object: rparts.join(".") });
              continue;
            }
            if (rt === "OBJECT_POLICY") {
              if (!rel.obj.policies?.delete(objName) && !n.missing_ok) wouldError(model, ctx, "policy-missing", { object: objName });
            } else if (!model.triggers.delete(`${rel.key}${SEP}${objName}`) && !n.missing_ok) wouldError(model, ctx, "trigger-missing", { object: objName });
          } else if (rt === "OBJECT_FUNCTION" || rt === "OBJECT_PROCEDURE" || rt === "OBJECT_ROUTINE") {
            const r = resolveFunctionObject(model, ctx, o.ObjectWithArgs);
            if (!r.candidates.length) {
              if (!n.missing_ok && !isExternalSchema(r.schema ?? "")) wouldError(model, ctx, "function-missing", { object: r.name });
              continue;
            }
            if (r.candidates.length > 1 && !r.exact) {
              wouldError(model, ctx, "function-ambiguous", { object: r.name });
              continue;
            }
            for (const f of r.candidates) {
              const deps = functionDependents(model, f);
              if (deps.triggers.length || deps.policies.length) {
                if (n.behavior !== "DROP_CASCADE") wouldError(model, ctx, "function-has-dependents", { object: f.name });
                dropDependents(model, deps);
              }
              if (deps.unsure) unknownEffect(model, ctx, "dropped-function-dependents-unresolved", { kind: "DropStmt" });
              model.functions.delete(f.key);
            }
          } else if (rt === "OBJECT_SCHEMA") {
            const name = o.String?.sval;
            if (!model.schemas.has(name)) {
              if (!n.missing_ok) wouldError(model, ctx, "schema-missing", { object: name });
              continue;
            }
            if (n.behavior === "DROP_CASCADE") {
              for (const t of [...model.tables.values(), ...model.views.values()]) if (t.schema === name) dropRelation(model, { kind: t.kind === "view" ? "view" : "table", key: t.key, obj: t });
              for (const f of [...model.functions.values()]) {
                if (f.schema !== name) continue;
                const deps = functionDependents(model, f);
                if (deps.triggers.length || deps.policies.length) dropDependents(model, deps);
                if (deps.unsure) unknownEffect(model, ctx, "dropped-function-dependents-unresolved", { kind: "DropStmt" });
                model.functions.delete(f.key);
              }
              for (const ty of [...model.types.values()]) {
                if (ty.schema !== name) continue;
                for (const rel of model.tables.values()) for (const [cn, c] of [...rel.columns ?? []]) {
                  if (c.typeRef !== ty) continue;
                  rel.columns.delete(cn);
                  if (rel.keys) rel.keys = rel.keys.filter((k) => !k.columns.includes(cn));
                  dropChecksOnColumn(rel, cn);
                }
                model.types.delete(ty.key);
                ty.dropped = true;
              }
            } else if ([...model.functions.values(), ...model.tables.values(), ...model.views.values(), ...model.types.values()].some((x) => x.schema === name)) {
              wouldError(model, ctx, "schema-not-empty", { object: name });
            }
            model.schemas.delete(name);
          } else if (rt === "OBJECT_TYPE" || rt === "OBJECT_DOMAIN") {
            const parts = strings(o.TypeName?.names ?? o.List?.items);
            const t = findType(model, ctx, parts);
            if (t) {
              const users = [];
              for (const rel of model.tables.values()) for (const [cn, c] of rel.columns ?? []) if (c.typeRef === t || !c.typeRef && !c.type?.array && c.type?.name === t.name && (!c.type.schema || c.type.schema === t.schema)) users.push([rel, cn]);
              if (users.length && n.behavior !== "DROP_CASCADE") wouldError(model, ctx, "type-has-dependents", { object: parts.join(".") });
              for (const [rel, cn] of users) {
                rel.columns.delete(cn);
                if (rel.keys) rel.keys = rel.keys.filter((k) => !k.columns.includes(cn));
                dropChecksOnColumn(rel, cn);
                for (const g of rel.grants?.values() ?? []) for (const e of g.values()) e.columns?.delete?.(cn);
              }
              model.types.delete(t.key);
              t.dropped = true;
            } else if (!n.missing_ok) wouldError(model, ctx, "type-missing", { object: parts.join(".") });
          } else if (rt === "OBJECT_INDEX") {
            const parts = strings(o.List?.items);
            const name = parts[parts.length - 1];
            const all = [...model.tables.values()].flatMap((t) => (t.keys ?? []).filter((k) => k.kind === "index").map((k) => ({ t, k })));
            const exact = all.filter((x) => x.k.name === name);
            for (const { t, k } of exact.length ? exact : all.filter((x) => !x.k.name)) t.keys = t.keys.filter((y) => y !== k);
          } else if (!["OBJECT_INDEX", "OBJECT_SEQUENCE", "OBJECT_EXTENSION", "OBJECT_PUBLICATION", "OBJECT_ROLE", "OBJECT_CAST", "OBJECT_AGGREGATE", "OBJECT_OPERATOR", "OBJECT_COLLATION", "OBJECT_STATISTIC_EXT"].includes(rt)) {
            unknownEffect(model, ctx, "unsupported-drop", { kind: rt });
          }
        }
      },
      RuleStmt(model, n, ctx) {
        unknownEffect(model, ctx, "rule", { kind: "RuleStmt", table: rangeVarName(n.relation)?.name });
      },
      CreateEventTrigStmt(model, n, ctx) {
        unknownEffect(model, ctx, "event-trigger", { kind: "CreateEventTrigStmt" });
      },
      CreatePLangStmt(model, n, ctx) {
        note(model, ctx, "language-created");
      },
      DoStmt(model, n, ctx) {
        const lang = (n.args ?? []).map((a) => a.DefElem).find((d) => d?.defname === "language")?.arg?.String?.sval ?? "plpgsql";
        if (lang !== "plpgsql") return unknownEffect(model, ctx, "do-block-other-language", { kind: "DoStmt" });
        const text2 = ctx.stmt?.text ?? ctx.doText;
        if (!text2) return unknownEffect(model, ctx, "do-block-unreadable", { kind: "DoStmt" });
        const asDef = (n.args ?? []).map((a) => a.DefElem).find((d) => d?.defname === "as");
        const baseLine = bodyBaseLine(ctx, asDef?.location);
        const s2 = summarisePlpgsql(text2);
        if (!s2.ok || !s2.funcs[0]) return unknownEffect(model, ctx, "do-block-unreadable", { kind: "DoStmt" });
        applyBlockSummary(model, s2.funcs[0], ctx, baseLine);
      },
      // EXPLAIN ANALYZE runs the statement (30 Nov 2026, H46-V2); plain EXPLAIN only plans it.
      ExplainStmt(model, n, ctx) {
        const off = (a) => {
          const v = literal(a)?.value ?? a?.String?.sval ?? a?.Boolean?.boolval;
          return v === false || v === 0 || typeof v === "string" && ["false", "off", "0", "no"].includes(v.toLowerCase());
        };
        const analyze = (n.options ?? []).some((o) => o.DefElem?.defname === "analyze" && !off(o.DefElem.arg));
        const k = n.query ? typeOf(n.query) : null;
        if (!analyze || !k) return;
        applyStatement(model, k, n.query[k], ctx);
      },
      SelectStmt(model, n, ctx) {
        if (n.intoClause) {
          const { intoClause, ...query2 } = n;
          migrationCalls(model, query2, ctx, "SelectStmt");
          return HANDLERS.CreateTableAsStmt(model, { into: intoClause, query: { SelectStmt: query2 }, objtype: "OBJECT_TABLE" }, ctx);
        }
        migrationCalls(model, n, ctx, "SelectStmt");
      },
      CallStmt(model, n, ctx) {
        const fc = n.funccall;
        const p = strings(fc?.funcname);
        const fns = findFunctions(model, p.length > 1 ? p[p.length - 2] : null, p[p.length - 1], ctx.searchPath.path);
        if (!fns.length || fns.some((f) => bodyChangesSchema(f, model))) unknownEffect(model, ctx, "migration-calls-procedure", { kind: "CallStmt" });
      }
    };
    LIKE_CONSTRAINTS = 1 << 2;
    LIKE_DEFAULTS = 1 << 3;
    NAMEDATALEN = 64;
    AT_EVALUATES = /* @__PURE__ */ new Set(["AT_AddColumn", "AT_AddConstraint", "AT_AlterColumnType"]);
    exprMentions = (expr, test) => {
      let hit = false;
      if (expr) walk(expr, (type, node) => {
        if (!hit && test(type, node)) hit = true;
      });
      return hit;
    };
    DML_EVENTS = { InsertStmt: ["insert"], UpdateStmt: ["update"], DeleteStmt: ["delete"], MergeStmt: ["insert", "update", "delete"], TruncateStmt: ["truncate"] };
    MAX_CALL_DEPTH = 16;
  }
});

// src/rolelock-src/core/projects.mjs
function sortMigrations(names) {
  return [...names].sort((a, b) => compareBytes(baseName(a), baseName(b)) || compareBytes(a, b));
}
function isMigrationName(file) {
  const name = file.slice(file.lastIndexOf("/") + 1);
  return MIGRATION_NAME.test(name) || LOVABLE_NAME.test(name);
}
var MIGRATION_NAME, LOVABLE_NAME, baseName, PROJECT_DIRS, PROJECT_FILES, DEPLOY_SPELLING, IN_ROOT_SPELLING, CASE_EXPECTED;
var init_projects = __esm({
  "src/rolelock-src/core/projects.mjs"() {
    init_util();
    MIGRATION_NAME = /^([0-9]+)_(.*)\.sql$/;
    LOVABLE_NAME = /^([0-9]{14})-(?:[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})?\.sql$/;
    baseName = (p) => p.slice(p.lastIndexOf("/") + 1);
    PROJECT_DIRS = /* @__PURE__ */ new Set(["migrations", "functions", "schemas"]);
    PROJECT_FILES = /* @__PURE__ */ new Set(["config.toml", "config.jsonc", "config.json", "seed.sql"]);
    DEPLOY_SPELLING = /* @__PURE__ */ new Map([["package.json", "package.json"], ["makefile", "Makefile"], ["gnumakefile", "GNUmakefile"], ["deno.json", "deno.json"], ["deno.jsonc", "deno.jsonc"]]);
    IN_ROOT_SPELLING = /* @__PURE__ */ new Map([["import_map.json", "import_map.json"]]);
    CASE_EXPECTED = /* @__PURE__ */ new Set(["supabase", ...PROJECT_DIRS, ...PROJECT_FILES, ...DEPLOY_SPELLING.values(), ...IN_ROOT_SPELLING.values()]);
  }
});

// node_modules/@babel/parser/lib/index.js
function createPositionWithColumnOffset(position, columnOffset) {
  const {
    line,
    column,
    index
  } = position;
  return new Position(line, column + columnOffset, index + columnOffset);
}
function defineHidden(obj, key, value2) {
  Object.defineProperty(obj, key, {
    enumerable: false,
    configurable: true,
    value: value2
  });
}
function toParseErrorConstructor({
  toMessage,
  code: code2,
  reasonCode,
  syntaxPlugin
}) {
  const hasMissingPlugin = reasonCode === "MissingPlugin" || reasonCode === "MissingOneOfPlugins";
  return function constructor(loc, pos, details) {
    const error = new SyntaxError();
    error.code = code2;
    error.reasonCode = reasonCode;
    error.loc = loc;
    error.pos = pos;
    error.syntaxPlugin = syntaxPlugin;
    if (hasMissingPlugin) {
      error.missingPlugin = details.missingPlugin;
    }
    defineHidden(error, "clone", function clone(overrides = {}) {
      const {
        line,
        column,
        index = pos
      } = overrides.loc ?? loc;
      return constructor(new Position(line, column), index, {
        ...details,
        ...overrides.details
      });
    });
    defineHidden(error, "details", details);
    Object.defineProperty(error, "message", {
      configurable: true,
      get() {
        const message = `${toMessage(details)} (${loc.line}:${loc.column})`;
        this.message = message;
        return message;
      },
      set(value2) {
        Object.defineProperty(this, "message", {
          value: value2,
          writable: true
        });
      }
    });
    return error;
  };
}
function ParseErrorEnum(argument, syntaxPlugin) {
  if (Array.isArray(argument)) {
    return (parseErrorTemplates) => ParseErrorEnum(parseErrorTemplates, argument[0]);
  }
  const ParseErrorConstructors = {};
  for (const reasonCode of Object.keys(argument)) {
    const template = argument[reasonCode];
    const {
      message,
      ...rest
    } = typeof template === "string" ? {
      message: () => template
    } : typeof template === "function" ? {
      message: template
    } : template;
    const toMessage = typeof message === "string" ? () => message : message;
    ParseErrorConstructors[reasonCode] = toParseErrorConstructor({
      code: "BABEL_PARSER_SYNTAX_ERROR",
      reasonCode,
      toMessage,
      ...syntaxPlugin ? {
        syntaxPlugin
      } : {},
      ...rest
    });
  }
  return ParseErrorConstructors;
}
function createDefaultOptions() {
  return {
    sourceType: "script",
    sourceFilename: void 0,
    startIndex: 0,
    startColumn: 0,
    startLine: 1,
    allowAwaitOutsideFunction: false,
    allowReturnOutsideFunction: false,
    allowNewTargetOutsideFunction: false,
    allowImportExportEverywhere: false,
    allowSuperOutsideMethod: false,
    allowUndeclaredExports: false,
    allowYieldOutsideFunction: false,
    plugins: [],
    strictMode: void 0,
    ranges: false,
    locations: true,
    tokens: false,
    createImportExpressions: true,
    createParenthesizedExpressions: false,
    errorRecovery: false,
    attachComment: true,
    annexB: true
  };
}
function getOptions(opts) {
  const options = createDefaultOptions();
  if (opts == null) {
    return options;
  }
  if (opts.annexB != null && opts.annexB !== false) {
    throw new Error("The `annexB` option can only be set to `false`.");
  }
  for (const key of Object.keys(options)) {
    if (opts[key] != null) options[key] = opts[key];
  }
  if (options.startLine === 1) {
    if (opts.startIndex == null && options.startColumn > 0) {
      options.startIndex = options.startColumn;
    } else if (opts.startColumn == null && options.startIndex > 0) {
      options.startColumn = options.startIndex;
    }
  } else if (opts.startColumn == null || opts.startIndex == null) {
    throw new Error("With a `startLine > 1` you must also specify `startIndex` and `startColumn`.");
  }
  if (options.sourceType === "commonjs") {
    if (opts.allowAwaitOutsideFunction != null) {
      throw new Error("The `allowAwaitOutsideFunction` option cannot be used with `sourceType: 'commonjs'`.");
    }
    if (opts.allowReturnOutsideFunction != null) {
      throw new Error("`sourceType: 'commonjs'` implies `allowReturnOutsideFunction: true`, please remove the `allowReturnOutsideFunction` option or use `sourceType: 'script'`.");
    }
    if (opts.allowNewTargetOutsideFunction != null) {
      throw new Error("`sourceType: 'commonjs'` implies `allowNewTargetOutsideFunction: true`, please remove the `allowNewTargetOutsideFunction` option or use `sourceType: 'script'`.");
    }
  }
  return options;
}
function toESTreeLocation(node) {
  if (node.loc) {
    const {
      start,
      end
    } = node.loc;
    node.loc.start = new Position(start.line, start.column);
    node.loc.end = new Position(end.line, end.column);
  }
  return node;
}
function createKeyword(name, options = {}) {
  options.keyword = name;
  const token = createToken(name, options);
  keywords$1.set(name, token);
  return token;
}
function createBinop(name, binop) {
  return createToken(name, {
    beforeExpr,
    binop
  });
}
function createToken(name, options = {}) {
  ++tokenTypeCounter;
  tokenLabels.push(name);
  tokenBinops.push(options.binop ?? -1);
  tokenBeforeExprs.push(options.beforeExpr ?? false);
  tokenStartsExprs.push(options.startsExpr ?? false);
  tokenPrefixes.push(options.prefix ?? false);
  tokenTypes.push(new ExportedTokenType(name, options));
  return tokenTypeCounter;
}
function createKeywordLike(name, options = {}) {
  ++tokenTypeCounter;
  keywords$1.set(name, tokenTypeCounter);
  tokenLabels.push(name);
  tokenBinops.push(options.binop ?? -1);
  tokenBeforeExprs.push(options.beforeExpr ?? false);
  tokenStartsExprs.push(options.startsExpr ?? false);
  tokenPrefixes.push(options.prefix ?? false);
  tokenTypes.push(new ExportedTokenType("name", options));
  return tokenTypeCounter;
}
function tokenIsIdentifier(token) {
  return token >= 89 && token <= 132;
}
function tokenKeywordOrIdentifierIsKeyword(token) {
  return token <= 88;
}
function tokenIsKeywordOrIdentifier(token) {
  return token >= 54 && token <= 132;
}
function tokenIsLiteralPropertyName(token) {
  return token >= 54 && token <= 135;
}
function tokenComesBeforeExpression(token) {
  return tokenBeforeExprs[token];
}
function tokenCanStartExpression(token) {
  return tokenStartsExprs[token];
}
function tokenIsAssignment(token) {
  return token >= 25 && token <= 29;
}
function tokenIsFlowInterfaceOrTypeOrOpaque(token) {
  return token >= 128 && token <= 130;
}
function tokenIsLoop(token) {
  return token >= 86 && token <= 88;
}
function tokenIsKeyword(token) {
  return token >= 54 && token <= 88;
}
function tokenIsOperator(token) {
  return token >= 35 && token <= 55;
}
function tokenIsPostfix(token) {
  return token === 30;
}
function tokenIsPrefix(token) {
  return tokenPrefixes[token];
}
function tokenIsTSTypeOperator(token) {
  return token >= 120 && token <= 122;
}
function tokenIsTSDeclarationStart(token) {
  return token >= 123 && token <= 129;
}
function tokenLabelName(token) {
  return tokenLabels[token];
}
function tokenOperatorPrecedence(token) {
  return tokenBinops[token];
}
function tokenIsRightAssociative(token) {
  return token === 53;
}
function tokenIsTemplate(token) {
  return token >= 20 && token <= 21;
}
function getExportedToken(token) {
  return tokenTypes[token];
}
function isInSupplementarySet(code2, set) {
  let pos = 65536;
  for (let i = 0, length = set.length; i < length; i += 2) {
    pos += set[i];
    if (pos > code2) return false;
    pos += set[i + 1];
    if (pos >= code2) return true;
  }
  return false;
}
function isIdentifierStart(code2) {
  if (code2 < 65) return code2 === 36;
  if (code2 <= 90) return true;
  if (code2 < 97) return code2 === 95;
  if (code2 <= 122) return true;
  if (code2 <= 65535) {
    return code2 >= 170 && bmpIdentifierStart.test(String.fromCharCode(code2));
  }
  return !isNaN(code2) && code2 <= 1114111 && (bmpIdentifierStart.test(String.fromCodePoint(code2)) || isInSupplementarySet(code2, supplementaryIdentifierStartCodes));
}
function isIdentifierChar(code2) {
  if (code2 < 48) return code2 === 36;
  if (code2 < 58) return true;
  if (code2 < 65) return false;
  if (code2 <= 90) return true;
  if (code2 < 97) return code2 === 95;
  if (code2 <= 122) return true;
  if (code2 <= 65535) {
    return code2 >= 170 && bmpIdentifier.test(String.fromCharCode(code2));
  }
  return !isNaN(code2) && code2 <= 1114111 && (bmpIdentifier.test(String.fromCodePoint(code2)) || isInSupplementarySet(code2, supplementaryIdentifierStartCodes) || isInSupplementarySet(code2, supplementaryIdentifierCodes));
}
function isReservedWord(word, inModule) {
  return inModule && word === "await" || word === "enum";
}
function isStrictReservedWord(word, inModule) {
  return isReservedWord(word, inModule) || reservedWordsStrictSet.has(word);
}
function isStrictBindOnlyReservedWord(word) {
  return reservedWordsStrictBindSet.has(word);
}
function isStrictBindReservedWord(word, inModule) {
  return isStrictReservedWord(word, inModule) || isStrictBindOnlyReservedWord(word);
}
function isKeyword(word) {
  return keywords.has(word);
}
function isIteratorStart(current, next, next2) {
  return current === 64 && next === 64 && isIdentifierStart(next2);
}
function canBeReservedWord(word) {
  return reservedWordLikeSet.has(word);
}
function isEsModuleType(bodyElement) {
  return bodyElement.type === "DeclareExportAllDeclaration" || bodyElement.type === "DeclareExportDeclaration" && (!bodyElement.declaration || bodyElement.declaration.type !== "TypeAlias" && bodyElement.declaration.type !== "InterfaceDeclaration");
}
function hasTypeImportKind(node) {
  return node.importKind === "type" || node.importKind === "typeof";
}
function partition(list, test) {
  const list1 = [];
  const list2 = [];
  for (let i = 0; i < list.length; i++) {
    (test(list[i], i, list) ? list1 : list2).push(list[i]);
  }
  return [list1, list2];
}
function isNewLine(code2) {
  switch (code2) {
    case 10:
    case 13:
    case 8232:
    case 8233:
      return true;
    default:
      return false;
  }
}
function hasNewLine(input, start, end) {
  for (let i = start; i < end; i++) {
    if (isNewLine(input.charCodeAt(i))) {
      return true;
    }
  }
  return false;
}
function isWhitespace(code2) {
  switch (code2) {
    case 9:
    case 11:
    case 12:
    case 32:
    case 160:
    case 5760:
    case 8192:
    case 8193:
    case 8194:
    case 8195:
    case 8196:
    case 8197:
    case 8198:
    case 8199:
    case 8200:
    case 8201:
    case 8202:
    case 8239:
    case 8287:
    case 12288:
    case 65279:
      return true;
    default:
      return false;
  }
}
function isFragment(object) {
  return object ? object.type === "JSXOpeningFragment" || object.type === "JSXClosingFragment" : false;
}
function getQualifiedJSXName(object) {
  if (object.type === "JSXIdentifier") {
    return object.name;
  }
  if (object.type === "JSXNamespacedName") {
    return object.namespace.name + ":" + object.name.name;
  }
  if (object.type === "JSXMemberExpression") {
    return getQualifiedJSXName(object.object) + "." + getQualifiedJSXName(object.property);
  }
  throw new Error("Node had unexpected type: " + object.type);
}
function setTrailingComments(node, comments) {
  if (node.trailingComments === void 0) {
    node.trailingComments = comments;
  } else {
    node.trailingComments.unshift(...comments);
  }
}
function setLeadingComments(node, comments) {
  if (node.leadingComments === void 0) {
    node.leadingComments = comments;
  } else {
    node.leadingComments.unshift(...comments);
  }
}
function setInnerComments(node, comments) {
  if (node.innerComments === void 0) {
    node.innerComments = comments;
  } else {
    node.innerComments.unshift(...comments);
  }
}
function adjustInnerComments(node, elements, commentWS) {
  let lastElement = null;
  let i = elements.length;
  while (lastElement === null && i > 0) {
    lastElement = elements[--i];
  }
  if (lastElement === null || lastElement.start > commentWS.start) {
    setInnerComments(node, commentWS.comments);
  } else {
    setTrailingComments(lastElement, commentWS.comments);
  }
}
function readStringContents(type, input, pos, lineStart, curLine, errors) {
  const initialPos = pos;
  const initialLineStart = lineStart;
  const initialCurLine = curLine;
  let out = "";
  let firstInvalidLoc = null;
  let chunkStart = pos;
  const {
    length
  } = input;
  for (; ; ) {
    if (pos >= length) {
      errors.unterminated(initialPos, initialLineStart, initialCurLine);
      out += input.slice(chunkStart, pos);
      break;
    }
    const ch = input.charCodeAt(pos);
    if (isStringEnd(type, ch, input, pos)) {
      out += input.slice(chunkStart, pos);
      break;
    }
    if (ch === 92) {
      out += input.slice(chunkStart, pos);
      const res = readEscapedChar(input, pos, lineStart, curLine, type === "template", errors);
      if (res.ch === null && !firstInvalidLoc) {
        firstInvalidLoc = {
          pos,
          lineStart,
          curLine
        };
      } else {
        out += res.ch;
      }
      ({
        pos,
        lineStart,
        curLine
      } = res);
      chunkStart = pos;
    } else if (ch === 8232 || ch === 8233) {
      ++pos;
      ++curLine;
      lineStart = pos;
    } else if (ch === 10 || ch === 13) {
      if (type === "template") {
        out += input.slice(chunkStart, pos) + "\n";
        ++pos;
        if (ch === 13 && input.charCodeAt(pos) === 10) {
          ++pos;
        }
        ++curLine;
        chunkStart = lineStart = pos;
      } else {
        errors.unterminated(initialPos, initialLineStart, initialCurLine);
      }
    } else {
      ++pos;
    }
  }
  return {
    pos,
    str: out,
    firstInvalidLoc,
    lineStart,
    curLine
  };
}
function isStringEnd(type, ch, input, pos) {
  if (type === "template") {
    return ch === 96 || ch === 36 && input.charCodeAt(pos + 1) === 123;
  }
  return ch === (type === "double" ? 34 : 39);
}
function readEscapedChar(input, pos, lineStart, curLine, inTemplate, errors) {
  const throwOnInvalid = !inTemplate;
  pos++;
  const res = (ch2) => ({
    pos,
    ch: ch2,
    lineStart,
    curLine
  });
  const ch = input.charCodeAt(pos++);
  switch (ch) {
    case 110:
      return res("\n");
    case 114:
      return res("\r");
    case 120: {
      let code2;
      ({
        code: code2,
        pos
      } = readHexChar(input, pos, lineStart, curLine, 2, false, throwOnInvalid, errors));
      return res(code2 === null ? null : String.fromCharCode(code2));
    }
    case 117: {
      let code2;
      ({
        code: code2,
        pos
      } = readCodePoint(input, pos, lineStart, curLine, throwOnInvalid, errors));
      return res(code2 === null ? null : String.fromCodePoint(code2));
    }
    case 116:
      return res("	");
    case 98:
      return res("\b");
    case 118:
      return res("\v");
    case 102:
      return res("\f");
    case 13:
      if (input.charCodeAt(pos) === 10) {
        ++pos;
      }
    case 10:
      lineStart = pos;
      ++curLine;
    case 8232:
    case 8233:
      return res("");
    case 56:
    case 57:
      if (inTemplate) {
        return res(null);
      } else {
        errors.strictNumericEscape(pos - 1, lineStart, curLine);
      }
    default:
      if (ch >= 48 && ch <= 55) {
        const startPos = pos - 1;
        const match = /^[0-7]+/.exec(input.slice(startPos, pos + 2));
        let octalStr = match[0];
        let octal = parseInt(octalStr, 8);
        if (octal > 255) {
          octalStr = octalStr.slice(0, -1);
          octal = parseInt(octalStr, 8);
        }
        pos += octalStr.length - 1;
        const next = input.charCodeAt(pos);
        if (octalStr !== "0" || next === 56 || next === 57) {
          if (inTemplate) {
            return res(null);
          } else {
            errors.strictNumericEscape(startPos, lineStart, curLine);
          }
        }
        return res(String.fromCharCode(octal));
      }
      return res(String.fromCharCode(ch));
  }
}
function readHexChar(input, pos, lineStart, curLine, len, forceLen, throwOnInvalid, errors) {
  const initialPos = pos;
  let n;
  ({
    n,
    pos
  } = readInt(input, pos, lineStart, curLine, 16, len, forceLen, false, errors, !throwOnInvalid));
  if (n === null) {
    if (throwOnInvalid) {
      errors.invalidEscapeSequence(initialPos, lineStart, curLine);
    } else {
      pos = initialPos - 1;
    }
  }
  return {
    code: n,
    pos
  };
}
function readInt(input, pos, lineStart, curLine, radix, len, forceLen, allowNumSeparator, errors, bailOnError) {
  const start = pos;
  const forbiddenSiblings = radix === 16 ? forbiddenNumericSeparatorSiblings.hex : forbiddenNumericSeparatorSiblings.decBinOct;
  const isAllowedSibling = radix === 16 ? isAllowedNumericSeparatorSibling.hex : radix === 10 ? isAllowedNumericSeparatorSibling.dec : radix === 8 ? isAllowedNumericSeparatorSibling.oct : isAllowedNumericSeparatorSibling.bin;
  let invalid = false;
  let total = 0;
  for (let i = 0, e = len == null ? Infinity : len; i < e; ++i) {
    const code2 = input.charCodeAt(pos);
    let val;
    if (code2 === 95 && allowNumSeparator !== "bail") {
      const prev = input.charCodeAt(pos - 1);
      const next = input.charCodeAt(pos + 1);
      if (!allowNumSeparator) {
        if (bailOnError) return {
          n: null,
          pos
        };
        errors.numericSeparatorInEscapeSequence(pos, lineStart, curLine);
      } else if (Number.isNaN(next) || !isAllowedSibling(next) || forbiddenSiblings.has(prev)) {
        if (bailOnError) return {
          n: null,
          pos
        };
        errors.unexpectedNumericSeparator(pos, lineStart, curLine);
      }
      ++pos;
      continue;
    }
    if (code2 >= 97) {
      val = code2 - 97 + 10;
    } else if (code2 >= 65) {
      val = code2 - 65 + 10;
    } else if (_isDigit(code2)) {
      val = code2 - 48;
    } else {
      val = Infinity;
    }
    if (val >= radix) {
      if (val <= 9) {
        if (bailOnError) return {
          n: null,
          pos
        };
        errors.invalidDigit(pos, lineStart, curLine, radix);
        val = 0;
      } else if (forceLen) {
        val = 0;
        invalid = true;
      } else {
        break;
      }
    }
    ++pos;
    total = total * radix + val;
  }
  if (pos === start || len != null && pos - start !== len || invalid) {
    return {
      n: null,
      pos
    };
  }
  return {
    n: total,
    pos
  };
}
function readCodePoint(input, pos, lineStart, curLine, throwOnInvalid, errors) {
  const ch = input.charCodeAt(pos);
  let code2;
  if (ch === 123) {
    ++pos;
    ({
      code: code2,
      pos
    } = readHexChar(input, pos, lineStart, curLine, input.indexOf("}", pos) - pos, true, throwOnInvalid, errors));
    ++pos;
    if (code2 !== null && code2 > 1114111) {
      if (throwOnInvalid) {
        errors.invalidCodePoint(pos, lineStart, curLine);
      }
      return {
        code: null,
        pos
      };
    }
  } else {
    ({
      code: code2,
      pos
    } = readHexChar(input, pos, lineStart, curLine, 4, false, throwOnInvalid, errors));
  }
  return {
    code: code2,
    pos
  };
}
function buildPosition(pos, lineStart, curLine) {
  return new Position(curLine, pos - lineStart, pos);
}
function lookupKeyword(word, firstCode) {
  const {
    length
  } = word;
  if (length > maxKeywordLength || firstCode >= 128) return void 0;
  const bucket = keywordBuckets[length << 7 | firstCode];
  if (bucket !== void 0) {
    for (let i = 0; i < bucket.length; i += 2) {
      if (bucket[i] === word) return bucket[i + 1];
    }
  }
  return void 0;
}
function newArrowHeadScope() {
  return new ArrowHeadParsingScope(1);
}
function newAsyncArrowScope() {
  return new ArrowHeadParsingScope(2);
}
function functionFlags(isAsync, isGenerator) {
  return (isAsync ? 2 : 0) | (isGenerator ? 1 : 0);
}
function createExportedTokens(tokens) {
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const {
      type
    } = token;
    if (typeof type === "number") {
      token.type = getExportedToken(type);
    }
  }
  return tokens;
}
function nonNull(x) {
  if (x == null) {
    throw new Error(`Unexpected ${x} value.`);
  }
  return x;
}
function assert(x) {
  if (!x) {
    throw new Error("Assert fail");
  }
}
function keywordTypeFromName(value2) {
  switch (value2) {
    case "any":
      return "TSAnyKeyword";
    case "boolean":
      return "TSBooleanKeyword";
    case "bigint":
      return "TSBigIntKeyword";
    case "never":
      return "TSNeverKeyword";
    case "number":
      return "TSNumberKeyword";
    case "object":
      return "TSObjectKeyword";
    case "string":
      return "TSStringKeyword";
    case "symbol":
      return "TSSymbolKeyword";
    case "undefined":
      return "TSUndefinedKeyword";
    case "unknown":
      return "TSUnknownKeyword";
    default:
      return void 0;
  }
}
function tsIsAccessModifier(modifier) {
  return modifier === "private" || modifier === "public" || modifier === "protected";
}
function tsIsVarianceAnnotations(modifier) {
  return modifier === "in" || modifier === "out";
}
function tsIsEntityName(node) {
  if (node.extra?.parenthesized) {
    return false;
  }
  switch (node.type) {
    case "Identifier":
      return true;
    case "MemberExpression":
      return !node.computed && tsIsEntityName(node.object);
    case "TSInstantiationExpression":
      return tsIsEntityName(node.expression);
    default:
      return false;
  }
}
function tsIsTypeCast(node) {
  switch (node.type) {
    case "TSAsExpression":
    case "TSSatisfiesExpression":
    case "TSNonNullExpression":
    case "TSTypeAssertion":
      return true;
    default:
      return false;
  }
}
function tsIsInvalidArrowParamsError(error, returnTypeStart) {
  if (error.pos >= returnTypeStart) return false;
  switch (error.reasonCode) {
    case "AwaitBindingIdentifier":
    case "AwaitExpressionFormalParameter":
    case "IllegalLanguageModeDirective":
    case "ParamDupe":
    case "StrictEvalArgumentsBinding":
    case "VarRedeclaration":
    case "YieldInParameter":
      return false;
    default:
      return true;
  }
}
function tsHasUnambiguousArrowParams(params) {
  if (!params?.length) return true;
  let first = params[0];
  if (first?.type === "AssignmentPattern" || first?.type === "AssignmentExpression") {
    first = first.left;
  }
  switch (first?.type) {
    case "RestElement":
    case "SpreadElement":
      return true;
    case "TSTypeCastExpression":
      return first.expression.type === "Identifier" || first.expression.type === "ThisExpression";
    case "Identifier":
      return !!first.typeAnnotation || !!first.optional;
    default:
      return false;
  }
}
function isPossiblyLiteralEnum(expression) {
  if (expression.type !== "MemberExpression") return false;
  const {
    computed,
    property
  } = expression;
  if (computed && property.type !== "StringLiteral" && (property.type !== "TemplateLiteral" || property.expressions.length > 0)) {
    return false;
  }
  return isUncomputedMemberExpressionChain(expression.object);
}
function isValidAmbientConstInitializer(expression, estree2) {
  const {
    type
  } = expression;
  if (expression.extra?.parenthesized) {
    return false;
  }
  if (estree2) {
    if (type === "Literal") {
      const {
        value: value2
      } = expression;
      if (typeof value2 === "string" || typeof value2 === "boolean") {
        return true;
      }
    }
  } else {
    if (type === "StringLiteral" || type === "BooleanLiteral") {
      return true;
    }
  }
  if (isNumber(expression, estree2) || isNegativeNumber(expression, estree2)) {
    return true;
  }
  if (type === "TemplateLiteral" && expression.expressions.length === 0) {
    return true;
  }
  if (isPossiblyLiteralEnum(expression)) {
    return true;
  }
  return false;
}
function isNumber(expression, estree2) {
  if (estree2) {
    return expression.type === "Literal" && (typeof expression.value === "number" || "bigint" in expression);
  }
  return expression.type === "NumericLiteral" || expression.type === "BigIntLiteral";
}
function isNegativeNumber(expression, estree2) {
  if (expression.type === "UnaryExpression") {
    const {
      operator,
      argument
    } = expression;
    if (operator === "-" && isNumber(argument, estree2)) {
      return true;
    }
  }
  return false;
}
function isUncomputedMemberExpressionChain(expression) {
  if (expression.type === "Identifier") return true;
  if (expression.type !== "MemberExpression" || expression.computed) {
    return false;
  }
  return isUncomputedMemberExpressionChain(expression.object);
}
function buildModifiersMap(allowed, disallow = []) {
  const map = /* @__PURE__ */ new Map();
  for (const modifier of allowed) {
    map.set(modifier, true);
  }
  for (const modifier of disallow) {
    map.set(modifier, false);
  }
  return map;
}
function validatePlugins(pluginsMap) {
  if (pluginsMap.has("decorators")) {
    if (pluginsMap.has("decorators-legacy")) {
      throw new Error("Cannot use the decorators and decorators-legacy plugin together");
    }
  }
  if (pluginsMap.has("flow") && pluginsMap.has("typescript")) {
    throw new Error("Cannot combine flow and typescript plugins.");
  }
  if (pluginsMap.has("placeholders") && pluginsMap.has("v8intrinsic")) {
    throw new Error("Cannot combine placeholders and v8intrinsic plugins.");
  }
  if (pluginsMap.has("pipelineOperator")) {
    const proposal = pluginsMap.get("pipelineOperator").proposal;
    if (!PIPELINE_PROPOSALS.includes(proposal)) {
      const proposalList = PIPELINE_PROPOSALS.map((p) => `"${p}"`).join(", ");
      throw new Error(`"pipelineOperator" requires "proposal" option whose value must be one of: ${proposalList}.`);
    }
    if (proposal === "hack") {
      if (pluginsMap.has("placeholders")) {
        throw new Error("Cannot combine placeholders plugin and Hack-style pipes.");
      }
      if (pluginsMap.has("v8intrinsic")) {
        throw new Error("Cannot combine v8intrinsic plugin and Hack-style pipes.");
      }
      const topicToken = pluginsMap.get("pipelineOperator").topicToken;
      if (!TOPIC_TOKENS.includes(topicToken)) {
        const tokenList = TOPIC_TOKENS.map((t) => `"${t}"`).join(", ");
        throw new Error(`"pipelineOperator" in "proposal": "hack" mode also requires a "topicToken" option whose value must be one of: ${tokenList}.`);
      }
    }
  }
  if (pluginsMap.has("moduleAttributes")) {
    throw new Error("`moduleAttributes` has been removed in Babel 8, please migrate to import attributes instead.");
  }
  if (pluginsMap.has("importAssertions")) {
    throw new Error("`importAssertions` has been removed in Babel 8, please use import attributes instead.");
  }
  if (pluginsMap.has("deprecatedImportAssert")) {
    console.warn("`deprecatedImportAssert` has been removed in Babel 8, please use import attributes instead.");
  } else if (pluginsMap.has("importAttributes") && pluginsMap.get("importAttributes").deprecatedAssertSyntax) {
    console.warn("The 'importAttributes' plugin has been removed in Babel 8. Please migrate any usage of `assert`-style attributes to `with`.");
  }
  if (pluginsMap.has("recordAndTuple")) {
    throw new Error("The 'recordAndTuple' plugin has been removed in Babel 8. Please remove it from your configuration.");
  }
  if (pluginsMap.has("asyncDoExpressions") && !pluginsMap.has("doExpressions")) {
    const error = new Error("'asyncDoExpressions' requires 'doExpressions', please add 'doExpressions' to parser plugins.");
    error.missingPlugins = "doExpressions";
    throw error;
  }
  if (pluginsMap.has("optionalChainingAssign") && pluginsMap.get("optionalChainingAssign").version !== "2023-07") {
    throw new Error("The 'optionalChainingAssign' plugin requires a 'version' option, representing the last proposal update. Currently, the only supported value is '2023-07'.");
  }
  if (pluginsMap.has("discardBinding") && pluginsMap.get("discardBinding").syntaxType !== "void") {
    throw new Error("The 'discardBinding' plugin requires a 'syntaxType' option. Currently the only supported value is 'void'.");
  }
  if (pluginsMap.has("decimal")) {
    throw new Error("The 'decimal' plugin has been removed in Babel 8. Please remove it from your configuration.");
  }
  if (pluginsMap.has("importReflection")) {
    throw new Error("The 'importReflection' plugin has been removed in Babel 8. Use 'sourcePhaseImports' instead, and replace 'import module' with 'import source' in your code.");
  }
  if (pluginsMap.has("deferredReexports") && !pluginsMap.has("deferredImportEvaluation")) {
    throw new Error("The 'deferredReexports' plugin requires 'deferredImportEvaluation'.");
  }
}
function parse(input, options) {
  if (options?.sourceType === "unambiguous") {
    options = {
      ...options
    };
    try {
      options.sourceType = "module";
      const parser = getParser(options, input);
      const ast = parser.parse();
      if (parser.sawUnambiguousESM) {
        return ast;
      }
      if (parser.ambiguousScriptDifferentAst) {
        try {
          options.sourceType = "script";
          return getParser(options, input).parse();
        } catch {
        }
      } else {
        ast.program.sourceType = "script";
      }
      return ast;
    } catch (moduleError) {
      try {
        options.sourceType = "script";
        return getParser(options, input).parse();
      } catch {
      }
      throw moduleError;
    }
  } else {
    return getParser(options, input).parse();
  }
}
function generateExportedTokenTypes(internalTokenTypes) {
  const tokenTypes2 = {};
  for (const typeName2 of Object.keys(internalTokenTypes)) {
    tokenTypes2[typeName2] = getExportedToken(internalTokenTypes[typeName2]);
  }
  return tokenTypes2;
}
function getParser(options, input) {
  let cls = Parser;
  const pluginsMap = /* @__PURE__ */ new Map();
  if (options?.plugins) {
    for (const plugin of options.plugins) {
      let name, opts;
      if (typeof plugin === "string") {
        name = plugin;
      } else {
        [name, opts] = plugin;
      }
      if (!pluginsMap.has(name)) {
        pluginsMap.set(name, opts || {});
      }
    }
    validatePlugins(pluginsMap);
    cls = getParserClass(pluginsMap);
  }
  return new cls(options, input, pluginsMap);
}
function getParserClass(pluginsMap) {
  const pluginList = [];
  for (const name of mixinPluginNames) {
    if (pluginsMap.has(name)) {
      pluginList.push(name);
    }
  }
  const key = pluginList.join("|");
  let cls = parserClassCache.get(key);
  if (!cls) {
    cls = Parser;
    for (const plugin of pluginList) {
      cls = mixinPlugins[plugin](cls);
    }
    parserClassCache.set(key, cls);
  }
  return cls;
}
var Position, SourceLocation, code, ModuleErrors, NodeDescriptions, toNodeDescription, StandardErrors, StrictModeErrors, ParseExpressionErrors, UnparenthesizedPipeBodyDescriptions, PipelineOperatorErrors, FunctionBindErrors, Errors, estree, beforeExpr, startsExpr, isLoop, isAssign, prefix, postfix, ExportedTokenType, keywords$1, tokenTypeCounter, tokenTypes, tokenLabels, tokenBinops, tokenBeforeExprs, tokenStartsExprs, tokenPrefixes, tt, TokContext, types, bmpIdentifierStart, bmpIdentifier, supplementaryIdentifierStartCodes, supplementaryIdentifierCodes, reservedWords, keywords, reservedWordsStrictSet, reservedWordsStrictBindSet, reservedWordLikeSet, Scope, ScopeHandler, FlowScope, FlowScopeHandler, reservedTypes, FlowErrorTemplates, FlowErrors, exportSuggestions, FLOW_PRAGMA_REGEX, flow, entities, lineBreakG, skipWhiteSpace, skipWhiteSpaceAnnexB, skipWhiteSpaceInLine, JsxErrorTemplates, JsxErrors, jsx, TypeScriptScope, TypeScriptScopeHandler, BaseParser, CommentsParser, State, _isDigit, forbiddenNumericSeparatorSiblings, isAllowedNumericSeparatorSibling, VALID_REGEX_FLAGS, Token, locDataCache, asciiIdentifierChar, keywordBuckets, maxKeywordLength, Tokenizer, ClassScope, ClassScopeHandler, ExpressionScope, ArrowHeadParsingScope, ExpressionScopeHandler, sharedExpressionScope, parameterDeclarationScope, initializerScope, ProductionParameterHandler, UtilParser, ExpressionErrors, Node, NodePrototype, NodeUtils, unwrapParenthesizedExpression, LValParser, ExpressionParser, loopLabel, switchLabel, loneSurrogate, keywordRelationalOperator, keywordLikeWord, StatementParser, keywordAndTSRelationalOperator, TSErrorTemplates, TSErrors, ClassMemberModifiers, IndexSignatureModifiers, BindingElementModifiers, AccessModifiers, typescript, PlaceholderErrorTemplates, PlaceholderErrors, placeholders, v8intrinsic, PIPELINE_PROPOSALS, TOPIC_TOKENS, mixinPlugins, mixinPluginNames, Parser, tokTypes, parserClassCache;
var init_lib = __esm({
  "node_modules/@babel/parser/lib/index.js"() {
    Position = class {
      constructor(line, col, index) {
        this.line = void 0;
        this.column = void 0;
        if (index !== void 0) this.index = void 0;
        this.line = line;
        this.column = col;
        if (index !== void 0) this.index = index;
      }
    };
    SourceLocation = class {
      start;
      end;
      filename;
      identifierName;
      constructor(start, end) {
        this.start = start;
        this.end = end;
      }
    };
    code = "BABEL_PARSER_SOURCETYPE_MODULE_REQUIRED";
    ModuleErrors = {
      ImportMetaOutsideModule: {
        message: `import.meta may appear only with 'sourceType: "module"'`,
        code
      },
      ImportOutsideModule: {
        message: `'import' and 'export' may appear only with 'sourceType: "module"'`,
        code
      }
    };
    NodeDescriptions = {
      ArrayPattern: "array destructuring pattern",
      AssignmentExpression: "assignment expression",
      AssignmentPattern: "assignment expression",
      ArrowFunctionExpression: "arrow function expression",
      ConditionalExpression: "conditional expression",
      CatchClause: "catch clause",
      ForOfStatement: "for-of statement",
      ForInStatement: "for-in statement",
      ForStatement: "for-loop",
      FormalParameters: "function parameter list",
      Identifier: "identifier",
      ImportSpecifier: "import specifier",
      ImportDefaultSpecifier: "import default specifier",
      ImportNamespaceSpecifier: "import namespace specifier",
      ObjectPattern: "object destructuring pattern",
      ParenthesizedExpression: "parenthesized expression",
      RestElement: "rest element",
      UpdateExpression: {
        true: "prefix operation",
        false: "postfix operation"
      },
      VariableDeclarator: "variable declaration",
      YieldExpression: "yield expression"
    };
    toNodeDescription = (node) => node.type === "UpdateExpression" ? NodeDescriptions.UpdateExpression[`${node.prefix}`] : NodeDescriptions[node.type];
    StandardErrors = {
      AccessorIsGenerator: ({
        kind
      }) => `A ${kind}ter cannot be a generator.`,
      ArgumentsInClass: "'arguments' is only allowed in functions and class methods.",
      AsyncFunctionInSingleStatementContext: "Async functions can only be declared at the top level or inside a block.",
      AwaitBindingIdentifier: "Can not use 'await' as identifier inside an async function.",
      AwaitBindingIdentifierInStaticBlock: "Can not use 'await' as identifier inside a static block.",
      AwaitExpressionFormalParameter: "'await' is not allowed in async function parameters.",
      AwaitUsingNotInAsyncContext: "'await using' is only allowed within async functions and at the top levels of modules.",
      AwaitNotInAsyncContext: "'await' is only allowed within async functions and at the top levels of modules.",
      BadGetterArity: "A 'get' accessor must not have any formal parameters.",
      BadSetterArity: "A 'set' accessor must have exactly one formal parameter.",
      BadSetterRestParameter: "A 'set' accessor function argument must not be a rest parameter.",
      ConstructorClassField: "Classes may not have a field named 'constructor'.",
      ConstructorClassPrivateField: "Classes may not have a private field named '#constructor'.",
      ConstructorIsAccessor: "Class constructor may not be an accessor.",
      ConstructorIsAsync: "Constructor can't be an async function.",
      ConstructorIsGenerator: "Constructor can't be a generator.",
      DeclarationMissingInitializer: ({
        kind
      }) => `Missing initializer in ${kind} declaration.`,
      DecoratorArgumentsOutsideParentheses: "Decorator arguments must be moved inside parentheses: use '@(decorator(args))' instead of '@(decorator)(args)'.",
      DecoratorsBeforeAfterExport: "Decorators can be placed *either* before or after the 'export' keyword, but not in both locations at the same time.",
      DecoratorConstructor: "Decorators can't be used with a constructor. Did you mean '@dec class { ... }'?",
      DecoratorSemicolon: "Decorators must not be followed by a semicolon.",
      DecoratorStaticBlock: "Decorators can't be used with a static block.",
      DeferImportRequiresNamespace: 'Only `import defer * as x from "./module"` is valid.',
      DeferExportInvalidAll: '`export defer * from "./module"` is invalid. Explicitly list the re-exported names.',
      DeletePrivateField: "Deleting a private field is not allowed.",
      DestructureNamedImport: "ES2015 named imports do not destructure. Use another statement for destructuring after the import.",
      DuplicateConstructor: "Duplicate constructor in the same class.",
      DuplicateDefaultExport: "Only one default export allowed per module.",
      DuplicateExport: ({
        exportName
      }) => `\`${exportName}\` has already been exported. Exported identifiers must be unique.`,
      DuplicateProto: "Redefinition of __proto__ property.",
      DuplicateRegExpFlags: "Duplicate regular expression flag.",
      ElementAfterRest: "Rest element must be last element.",
      EscapedCharNotAnIdentifier: "Invalid Unicode escape.",
      ExportBindingIsString: ({
        localName,
        exportName,
        typeModifierIn
      }) => `A string literal cannot be used as an exported binding without \`from\`.
- Did you mean \`export ${typeModifierIn === "declaration" ? "type " : ""}{ ${typeModifierIn === "specifier" ? "type " : ""}'${localName}' as '${exportName}' } from 'some-module'\`?`,
      ExportDefaultFromAsIdentifier: "'from' is not allowed as an identifier after 'export default'.",
      FilteredNamespaceDuplicateName: ({
        name
      }) => `Duplicate name '${name}' in filtered namespace.`,
      FilteredNamespaceRename: "Names in a filtered namespace cannot be renamed using `as`.",
      FilteredNamespaceTypeModifier: "Names in a filtered namespace cannot have a type modifier.",
      ForInOfLoopInitializer: ({
        type
      }) => `'${type === "ForInStatement" ? "for-in" : "for-of"}' loop variable declaration may not have an initializer.`,
      ForInUsing: "For-in loop may not start with 'using' declaration.",
      ForOfAsync: "The left-hand side of a for-of loop may not be 'async'.",
      ForOfLet: "The left-hand side of a for-of loop may not start with 'let'.",
      GeneratorInSingleStatementContext: "Generators can only be declared at the top level or inside a block.",
      IllegalBreakContinue: ({
        type
      }) => `Unsyntactic ${type === "BreakStatement" ? "break" : "continue"}.`,
      IllegalLanguageModeDirective: "Illegal 'use strict' directive in function with non-simple parameter list.",
      IllegalReturn: "'return' outside of function.",
      ImportBindingIsString: ({
        importName
      }) => `A string literal cannot be used as an imported binding.
- Did you mean \`import { "${importName}" as foo }\`?`,
      ImportCallArity: ({
        phase,
        sync
      }) => `\`import${phase ? `.${phase}` : sync ? ".sync" : ""}()\` requires exactly one or two arguments.`,
      ImportCallNotNewExpression: ({
        phase,
        sync
      }) => `Cannot use new with import${phase ? `.${phase}` : sync ? ".sync" : ""}().`,
      ImportCallSpreadArgument: ({
        phase,
        sync
      }) => `\`...\` is not allowed in \`import${phase ? `.${phase}` : sync ? ".sync" : ""}()\`.`,
      IncompatibleRegExpUVFlags: "The 'u' and 'v' regular expression flags cannot be enabled at the same time.",
      InvalidBigIntLiteral: "Invalid BigIntLiteral.",
      InvalidCodePoint: "Code point out of bounds.",
      InvalidCoverDiscardElement: "'void' must be followed by an expression when not used in a binding position.",
      InvalidCoverInitializedName: "Invalid shorthand property initializer.",
      InvalidDigit: ({
        radix
      }) => `Expected number in radix ${radix}.`,
      InvalidEscapeSequence: "Bad character escape sequence.",
      InvalidEscapeSequenceTemplate: "Invalid escape sequence in template.",
      InvalidEscapedReservedWord: ({
        reservedWord
      }) => `Escape sequence in keyword ${reservedWord}.`,
      InvalidIdentifier: ({
        identifierName
      }) => `Invalid identifier ${identifierName}.`,
      InvalidLhs: ({
        ancestor
      }) => `Invalid left-hand side in ${toNodeDescription(ancestor)}.`,
      InvalidLhsBinding: ({
        ancestor
      }) => `Binding invalid left-hand side in ${toNodeDescription(ancestor)}.`,
      InvalidLhsOptionalChaining: ({
        ancestor
      }) => `Invalid optional chaining in the left-hand side of ${toNodeDescription(ancestor)}.`,
      InvalidOrMissingExponent: "Floating-point numbers require a valid exponent after the 'e'.",
      InvalidOrUnexpectedToken: ({
        unexpected
      }) => `Unexpected character '${unexpected}'.`,
      InvalidParenthesizedAssignment: "Invalid parenthesized assignment pattern.",
      InvalidPrivateFieldResolution: ({
        identifierName
      }) => `Private name #${identifierName} is not defined.`,
      InvalidPropertyBindingPattern: "Binding member expression.",
      InvalidRestAssignmentPattern: "Invalid rest operator's argument.",
      LabelRedeclaration: ({
        labelName
      }) => `Label '${labelName}' is already declared.`,
      LetInLexicalBinding: "'let' is disallowed as a lexically bound name.",
      LineTerminatorBeforeArrow: "No line break is allowed before '=>'.",
      MalformedRegExpFlags: "Invalid regular expression flag.",
      MissingClassName: "A class name is required.",
      MissingEqInAssignment: "Only '=' operator can be used for specifying default value.",
      MissingSemicolon: "Missing semicolon.",
      MissingPlugin: ({
        missingPlugin
      }) => `This experimental syntax requires enabling the parser plugin: ${missingPlugin.map((name) => JSON.stringify(name)).join(", ")}.`,
      MissingOneOfPlugins: ({
        missingPlugin
      }) => `This experimental syntax requires enabling one of the following parser plugin(s): ${missingPlugin.map((name) => JSON.stringify(name)).join(", ")}.`,
      MissingUnicodeEscape: "Expecting Unicode escape sequence \\uXXXX.",
      MixingCoalesceWithLogical: "Nullish coalescing operator(??) requires parens when mixing with logical operators.",
      ModuleAttributeInvalidValue: "Only string literals are allowed as module attribute values.",
      ModuleAttributesWithDuplicateKeys: ({
        key
      }) => `Duplicate key "${key}" is not allowed in module attributes.`,
      ModuleExportNameHasLoneSurrogate: ({
        surrogateCharCode
      }) => `An export name cannot include a lone surrogate, found '\\u${surrogateCharCode.toString(16)}'.`,
      ModuleExportUndefined: ({
        localName
      }) => `Export '${localName}' is not defined.`,
      MultipleDefaultsInSwitch: "Multiple default clauses.",
      NewlineAfterThrow: "Illegal newline after throw.",
      NoCatchOrFinally: "Missing catch or finally clause.",
      NumberIdentifier: "Identifier directly after number.",
      NumericSeparatorInEscapeSequence: "Numeric separators are not allowed inside unicode escape sequences or hex escape sequences.",
      ObsoleteAwaitStar: "'await*' has been removed from the async functions proposal. Use Promise.all() instead.",
      OptionalChainingNoNew: "Constructors in/after an Optional Chain are not allowed.",
      OptionalChainingNoTemplate: "Tagged Template Literals are not allowed in optionalChain.",
      OverrideOnConstructor: "'override' modifier cannot appear on a constructor declaration.",
      ParamDupe: "Argument name clash.",
      PatternHasAccessor: "Object pattern can't contain getter or setter.",
      PatternHasMethod: "Object pattern can't contain methods.",
      PrivateInExpectedIn: ({
        identifierName
      }) => `Private names are only allowed in property accesses (\`obj.#${identifierName}\`) or in \`in\` expressions (\`#${identifierName} in obj\`).`,
      PrivateNameRedeclaration: ({
        identifierName
      }) => `Duplicate private name #${identifierName}.`,
      RestTrailingComma: "Unexpected trailing comma after rest element.",
      SloppyFunction: "In non-strict mode code, functions can only be declared at top level or inside a block.",
      SloppyFunctionAnnexB: "In non-strict mode code, functions can only be declared at top level, inside a block, or as the body of an if statement.",
      SourcePhaseImportRequiresDefault: 'Only `import source x from "./module"` is valid.',
      StaticPrototype: "Classes may not have static property named prototype.",
      SuperCallNotNewExpression: "Cannot use new with super(...).",
      SuperNotAllowed: "`super()` is only valid inside a class constructor of a subclass. Maybe a typo in the method name ('constructor') or not extending another class?",
      SuperPrivateField: "Private fields can't be accessed on super.",
      TrailingDecorator: "Decorators must be attached to a class element.",
      UnexpectedArgumentPlaceholder: "Unexpected argument placeholder.",
      UnexpectedDigitAfterHash: "Unexpected digit after hash token.",
      UnexpectedImportExport: "'import' and 'export' may only appear at the top level.",
      UnexpectedKeyword: ({
        keyword
      }) => `Unexpected keyword '${keyword}'.`,
      UnexpectedLeadingDecorator: "Leading decorators must be attached to a class declaration.",
      UnexpectedLexicalDeclaration: "Lexical declaration cannot appear in a single-statement context.",
      UnexpectedNewTarget: "`new.target` can only be used in functions or class properties.",
      UnexpectedNumericSeparator: "A numeric separator is only allowed between two digits.",
      UnexpectedPrivateField: "Unexpected private name.",
      UnexpectedReservedWord: ({
        reservedWord
      }) => `Unexpected reserved word '${reservedWord}'.`,
      UnexpectedSuper: "'super' is only allowed in object methods and classes.",
      UnexpectedToken: ({
        expected,
        unexpected
      }) => `Unexpected token${unexpected ? ` '${unexpected}'.` : ""}${expected ? `, expected "${expected}"` : ""}`,
      UnexpectedTokenUnaryExponentiation: "Illegal expression. Wrap left hand side or entire exponentiation in parentheses.",
      UnexpectedUsingDeclaration: "Using declaration cannot appear in the top level when source type is `script` or in the bare case statement.",
      UnexpectedVoidPattern: "Unexpected void binding.",
      UnsupportedDecoratorExport: "A decorated export must export a class declaration.",
      UnsupportedDefaultExport: "Only expressions, functions or classes are allowed as the `default` export.",
      UnsupportedImport: "`import` can only be used in `import()` or `import.meta`.",
      UnsupportedMetaProperty: ({
        target,
        onlyValidPropertyName
      }) => `The only valid meta property for ${target} is ${target}.${onlyValidPropertyName}.`,
      UnsupportedParameterDecorator: "Decorators cannot be used to decorate parameters.",
      UnsupportedPropertyDecorator: "Decorators cannot be used to decorate object literal properties.",
      UnsupportedSuper: "'super' can only be used with function calls (i.e. super()) or in property accesses (i.e. super.prop or super[prop]).",
      UnterminatedComment: "Unterminated comment.",
      UnterminatedRegExp: "Unterminated regular expression.",
      UnterminatedString: "Unterminated string constant.",
      UnterminatedTemplate: "Unterminated template.",
      UsingDeclarationExport: "Using declaration cannot be exported.",
      UsingDeclarationHasBindingPattern: "Using declaration cannot have destructuring patterns.",
      VarRedeclaration: ({
        identifierName
      }) => `Identifier '${identifierName}' has already been declared.`,
      VoidPatternCatchClauseParam: "A void binding can not be the catch clause parameter. Use `try { ... } catch { ... }` if you want to discard the caught error.",
      VoidPatternInitializer: "A void binding may not have an initializer.",
      YieldBindingIdentifier: "Can not use 'yield' as identifier inside a generator.",
      YieldInParameter: "Yield expression is not allowed in formal parameters.",
      YieldNotInGeneratorFunction: "'yield' is only allowed within generator functions.",
      ZeroDigitNumericSeparator: "Numeric separator can not be used after leading 0."
    };
    StrictModeErrors = {
      StrictDelete: "Deleting local variable in strict mode.",
      StrictEvalArguments: ({
        referenceName
      }) => `Assigning to '${referenceName}' in strict mode.`,
      StrictEvalArgumentsBinding: ({
        bindingName
      }) => `Binding '${bindingName}' in strict mode.`,
      StrictFunction: "In strict mode code, functions can only be declared at top level or inside a block.",
      StrictNumericEscape: "The only valid numeric escape in strict mode is '\\0'.",
      StrictOctalLiteral: "Legacy octal literals are not allowed in strict mode.",
      StrictWith: "'with' in strict mode."
    };
    ParseExpressionErrors = {
      ParseExpressionEmptyInput: "Unexpected parseExpression() input: The input is empty or contains only comments.",
      ParseExpressionExpectsEOF: ({
        unexpected
      }) => `Unexpected parseExpression() input: The input should contain exactly one expression, but the first expression is followed by the unexpected character \`${String.fromCodePoint(unexpected)}\`.`
    };
    UnparenthesizedPipeBodyDescriptions = /* @__PURE__ */ new Set(["ArrowFunctionExpression", "AssignmentExpression", "ConditionalExpression", "YieldExpression"]);
    PipelineOperatorErrors = {
      PipeTopicRequiresHackPipes: 'Topic references are only supported when using the `"proposal": "hack"` version of the pipeline proposal.',
      PipeTopicUnbound: "Topic reference is unbound; it must be inside a pipe body.",
      PipeTopicUnconfiguredToken: ({
        token
      }) => `Invalid topic token ${token}. In order to use ${token} as a topic reference, the pipelineOperator plugin must be configured with { "proposal": "hack", "topicToken": "${token}" }.`,
      PipeTopicUnused: "Hack-style pipe body does not contain a topic reference; Hack-style pipes must use topic at least once.",
      PipeUnparenthesizedBody: ({
        type
      }) => `Hack-style pipe body cannot be an unparenthesized ${toNodeDescription({
        type
      })}; please wrap it in parentheses.`,
      PipelineUnparenthesized: "Cannot mix binary operator with solo-await F#-style pipeline. Please wrap the pipeline in parentheses."
    };
    FunctionBindErrors = {
      UnsupportedBind: "Binding should be performed on object property.",
      UnsupportedBindRHS: "The right-hand side of binding can not be super or import."
    };
    Errors = {
      ...ParseErrorEnum(ModuleErrors),
      ...ParseErrorEnum(StandardErrors),
      ...ParseErrorEnum(StrictModeErrors),
      ...ParseErrorEnum(ParseExpressionErrors),
      ...ParseErrorEnum`pipelineOperator`(PipelineOperatorErrors),
      ...ParseErrorEnum`functionBind`(FunctionBindErrors)
    };
    estree = (superClass) => class ESTreeParserMixin extends superClass {
      createPosition(loc) {
        return new Position(loc.line, loc.column);
      }
      parse() {
        const file = super.parse();
        if (this.optionFlags & 512) {
          file.tokens = file.tokens.map(toESTreeLocation);
        }
        return toESTreeLocation(file);
      }
      parseRegExpLiteral({
        pattern,
        flags
      }) {
        let regex = null;
        try {
          regex = new RegExp(pattern, flags);
        } catch (_) {
        }
        const node = this.estreeParseLiteral(regex);
        node.regex = {
          pattern,
          flags
        };
        return node;
      }
      parseBigIntLiteral(value2) {
        let bigInt;
        try {
          bigInt = BigInt(value2);
        } catch {
          bigInt = null;
        }
        const node = this.estreeParseLiteral(bigInt);
        node.bigint = node.value !== null ? String(node.value) : value2;
        return node;
      }
      estreeParseLiteral(value2) {
        return this.parseLiteral(value2, "Literal");
      }
      parseStringLiteral(value2) {
        return this.estreeParseLiteral(value2);
      }
      parseNumericLiteral(value2) {
        return this.estreeParseLiteral(value2);
      }
      parseNullLiteral() {
        return this.estreeParseLiteral(null);
      }
      parseBooleanLiteral(value2) {
        return this.estreeParseLiteral(value2);
      }
      estreeParseChainExpression(node, endNode) {
        const chain = this.startNodeAtNode(node);
        chain.expression = node;
        return this.finishNodeAtNode(chain, "ChainExpression", endNode);
      }
      directiveToStmt(directive) {
        const expression = directive.value;
        delete directive.value;
        this.castNodeTo(expression, "Literal");
        expression.raw = expression.extra.raw;
        expression.value = expression.extra.expressionValue;
        const stmt = this.castNodeTo(directive, "ExpressionStatement");
        stmt.expression = expression;
        stmt.directive = expression.extra.rawValue;
        delete expression.extra;
        return stmt;
      }
      fillOptionalPropertiesForTSESLint(node) {
      }
      cloneEstreeStringLiteral(node) {
        const {
          start,
          end,
          loc,
          range,
          raw,
          value: value2
        } = node;
        const cloned = Object.create(node.constructor.prototype);
        cloned.type = "Literal";
        cloned.start = start;
        cloned.end = end;
        cloned.loc = loc;
        cloned.range = range;
        cloned.raw = raw;
        cloned.value = value2;
        return cloned;
      }
      initFunction(node, isAsync) {
        super.initFunction(node, isAsync);
        node.expression = false;
      }
      checkDeclaration(node) {
        if (node != null && this.isObjectProperty(node)) {
          this.checkDeclaration(node.value);
        } else {
          super.checkDeclaration(node);
        }
      }
      getObjectOrClassMethodParams(method) {
        return method.value.params;
      }
      isValidDirective(stmt) {
        return stmt.type === "ExpressionStatement" && stmt.expression.type === "Literal" && typeof stmt.expression.value === "string" && !stmt.expression.extra?.parenthesized;
      }
      parseBlockBody(node, allowDirectives, topLevel, end, afterBlockParse) {
        super.parseBlockBody(node, allowDirectives, topLevel, end, afterBlockParse);
        const directiveStatements = node.directives.map((d) => this.directiveToStmt(d));
        node.body = directiveStatements.concat(node.body);
        delete node.directives;
      }
      parsePrivateName() {
        const node = super.parsePrivateName();
        return this.convertPrivateNameToPrivateIdentifier(node);
      }
      convertPrivateNameToPrivateIdentifier(node) {
        const name = super.getPrivateNameSV(node);
        delete node.id;
        node.name = name;
        return this.castNodeTo(node, "PrivateIdentifier");
      }
      isPrivateName(node) {
        return node.type === "PrivateIdentifier";
      }
      getPrivateNameSV(node) {
        return node.name;
      }
      parseLiteral(value2, type) {
        const node = super.parseLiteral(value2, type);
        node.raw = node.extra.raw;
        delete node.extra;
        return node;
      }
      parseFunctionBody(node, allowExpression, isMethod = false) {
        super.parseFunctionBody(node, allowExpression, isMethod);
        node.expression = node.body.type !== "BlockStatement";
      }
      parseMethod(node, isGenerator, isAsync, isConstructor, allowDirectSuper, type, inClassScope = false) {
        let funcNode = this.startNode();
        funcNode.kind = node.kind;
        funcNode = super.parseMethod(funcNode, isGenerator, isAsync, isConstructor, allowDirectSuper, type, inClassScope);
        delete funcNode.kind;
        const {
          typeParameters
        } = node;
        if (typeParameters) {
          delete node.typeParameters;
          funcNode.typeParameters = typeParameters;
          this.resetStartLocationFromNode(funcNode, typeParameters);
        }
        const valueNode = this.castNodeTo(funcNode, this.hasPlugin("typescript") && !funcNode.body ? "TSEmptyBodyFunctionExpression" : "FunctionExpression");
        node.value = valueNode;
        if (type === "ClassPrivateMethod") {
          node.computed = false;
        }
        if (this.hasPlugin("typescript")) {
          if (node.abstract) {
            delete node.abstract;
            return this.finishNode(node, "TSAbstractMethodDefinition");
          }
        }
        if (type === "ObjectMethod") {
          if (node.kind === "method") {
            node.kind = "init";
          }
          node.shorthand = false;
          return this.finishNode(node, "Property");
        } else {
          return this.finishNode(node, "MethodDefinition");
        }
      }
      nameIsConstructor(key) {
        if (key.type === "Literal") return key.value === "constructor";
        return super.nameIsConstructor(key);
      }
      parseClassProperty(...args) {
        const propertyNode = super.parseClassProperty(...args);
        if (propertyNode.abstract && this.hasPlugin("typescript")) {
          delete propertyNode.abstract;
          this.castNodeTo(propertyNode, "TSAbstractPropertyDefinition");
        } else {
          this.castNodeTo(propertyNode, "PropertyDefinition");
        }
        return propertyNode;
      }
      parseClassPrivateProperty(...args) {
        const propertyNode = super.parseClassPrivateProperty(...args);
        if (propertyNode.abstract && this.hasPlugin("typescript")) {
          this.castNodeTo(propertyNode, "TSAbstractPropertyDefinition");
        } else {
          this.castNodeTo(propertyNode, "PropertyDefinition");
        }
        propertyNode.computed = false;
        return propertyNode;
      }
      parseClassAccessorProperty(node) {
        const accessorPropertyNode = super.parseClassAccessorProperty(node);
        if (accessorPropertyNode.abstract && this.hasPlugin("typescript")) {
          delete accessorPropertyNode.abstract;
          this.castNodeTo(accessorPropertyNode, "TSAbstractAccessorProperty");
        } else {
          this.castNodeTo(accessorPropertyNode, "AccessorProperty");
        }
        return accessorPropertyNode;
      }
      parseObjectProperty(prop, startLoc, isPattern, refExpressionErrors) {
        const node = super.parseObjectProperty(prop, startLoc, isPattern, refExpressionErrors);
        if (node) {
          node.kind = "init";
          this.castNodeTo(node, "Property");
        }
        return node;
      }
      finishObjectProperty(node) {
        node.kind = "init";
        return this.finishNode(node, "Property");
      }
      isValidLVal(type, disallowCallExpression, isUnparenthesizedInAssign, binding) {
        return type === "Property" ? "value" : super.isValidLVal(type, disallowCallExpression, isUnparenthesizedInAssign, binding);
      }
      isAssignable(node, isBinding) {
        if (node != null && this.isObjectProperty(node)) {
          return this.isAssignable(node.value, isBinding);
        }
        return super.isAssignable(node, isBinding);
      }
      toAssignable(node, isLHS = false) {
        if (node != null && this.isObjectProperty(node)) {
          const {
            key,
            value: value2
          } = node;
          if (this.isPrivateName(key)) {
            this.classScope.usePrivateName(this.getPrivateNameSV(key), key.start);
          }
          this.toAssignable(value2, isLHS);
        } else {
          super.toAssignable(node, isLHS);
        }
      }
      toAssignableObjectExpressionProp(prop, isLast, isLHS) {
        if (prop.type === "Property" && (prop.kind === "get" || prop.kind === "set")) {
          this.raise(Errors.PatternHasAccessor, prop.key);
        } else if (prop.type === "Property" && prop.method) {
          this.raise(Errors.PatternHasMethod, prop.key);
        } else {
          super.toAssignableObjectExpressionProp(prop, isLast, isLHS);
        }
      }
      finishCallExpression(unfinished, optional) {
        const node = super.finishCallExpression(unfinished, optional);
        if (node.callee.type === "Import") {
          this.castNodeTo(node, "ImportExpression");
          node.source = node.arguments[0];
          node.options = node.arguments[1] ?? null;
          delete node.arguments;
          delete node.callee;
        } else if (node.type === "OptionalCallExpression") {
          this.castNodeTo(node, "CallExpression");
        } else {
          node.optional = false;
        }
        return node;
      }
      parseExport(unfinished, decorators) {
        const exportStartLoc = this.state.lastTokStartLoc;
        const node = super.parseExport(unfinished, decorators);
        switch (node.type) {
          case "ExportAllDeclaration":
            node.exported = null;
            break;
          case "ExportNamedDeclaration":
            if (node.specifiers.length === 1 && node.specifiers[0].type === "ExportNamespaceSpecifier" && !node.specifiers[0].exportsFilter) {
              this.castNodeTo(node, "ExportAllDeclaration");
              node.exported = node.specifiers[0].exported;
              delete node.specifiers;
            }
          case "ExportDefaultDeclaration":
            {
              const {
                declaration
              } = node;
              if (declaration?.type === "ClassDeclaration" && declaration.decorators?.length > 0 && declaration.start === node.start) {
                this.resetStartLocation(node, exportStartLoc);
              }
            }
            break;
        }
        return node;
      }
      stopParseSubscript(base2, state) {
        const node = super.stopParseSubscript(base2, state);
        if (state.optionalChainMember) {
          return this.estreeParseChainExpression(node, base2);
        }
        return node;
      }
      parseMember(base2, startLoc, state, computed, optional) {
        const node = super.parseMember(base2, startLoc, state, computed, optional);
        if (node.type === "OptionalMemberExpression") {
          this.castNodeTo(node, "MemberExpression");
        } else {
          node.optional = false;
        }
        return node;
      }
      isOptionalMemberExpression(node) {
        if (node.type === "ChainExpression") {
          return node.expression.type === "MemberExpression";
        }
        return super.isOptionalMemberExpression(node);
      }
      hasPropertyAsPrivateName(node) {
        if (node.type === "ChainExpression") {
          node = node.expression;
        }
        return super.hasPropertyAsPrivateName(node);
      }
      isObjectProperty(node) {
        return node.type === "Property" && node.kind === "init" && !node.method;
      }
      isObjectMethod(node) {
        return node.type === "Property" && (node.method || node.kind === "get" || node.kind === "set");
      }
      castNodeTo(node, type) {
        const result = super.castNodeTo(node, type);
        this.fillOptionalPropertiesForTSESLint(result);
        return result;
      }
      cloneIdentifier(node) {
        const cloned = super.cloneIdentifier(node);
        this.fillOptionalPropertiesForTSESLint(cloned);
        return cloned;
      }
      cloneStringLiteral(node) {
        if (node.type === "Literal") {
          return this.cloneEstreeStringLiteral(node);
        }
        return super.cloneStringLiteral(node);
      }
      finishNodeAt(node, type, endLoc) {
        return toESTreeLocation(super.finishNodeAt(node, type, endLoc));
      }
      finishNodeAtNode(node, type, endNode) {
        return toESTreeLocation(super.finishNodeAtNode(node, type, endNode));
      }
      finishNode(node, type) {
        const result = super.finishNode(node, type);
        this.fillOptionalPropertiesForTSESLint(result);
        return result;
      }
      resetStartLocation(node, startLoc) {
        super.resetStartLocation(node, startLoc);
        toESTreeLocation(node);
      }
      resetEndLocation(node, endLoc = this.state.lastTokEndLoc) {
        super.resetEndLocation(node, endLoc);
        toESTreeLocation(node);
      }
    };
    beforeExpr = true;
    startsExpr = true;
    isLoop = true;
    isAssign = true;
    prefix = true;
    postfix = true;
    ExportedTokenType = class {
      label;
      keyword;
      beforeExpr;
      startsExpr;
      rightAssociative;
      isLoop;
      isAssign;
      prefix;
      postfix;
      binop;
      constructor(label, conf = {}) {
        this.label = label;
        this.keyword = conf.keyword;
        this.beforeExpr = !!conf.beforeExpr;
        this.startsExpr = !!conf.startsExpr;
        this.rightAssociative = !!conf.rightAssociative;
        this.isLoop = !!conf.isLoop;
        this.isAssign = !!conf.isAssign;
        this.prefix = !!conf.prefix;
        this.postfix = !!conf.postfix;
        this.binop = conf.binop != null ? conf.binop : null;
      }
    };
    keywords$1 = /* @__PURE__ */ new Map();
    tokenTypeCounter = -1;
    tokenTypes = [];
    tokenLabels = [];
    tokenBinops = [];
    tokenBeforeExprs = [];
    tokenStartsExprs = [];
    tokenPrefixes = [];
    tt = {
      bracketL: createToken("[", {
        beforeExpr,
        startsExpr
      }),
      bracketR: createToken("]"),
      braceL: createToken("{", {
        beforeExpr,
        startsExpr
      }),
      braceBarL: createToken("{|", {
        beforeExpr,
        startsExpr
      }),
      braceR: createToken("}"),
      braceBarR: createToken("|}"),
      parenL: createToken("(", {
        beforeExpr,
        startsExpr
      }),
      parenR: createToken(")"),
      comma: createToken(",", {
        beforeExpr
      }),
      semi: createToken(";", {
        beforeExpr
      }),
      colon: createToken(":", {
        beforeExpr
      }),
      doubleColon: createToken("::", {
        beforeExpr
      }),
      dot: createToken("."),
      question: createToken("?", {
        beforeExpr
      }),
      questionDot: createToken("?."),
      arrow: createToken("=>", {
        beforeExpr
      }),
      template: createToken("template"),
      ellipsis: createToken("...", {
        beforeExpr
      }),
      backQuote: createToken("`", {
        startsExpr
      }),
      dollarBraceL: createToken("${", {
        beforeExpr,
        startsExpr
      }),
      templateTail: createToken("...`", {
        startsExpr
      }),
      templateNonTail: createToken("...${", {
        beforeExpr,
        startsExpr
      }),
      at: createToken("@"),
      hash: createToken("#", {
        startsExpr
      }),
      interpreterDirective: createToken("#!..."),
      eq: createToken("=", {
        beforeExpr,
        isAssign
      }),
      assign: createToken("_=", {
        beforeExpr,
        isAssign
      }),
      slashAssign: createToken("_=", {
        beforeExpr,
        isAssign
      }),
      xorAssign: createToken("_=", {
        beforeExpr,
        isAssign
      }),
      moduloAssign: createToken("_=", {
        beforeExpr,
        isAssign
      }),
      incDec: createToken("++/--", {
        prefix,
        postfix,
        startsExpr
      }),
      bang: createToken("!", {
        beforeExpr,
        prefix,
        startsExpr
      }),
      tilde: createToken("~", {
        beforeExpr,
        prefix,
        startsExpr
      }),
      doubleCaret: createToken("^^", {
        startsExpr
      }),
      doubleAt: createToken("@@", {
        startsExpr
      }),
      pipeline: createBinop("|>", 0),
      nullishCoalescing: createBinop("??", 1),
      logicalOR: createBinop("||", 1),
      logicalAND: createBinop("&&", 2),
      bitwiseOR: createBinop("|", 3),
      bitwiseXOR: createBinop("^", 4),
      bitwiseAND: createBinop("&", 5),
      equality: createBinop("==/!=/===/!==", 6),
      lt: createBinop("</>/<=/>=", 7),
      gt: createBinop("</>/<=/>=", 7),
      relational: createBinop("</>/<=/>=", 7),
      bitShift: createBinop("<</>>/>>>", 8),
      bitShiftL: createBinop("<</>>/>>>", 8),
      bitShiftR: createBinop("<</>>/>>>", 8),
      plusMin: createToken("+/-", {
        beforeExpr,
        binop: 9,
        prefix,
        startsExpr
      }),
      modulo: createToken("%", {
        binop: 10,
        startsExpr
      }),
      star: createToken("*", {
        binop: 10
      }),
      slash: createBinop("/", 10),
      exponent: createToken("**", {
        beforeExpr,
        binop: 11,
        rightAssociative: true
      }),
      _in: createKeyword("in", {
        beforeExpr,
        binop: 7
      }),
      _instanceof: createKeyword("instanceof", {
        beforeExpr,
        binop: 7
      }),
      _break: createKeyword("break"),
      _case: createKeyword("case", {
        beforeExpr
      }),
      _catch: createKeyword("catch"),
      _continue: createKeyword("continue"),
      _debugger: createKeyword("debugger"),
      _default: createKeyword("default", {
        beforeExpr
      }),
      _else: createKeyword("else", {
        beforeExpr
      }),
      _finally: createKeyword("finally"),
      _function: createKeyword("function", {
        startsExpr
      }),
      _if: createKeyword("if"),
      _return: createKeyword("return", {
        beforeExpr
      }),
      _switch: createKeyword("switch"),
      _throw: createKeyword("throw", {
        beforeExpr,
        prefix,
        startsExpr
      }),
      _try: createKeyword("try"),
      _var: createKeyword("var"),
      _const: createKeyword("const"),
      _with: createKeyword("with"),
      _new: createKeyword("new", {
        beforeExpr,
        startsExpr
      }),
      _this: createKeyword("this", {
        startsExpr
      }),
      _super: createKeyword("super", {
        startsExpr
      }),
      _class: createKeyword("class", {
        startsExpr
      }),
      _extends: createKeyword("extends", {
        beforeExpr
      }),
      _export: createKeyword("export"),
      _import: createKeyword("import", {
        startsExpr
      }),
      _null: createKeyword("null", {
        startsExpr
      }),
      _true: createKeyword("true", {
        startsExpr
      }),
      _false: createKeyword("false", {
        startsExpr
      }),
      _typeof: createKeyword("typeof", {
        beforeExpr,
        prefix,
        startsExpr
      }),
      _void: createKeyword("void", {
        beforeExpr,
        prefix,
        startsExpr
      }),
      _delete: createKeyword("delete", {
        beforeExpr,
        prefix,
        startsExpr
      }),
      _do: createKeyword("do", {
        isLoop,
        beforeExpr
      }),
      _for: createKeyword("for", {
        isLoop
      }),
      _while: createKeyword("while", {
        isLoop
      }),
      _arguments: createKeywordLike("arguments", {
        startsExpr
      }),
      _as: createKeywordLike("as", {
        startsExpr
      }),
      _assert: createKeywordLike("assert", {
        startsExpr
      }),
      _async: createKeywordLike("async", {
        startsExpr
      }),
      _await: createKeywordLike("await", {
        startsExpr
      }),
      _defer: createKeywordLike("defer", {
        startsExpr
      }),
      _from: createKeywordLike("from", {
        startsExpr
      }),
      _get: createKeywordLike("get", {
        startsExpr
      }),
      _let: createKeywordLike("let", {
        startsExpr
      }),
      _meta: createKeywordLike("meta", {
        startsExpr
      }),
      _of: createKeywordLike("of", {
        startsExpr
      }),
      _sent: createKeywordLike("sent", {
        startsExpr
      }),
      _set: createKeywordLike("set", {
        startsExpr
      }),
      _source: createKeywordLike("source", {
        startsExpr
      }),
      _static: createKeywordLike("static", {
        startsExpr
      }),
      _struct: createKeywordLike("struct", {
        startsExpr
      }),
      _sync: createKeywordLike("sync", {
        startsExpr
      }),
      _using: createKeywordLike("using", {
        startsExpr
      }),
      _yield: createKeywordLike("yield", {
        startsExpr
      }),
      _asserts: createKeywordLike("asserts", {
        startsExpr
      }),
      _checks: createKeywordLike("checks", {
        startsExpr
      }),
      _exports: createKeywordLike("exports", {
        startsExpr
      }),
      _global: createKeywordLike("global", {
        startsExpr
      }),
      _implements: createKeywordLike("implements", {
        startsExpr
      }),
      _intrinsic: createKeywordLike("intrinsic", {
        startsExpr
      }),
      _infer: createKeywordLike("infer", {
        startsExpr
      }),
      _is: createKeywordLike("is", {
        startsExpr
      }),
      _mixins: createKeywordLike("mixins", {
        startsExpr
      }),
      _proto: createKeywordLike("proto", {
        startsExpr
      }),
      _require: createKeywordLike("require", {
        startsExpr
      }),
      _satisfies: createKeywordLike("satisfies", {
        startsExpr
      }),
      _keyof: createKeywordLike("keyof", {
        startsExpr
      }),
      _readonly: createKeywordLike("readonly", {
        startsExpr
      }),
      _unique: createKeywordLike("unique", {
        startsExpr
      }),
      _abstract: createKeywordLike("abstract", {
        startsExpr
      }),
      _declare: createKeywordLike("declare", {
        startsExpr
      }),
      _enum: createKeywordLike("enum", {
        startsExpr
      }),
      _module: createKeywordLike("module", {
        startsExpr
      }),
      _namespace: createKeywordLike("namespace", {
        startsExpr
      }),
      _interface: createKeywordLike("interface", {
        startsExpr
      }),
      _type: createKeywordLike("type", {
        startsExpr
      }),
      _opaque: createKeywordLike("opaque", {
        startsExpr
      }),
      name: createToken("name", {
        startsExpr
      }),
      placeholder: createToken("%%", {
        startsExpr
      }),
      string: createToken("string", {
        startsExpr
      }),
      num: createToken("num", {
        startsExpr
      }),
      bigint: createToken("bigint", {
        startsExpr
      }),
      regexp: createToken("regexp", {
        startsExpr
      }),
      privateName: createToken("#name", {
        startsExpr
      }),
      eof: createToken("eof"),
      jsxName: createToken("jsxName"),
      jsxText: createToken("jsxText", {
        beforeExpr
      }),
      jsxTagStart: createToken("jsxTagStart", {
        startsExpr
      }),
      jsxTagEnd: createToken("jsxTagEnd")
    };
    TokContext = class {
      constructor(token, preserveSpace) {
        this.token = token;
        this.preserveSpace = !!preserveSpace;
      }
      token;
      preserveSpace;
    };
    types = {
      brace: new TokContext("{"),
      j_oTag: new TokContext("<tag"),
      j_cTag: new TokContext("</tag"),
      j_expr: new TokContext("<tag>...</tag>", true)
    };
    bmpIdentifierStart = /[\p{ID_Start}\u0558\u058b\u058c\u088f\u0c5c\u0cdc\u208f\u209d-\u209f\ua7ce\ua7cf\ua7d2\ua7d4\ua7dd\ua7e2\ua7f1\uab6c\uab6d]/u;
    bmpIdentifier = /[\p{ID_Continue}\u0558\u058b\u058c\u088f\u0c5c\u0cdc\u208f\u209d-\u209f\ua7ce\ua7cf\ua7d2\ua7d4\ua7dd\ua7e2\ua7f1\uab6c\uab6d\u05c8\u05c9\u0b53\u0b54\u1acf-\u1af0]/u;
    supplementaryIdentifierStartCodes = [1979, 4, 385, 25, 1388, 2, 18, 21, 3100, 0, 678, 43, 22, 0, 1662, 0, 6, 10, 209, 310, 18458, 24, 3, 24, 287, 4, 6146, 7, 1239, 4, 47, 23, 96, 114, 14, 913, 15, 50, 8017, 5, 64, 0, 9534, 0, 2169, 5, 7, 86, 15, 6, 55, 50, 1729, 30, 2, 2, 2, 1, 2, 6, 3, 4, 10, 1, 53307, 5, 223, 0, 5764, 11, 21763, 4297, 39815, 11327];
    supplementaryIdentifierCodes = [3787, 4, 33, 11, 3173, 7, 633, 9, 7, 0, 45879, 1, 296, 2, 9, 1, 3, 0, 33, 1, 5218, 0, 3, 0, 8, 1, 6, 0];
    reservedWords = {
      keyword: ["break", "case", "catch", "continue", "debugger", "default", "do", "else", "finally", "for", "function", "if", "return", "switch", "throw", "try", "var", "const", "while", "with", "new", "this", "super", "class", "extends", "export", "import", "null", "true", "false", "in", "instanceof", "typeof", "void", "delete"],
      strict: ["implements", "interface", "let", "package", "private", "protected", "public", "static", "yield"],
      strictBind: ["eval", "arguments"]
    };
    keywords = new Set(reservedWords.keyword);
    reservedWordsStrictSet = new Set(reservedWords.strict);
    reservedWordsStrictBindSet = new Set(reservedWords.strictBind);
    reservedWordLikeSet = /* @__PURE__ */ new Set(["break", "case", "catch", "continue", "debugger", "default", "do", "else", "finally", "for", "function", "if", "return", "switch", "throw", "try", "var", "const", "while", "with", "new", "this", "super", "class", "extends", "export", "import", "null", "true", "false", "in", "instanceof", "typeof", "void", "delete", "implements", "interface", "let", "package", "private", "protected", "public", "static", "yield", "eval", "arguments", "enum", "await"]);
    Scope = class {
      flags = 0;
      names = /* @__PURE__ */ new Map();
      firstLexicalName = "";
      constructor(flags) {
        this.flags = flags;
      }
    };
    ScopeHandler = class {
      parser;
      scopeStack = [];
      inModule;
      undefinedExports = /* @__PURE__ */ new Map();
      constructor(parser, inModule) {
        this.parser = parser;
        this.inModule = inModule;
      }
      get inTopLevel() {
        return (this.currentScope().flags & 1) > 0;
      }
      get inFunction() {
        return (this.currentVarScopeFlags() & 2) > 0;
      }
      get allowSuper() {
        return (this.currentThisScopeFlags() & 16) > 0;
      }
      get allowDirectSuper() {
        return (this.currentThisScopeFlags() & 32) > 0;
      }
      get allowNewTarget() {
        return (this.currentThisScopeFlags() & 512) > 0;
      }
      get inClass() {
        return (this.currentThisScopeFlags() & 64) > 0;
      }
      get inClassAndNotInNonArrowFunction() {
        const flags = this.currentThisScopeFlags();
        return (flags & 64) > 0 && (flags & 2) === 0;
      }
      get inStaticBlock() {
        for (let i = this.scopeStack.length - 1; ; i--) {
          const {
            flags
          } = this.scopeStack[i];
          if (flags & 128) {
            return true;
          }
          if (flags & (3715 | 64)) {
            return false;
          }
        }
      }
      get inNonArrowFunction() {
        return (this.currentThisScopeFlags() & 2) > 0;
      }
      get inBareCaseStatement() {
        return (this.currentScope().flags & 256) > 0;
      }
      get treatFunctionsAsVar() {
        return this.treatFunctionsAsVarInScope(this.currentScope());
      }
      createScope(flags) {
        return new Scope(flags);
      }
      enter(flags) {
        this.scopeStack.push(this.createScope(flags));
      }
      exit() {
        const scope = this.scopeStack.pop();
        return scope.flags;
      }
      treatFunctionsAsVarInScope(scope) {
        return !!(scope.flags & (2 | 128) || !this.parser.inModule && scope.flags & 1);
      }
      declareName(name, bindingType, loc) {
        let scope = this.currentScope();
        if (bindingType & 8 || bindingType & 16) {
          this.checkRedeclarationInScope(scope, name, bindingType, loc);
          let type = scope.names.get(name) || 0;
          if (bindingType & 16) {
            type = type | 4;
          } else {
            if (!scope.firstLexicalName) {
              scope.firstLexicalName = name;
            }
            type = type | 2;
          }
          scope.names.set(name, type);
          if (bindingType & 8) {
            this.maybeExportDefined(scope, name);
          }
        } else if (bindingType & 4) {
          for (let i = this.scopeStack.length - 1; i >= 0; --i) {
            scope = this.scopeStack[i];
            this.checkRedeclarationInScope(scope, name, bindingType, loc);
            scope.names.set(name, (scope.names.get(name) || 0) | 1);
            this.maybeExportDefined(scope, name);
            if (scope.flags & 3715) break;
          }
        }
        if (this.parser.inModule && scope.flags & 1) {
          this.undefinedExports.delete(name);
        }
      }
      maybeExportDefined(scope, name) {
        if (this.parser.inModule && scope.flags & 1) {
          this.undefinedExports.delete(name);
        }
      }
      checkRedeclarationInScope(scope, name, bindingType, loc) {
        if (this.isRedeclaredInScope(scope, name, bindingType)) {
          this.parser.raise(Errors.VarRedeclaration, loc, {
            identifierName: name
          });
        }
      }
      isRedeclaredInScope(scope, name, bindingType) {
        if (!(bindingType & 1)) return false;
        if (bindingType & 8) {
          return scope.names.has(name);
        }
        const type = scope.names.get(name) || 0;
        if (bindingType & 16) {
          return (type & 2) > 0 || !this.treatFunctionsAsVarInScope(scope) && (type & 1) > 0;
        }
        return (type & 2) > 0 && !(scope.flags & 8 && scope.firstLexicalName === name) || !this.treatFunctionsAsVarInScope(scope) && (type & 4) > 0;
      }
      checkLocalExport(id) {
        const {
          name
        } = id;
        const topLevelScope = this.scopeStack[0];
        if (!topLevelScope.names.has(name)) {
          this.undefinedExports.set(name, id.start);
        }
      }
      currentScope() {
        return this.scopeStack[this.scopeStack.length - 1];
      }
      currentVarScopeFlags() {
        for (let i = this.scopeStack.length - 1; ; i--) {
          const {
            flags
          } = this.scopeStack[i];
          if (flags & 3715) {
            return flags;
          }
        }
      }
      currentThisScopeFlags() {
        for (let i = this.scopeStack.length - 1; ; i--) {
          const {
            flags
          } = this.scopeStack[i];
          if (flags & (3715 | 64) && !(flags & 4)) {
            return flags;
          }
        }
      }
    };
    FlowScope = class extends Scope {
      declareFunctions = /* @__PURE__ */ new Set();
    };
    FlowScopeHandler = class extends ScopeHandler {
      createScope(flags) {
        return new FlowScope(flags);
      }
      declareName(name, bindingType, loc) {
        const scope = this.currentScope();
        if (bindingType & 2048) {
          this.checkRedeclarationInScope(scope, name, bindingType, loc);
          this.maybeExportDefined(scope, name);
          scope.declareFunctions.add(name);
          return;
        }
        super.declareName(name, bindingType, loc);
      }
      isRedeclaredInScope(scope, name, bindingType) {
        if (super.isRedeclaredInScope(scope, name, bindingType)) return true;
        if (bindingType & 2048 && !scope.declareFunctions.has(name)) {
          const type = scope.names.get(name);
          return (type & 4) > 0 || (type & 2) > 0;
        }
        return false;
      }
      checkLocalExport(id) {
        if (!this.scopeStack[0].declareFunctions.has(id.name)) {
          super.checkLocalExport(id);
        }
      }
    };
    reservedTypes = /* @__PURE__ */ new Set(["_", "any", "bool", "boolean", "empty", "extends", "false", "interface", "mixed", "null", "number", "static", "string", "true", "typeof", "void"]);
    FlowErrorTemplates = {
      AmbiguousConditionalArrow: "Ambiguous expression: wrap the arrow functions in parentheses to disambiguate.",
      AmbiguousDeclareModuleKind: "Found both `declare module.exports` and `declare export` in the same module. Modules can only have 1 since they are either an ES module or they are a CommonJS module.",
      AssignReservedType: ({
        reservedType
      }) => `Cannot overwrite reserved type ${reservedType}.`,
      DeclareClassElement: "The `declare` modifier can only appear on class fields.",
      DeclareClassFieldInitializer: "Initializers are not allowed in fields with the `declare` modifier.",
      DuplicateDeclareModuleExports: "Duplicate `declare module.exports` statement.",
      EnumBooleanMemberNotInitialized: ({
        memberName,
        enumName
      }) => `Boolean enum members need to be initialized. Use either \`${memberName} = true,\` or \`${memberName} = false,\` in enum \`${enumName}\`.`,
      EnumDuplicateMemberName: ({
        memberName,
        enumName
      }) => `Enum member names need to be unique, but the name \`${memberName}\` has already been used before in enum \`${enumName}\`.`,
      EnumInconsistentMemberValues: ({
        enumName
      }) => `Enum \`${enumName}\` has inconsistent member initializers. Either use no initializers, or consistently use literals (either booleans, numbers, or strings) for all member initializers.`,
      EnumInvalidExplicitType: ({
        invalidEnumType,
        enumName
      }) => `Enum type \`${invalidEnumType}\` is not valid. Use one of \`boolean\`, \`number\`, \`string\`, or \`symbol\` in enum \`${enumName}\`.`,
      EnumInvalidExplicitTypeUnknownSupplied: ({
        enumName
      }) => `Supplied enum type is not valid. Use one of \`boolean\`, \`number\`, \`string\`, or \`symbol\` in enum \`${enumName}\`.`,
      EnumInvalidMemberInitializerPrimaryType: ({
        enumName,
        memberName,
        explicitType
      }) => `Enum \`${enumName}\` has type \`${explicitType}\`, so the initializer of \`${memberName}\` needs to be a ${explicitType} literal.`,
      EnumInvalidMemberInitializerSymbolType: ({
        enumName,
        memberName
      }) => `Symbol enum members cannot be initialized. Use \`${memberName},\` in enum \`${enumName}\`.`,
      EnumInvalidMemberInitializerUnknownType: ({
        enumName,
        memberName
      }) => `The enum member initializer for \`${memberName}\` needs to be a literal (either a boolean, number, or string) in enum \`${enumName}\`.`,
      EnumInvalidMemberName: ({
        enumName,
        memberName,
        suggestion
      }) => `Enum member names cannot start with lowercase 'a' through 'z'. Instead of using \`${memberName}\`, consider using \`${suggestion}\`, in enum \`${enumName}\`.`,
      EnumNumberMemberNotInitialized: ({
        enumName,
        memberName
      }) => `Number enum members need to be initialized, e.g. \`${memberName} = 1\` in enum \`${enumName}\`.`,
      EnumStringMemberInconsistentlyInitialized: ({
        enumName
      }) => `String enum members need to consistently either all use initializers, or use no initializers, in enum \`${enumName}\`.`,
      GetterMayNotHaveThisParam: "A getter cannot have a `this` parameter.",
      ImportTypeShorthandOnlyInPureImport: "The `type` and `typeof` keywords on named imports can only be used on regular `import` statements. It cannot be used with `import type` or `import typeof` statements.",
      InexactInsideExact: "Explicit inexact syntax cannot appear inside an explicit exact object type.",
      InexactInsideNonObject: "Explicit inexact syntax cannot appear in class or interface definitions.",
      InexactVariance: "Explicit inexact syntax cannot have variance.",
      InvalidNonTypeImportInDeclareModule: "Imports within a `declare module` body must always be `import type` or `import typeof`.",
      MissingTypeParamDefault: "Type parameter declaration needs a default, since a preceding type parameter declaration has a default.",
      NestedDeclareModule: "`declare module` cannot be used inside another `declare module`.",
      NestedFlowComment: "Cannot have a flow comment inside another flow comment.",
      PatternIsOptional: {
        message: "A binding pattern parameter cannot be optional in an implementation signature."
      },
      SetterMayNotHaveThisParam: "A setter cannot have a `this` parameter.",
      SpreadVariance: "Spread properties cannot have variance.",
      ThisParamAnnotationRequired: "A type annotation is required for the `this` parameter.",
      ThisParamBannedInConstructor: "Constructors cannot have a `this` parameter; constructors don't bind `this` like other functions.",
      ThisParamMayNotBeOptional: "The `this` parameter cannot be optional.",
      ThisParamMustBeFirst: "The `this` parameter must be the first function parameter.",
      ThisParamNoDefault: "The `this` parameter may not have a default value.",
      TypeBeforeInitializer: "Type annotations must come before default assignments, e.g. instead of `age = 25: number` use `age: number = 25`.",
      TypeCastInPattern: "The type cast expression is expected to be wrapped with parenthesis.",
      UnexpectedExplicitInexactInObject: "Explicit inexact syntax must appear at the end of an inexact object.",
      UnexpectedReservedType: ({
        reservedType
      }) => `Unexpected reserved type ${reservedType}.`,
      UnexpectedReservedUnderscore: "`_` is only allowed as a type argument to call or new.",
      UnexpectedSpaceBetweenModuloChecks: "Spaces between `%` and `checks` are not allowed here.",
      UnexpectedSpreadType: "Spread operator cannot appear in class or interface definitions.",
      UnexpectedSubtractionOperand: 'Unexpected token, expected "number" or "bigint".',
      UnexpectedTokenAfterTypeParameter: "Expected an arrow function after this type parameter declaration.",
      UnexpectedTypeParameterBeforeAsyncArrowFunction: "Type parameters must come after the async keyword, e.g. instead of `<T> async () => {}`, use `async <T>() => {}`.",
      UnsupportedDeclareExportKind: ({
        unsupportedExportKind,
        suggestion
      }) => `\`declare export ${unsupportedExportKind}\` is not supported. Use \`${suggestion}\` instead.`,
      UnsupportedStatementInDeclareModule: "Only declares and type imports are allowed inside declare module.",
      UnterminatedFlowComment: "Unterminated flow-comment."
    };
    FlowErrors = ParseErrorEnum`flow`(FlowErrorTemplates);
    exportSuggestions = {
      const: "declare export var",
      let: "declare export var",
      type: "export type",
      interface: "export interface"
    };
    FLOW_PRAGMA_REGEX = /\*?\s*@((?:no)?flow)\b/;
    flow = (superClass) => class FlowParserMixin extends superClass {
      flowPragma = void 0;
      getScopeHandler() {
        return FlowScopeHandler;
      }
      shouldParseTypes() {
        return this.getPluginOption("flow", "all") || this.flowPragma === "flow";
      }
      finishToken(type, val) {
        if (type !== 133 && type !== 9 && type !== 24) {
          if (this.flowPragma === void 0) {
            this.flowPragma = null;
          }
        }
        super.finishToken(type, val);
      }
      addComment(comment) {
        if (this.flowPragma === void 0) {
          const matches = FLOW_PRAGMA_REGEX.exec(comment.value);
          if (!matches) ;
          else if (matches[1] === "flow") {
            this.flowPragma = "flow";
          } else if (matches[1] === "noflow") {
            this.flowPragma = "noflow";
          } else {
            throw new Error("Unexpected flow pragma");
          }
        }
        super.addComment(comment);
      }
      flowParseTypeInitialiser(tok) {
        const oldInType = this.state.inType;
        this.state.inType = true;
        this.expect(tok || 10);
        const type = this.flowParseType();
        this.state.inType = oldInType;
        return type;
      }
      flowParsePredicate() {
        const node = this.startNode();
        const moduloLoc = this.state.startLoc;
        this.next();
        this.expectContextual(109);
        if (this.state.lastTokStartLoc.index > moduloLoc.index + 1) {
          this.raise(FlowErrors.UnexpectedSpaceBetweenModuloChecks, moduloLoc);
        }
        if (this.eat(6)) {
          node.value = super.parseExpression();
          this.expect(7);
          return this.finishNode(node, "DeclaredPredicate");
        } else {
          return this.finishNode(node, "InferredPredicate");
        }
      }
      flowParseTypeAndPredicateInitialiser(allowLonePredicate) {
        const oldInType = this.state.inType;
        this.state.inType = true;
        this.expect(10);
        let type = null;
        let predicate = null;
        if (allowLonePredicate && this.match(50)) {
          this.state.inType = oldInType;
          predicate = this.flowParsePredicate();
        } else {
          type = this.flowParseType();
          this.state.inType = oldInType;
          if (this.match(50)) {
            predicate = this.flowParsePredicate();
          }
        }
        return [type, predicate];
      }
      flowParseDeclareClass(node) {
        this.next();
        this.flowParseInterfaceish(node, true);
        return this.finishNode(node, "DeclareClass");
      }
      flowParseDeclareFunction(node) {
        this.next();
        const id = node.id = this.parseIdentifier();
        const typeNode = this.startNode();
        const typeContainer = this.startNode();
        if (this.match(43)) {
          typeNode.typeParameters = this.flowParseTypeParameterDeclaration();
        } else {
          typeNode.typeParameters = null;
        }
        this.expect(6);
        const tmp = this.flowParseFunctionTypeParams();
        typeNode.params = tmp.params;
        typeNode.rest = tmp.rest;
        typeNode.this = tmp._this;
        this.expect(7);
        [typeNode.returnType, node.predicate] = this.flowParseTypeAndPredicateInitialiser(false);
        typeContainer.typeAnnotation = this.finishNode(typeNode, "FunctionTypeAnnotation");
        id.typeAnnotation = this.finishNode(typeContainer, "TypeAnnotation");
        this.resetEndLocation(id);
        this.semicolon();
        this.scope.declareName(node.id.name, 2048, node.id.start);
        return this.finishNode(node, "DeclareFunction");
      }
      flowParseDeclare(node, insideModule) {
        if (this.match(76)) {
          return this.flowParseDeclareClass(node);
        } else if (this.match(64)) {
          return this.flowParseDeclareFunction(node);
        } else if (this.match(70)) {
          return this.flowParseDeclareVariable(node);
        } else if (this.eatContextual(126)) {
          if (this.match(12)) {
            return this.flowParseDeclareModuleExports(node);
          } else {
            if (insideModule) {
              this.raise(FlowErrors.NestedDeclareModule, this.state.lastTokStartLoc);
            }
            return this.flowParseDeclareModule(node);
          }
        } else if (this.isContextual(129)) {
          return this.flowParseDeclareTypeAlias(node);
        } else if (this.isContextual(130)) {
          return this.flowParseDeclareOpaqueType(node);
        } else if (this.isContextual(128)) {
          return this.flowParseDeclareInterface(node);
        } else if (this.match(78)) {
          return this.flowParseDeclareExportDeclaration(node, insideModule);
        }
        throw this.unexpected();
      }
      flowParseDeclareVariable(node) {
        this.next();
        node.id = this.flowParseTypeAnnotatableIdentifier();
        this.scope.declareName(node.id.name, 5, node.id.start);
        this.semicolon();
        return this.finishNode(node, "DeclareVariable");
      }
      flowParseDeclareModule(node) {
        this.scope.enter(0);
        if (this.match(133)) {
          node.id = super.parseExprAtom();
        } else {
          node.id = this.parseIdentifier();
        }
        const bodyNode = this.startNode();
        const body = bodyNode.body = [];
        this.expect(2);
        while (!this.match(4)) {
          const bodyNode2 = this.startNode();
          if (this.match(79)) {
            this.next();
            if (!this.isContextual(129) && !this.match(83)) {
              this.raise(FlowErrors.InvalidNonTypeImportInDeclareModule, this.state.lastTokStartLoc);
            }
            body.push(super.parseImport(bodyNode2));
          } else {
            this.expectContextual(124, FlowErrors.UnsupportedStatementInDeclareModule);
            body.push(this.flowParseDeclare(bodyNode2, true));
          }
        }
        this.scope.exit();
        this.expect(4);
        node.body = this.finishNode(bodyNode, "BlockStatement");
        let kind = null;
        let hasModuleExport = false;
        body.forEach((bodyElement) => {
          if (isEsModuleType(bodyElement)) {
            if (kind === "CommonJS") {
              this.raise(FlowErrors.AmbiguousDeclareModuleKind, bodyElement);
            }
            kind = "ES";
          } else if (bodyElement.type === "DeclareModuleExports") {
            if (hasModuleExport) {
              this.raise(FlowErrors.DuplicateDeclareModuleExports, bodyElement);
            }
            if (kind === "ES") {
              this.raise(FlowErrors.AmbiguousDeclareModuleKind, bodyElement);
            }
            kind = "CommonJS";
            hasModuleExport = true;
          }
        });
        node.kind = kind || "CommonJS";
        return this.finishNode(node, "DeclareModule");
      }
      flowParseDeclareExportDeclaration(node, insideModule) {
        this.expect(78);
        if (this.eat(61)) {
          if (this.match(64) || this.match(76)) {
            node.declaration = this.flowParseDeclare(this.startNode());
          } else {
            node.declaration = this.flowParseType();
            this.semicolon();
          }
          node.default = true;
          return this.finishNode(node, "DeclareExportDeclaration");
        } else {
          if (this.match(71) || this.isLet() || (this.isContextual(129) || this.isContextual(128)) && !insideModule) {
            const label = this.state.value;
            throw this.raise(FlowErrors.UnsupportedDeclareExportKind, this.state.startLoc, {
              unsupportedExportKind: label,
              suggestion: exportSuggestions[label]
            });
          }
          if (this.match(70) || this.match(64) || this.match(76) || this.isContextual(130)) {
            node.declaration = this.flowParseDeclare(this.startNode());
            node.default = false;
            return this.finishNode(node, "DeclareExportDeclaration");
          } else if (this.match(51) || this.match(2) || this.isContextual(128) || this.isContextual(129) || this.isContextual(130)) {
            const result = this.parseExport(node, null);
            if (result.type === "ExportNamedDeclaration") {
              result.default = false;
              delete result.exportKind;
              return this.castNodeTo(result, "DeclareExportDeclaration");
            } else {
              return this.castNodeTo(result, "DeclareExportAllDeclaration");
            }
          }
        }
        throw this.unexpected();
      }
      flowParseDeclareModuleExports(node) {
        this.next();
        this.expectContextual(110);
        node.typeAnnotation = this.flowParseTypeAnnotation();
        this.semicolon();
        return this.finishNode(node, "DeclareModuleExports");
      }
      flowParseDeclareTypeAlias(node) {
        this.next();
        const finished = this.flowParseTypeAlias(node);
        this.castNodeTo(finished, "DeclareTypeAlias");
        return finished;
      }
      flowParseDeclareOpaqueType(node) {
        this.next();
        return this.flowParseOpaqueType(node, true);
      }
      flowParseDeclareInterface(node) {
        this.next();
        this.flowParseInterfaceish(node, false);
        return this.finishNode(node, "DeclareInterface");
      }
      flowParseInterfaceish(node, isClass) {
        node.id = this.flowParseRestrictedIdentifier(!isClass, true);
        this.scope.declareName(node.id.name, isClass ? 17 : 8201, node.id.start);
        if (this.match(43)) {
          node.typeParameters = this.flowParseTypeParameterDeclaration();
        } else {
          node.typeParameters = null;
        }
        node.extends = [];
        if (this.eat(77)) {
          do {
            node.extends.push(this.flowParseInterfaceExtends());
          } while (!isClass && this.eat(8));
        }
        if (isClass) {
          const implemented = [];
          const mixins = [];
          if (this.eatContextual(116)) {
            do {
              mixins.push(this.flowParseInterfaceExtends());
            } while (this.eat(8));
          }
          if (this.eatContextual(112)) {
            do {
              implemented.push(this.flowParseClassImplements());
            } while (this.eat(8));
          }
          node.implements = implemented;
          node.mixins = mixins;
        }
        node.body = this.flowParseObjectType({
          allowStatic: isClass,
          allowExact: false,
          allowSpread: false,
          allowProto: isClass,
          allowInexact: false
        });
      }
      flowParseInterfaceExtends() {
        const node = this.startNode();
        node.id = this.flowParseQualifiedTypeIdentifier();
        if (this.match(43)) {
          node.typeParameters = this.flowParseTypeParameterInstantiation();
        } else {
          node.typeParameters = null;
        }
        return this.finishNode(node, "InterfaceExtends");
      }
      flowParseInterface(node) {
        this.flowParseInterfaceish(node, false);
        return this.finishNode(node, "InterfaceDeclaration");
      }
      checkNotUnderscore(word) {
        if (word === "_") {
          this.raise(FlowErrors.UnexpectedReservedUnderscore, this.state.startLoc);
        }
      }
      checkReservedType(word, startLoc, declaration) {
        if (!reservedTypes.has(word)) return;
        this.raise(declaration ? FlowErrors.AssignReservedType : FlowErrors.UnexpectedReservedType, startLoc, {
          reservedType: word
        });
      }
      flowParseRestrictedIdentifierName(liberal, declaration) {
        this.checkReservedType(this.state.value, this.state.startLoc, declaration);
        return this.parseIdentifierName(liberal);
      }
      flowParseRestrictedIdentifier(liberal, declaration) {
        const node = this.startNode();
        const name = this.flowParseRestrictedIdentifierName(liberal, declaration);
        return this.createIdentifier(node, name);
      }
      flowParseTypeAlias(node) {
        node.id = this.flowParseRestrictedIdentifier(false, true);
        this.scope.declareName(node.id.name, 8201, node.id.start);
        if (this.match(43)) {
          node.typeParameters = this.flowParseTypeParameterDeclaration();
        } else {
          node.typeParameters = null;
        }
        node.right = this.flowParseTypeInitialiser(25);
        this.semicolon();
        return this.finishNode(node, "TypeAlias");
      }
      flowParseOpaqueType(node, declare) {
        this.expectContextual(129);
        node.id = this.flowParseRestrictedIdentifier(true, true);
        this.scope.declareName(node.id.name, 8201, node.id.start);
        if (this.match(43)) {
          node.typeParameters = this.flowParseTypeParameterDeclaration();
        } else {
          node.typeParameters = null;
        }
        node.supertype = null;
        if (this.match(10)) {
          node.supertype = this.flowParseTypeInitialiser(10);
        }
        node.impltype = null;
        if (!declare) {
          node.impltype = this.flowParseTypeInitialiser(25);
        }
        this.semicolon();
        return this.finishNode(node, declare ? "DeclareOpaqueType" : "OpaqueType");
      }
      flowParseTypeParameterBound() {
        if (this.match(10) || this.isContextual(77)) {
          const node = this.startNode();
          this.next();
          node.typeAnnotation = this.flowParseType();
          return this.finishNode(node, "TypeAnnotation");
        }
      }
      flowParseTypeParameter(requireDefault = false) {
        const nodeStartLoc = this.state.startLoc;
        const node = this.startNode();
        const variance = this.flowParseVariance();
        node.name = this.flowParseRestrictedIdentifierName();
        node.variance = variance;
        node.bound = this.flowParseTypeParameterBound();
        if (this.match(25)) {
          this.eat(25);
          node.default = this.flowParseType();
        } else {
          if (requireDefault) {
            this.raise(FlowErrors.MissingTypeParamDefault, nodeStartLoc);
          }
        }
        return this.finishNode(node, "TypeParameter");
      }
      flowParseTypeParameterDeclaration() {
        const oldInType = this.state.inType;
        const node = this.startNode();
        node.params = [];
        this.state.inType = true;
        if (this.match(43) || this.match(141)) {
          this.next();
        } else {
          this.unexpected();
        }
        let defaultRequired = false;
        do {
          const typeParameter = this.flowParseTypeParameter(defaultRequired);
          node.params.push(typeParameter);
          if (typeParameter.default) {
            defaultRequired = true;
          }
          if (!this.match(44)) {
            this.expect(8);
          }
        } while (!this.match(44));
        this.expect(44);
        this.state.inType = oldInType;
        return this.finishNode(node, "TypeParameterDeclaration");
      }
      flowInTopLevelContext(cb) {
        if (this.curContext() !== types.brace) {
          const oldContext = this.state.context;
          this.state.context = [oldContext[0]];
          try {
            return cb();
          } finally {
            this.state.context = oldContext;
          }
        } else {
          return cb();
        }
      }
      flowParseTypeParameterInstantiationInExpression() {
        if (this.reScan_lt() !== 43) return;
        return this.flowParseTypeParameterInstantiation();
      }
      flowParseTypeParameterInstantiation() {
        const node = this.startNode();
        const oldInType = this.state.inType;
        this.state.inType = true;
        node.params = [];
        this.flowInTopLevelContext(() => {
          this.expect(43);
          const oldNoAnonFunctionType = this.state.noAnonFunctionType;
          this.state.noAnonFunctionType = false;
          while (!this.match(44)) {
            node.params.push(this.flowParseType());
            if (!this.match(44)) {
              this.expect(8);
            }
          }
          this.state.noAnonFunctionType = oldNoAnonFunctionType;
        });
        this.state.inType = oldInType;
        if (!this.state.inType && this.curContext() === types.brace) {
          this.reScan_lt_gt();
        }
        this.expect(44);
        return this.finishNode(node, "TypeParameterInstantiation");
      }
      flowParseTypeParameterInstantiationCallOrNew() {
        if (this.reScan_lt() !== 43) return null;
        const node = this.startNode();
        const oldInType = this.state.inType;
        node.params = [];
        this.state.inType = true;
        this.expect(43);
        while (!this.match(44)) {
          node.params.push(this.flowParseTypeOrImplicitInstantiation());
          if (!this.match(44)) {
            this.expect(8);
          }
        }
        this.expect(44);
        this.state.inType = oldInType;
        return this.finishNode(node, "TypeParameterInstantiation");
      }
      flowParseInterfaceType() {
        const node = this.startNode();
        this.expectContextual(128);
        node.extends = [];
        if (this.eat(77)) {
          do {
            node.extends.push(this.flowParseInterfaceExtends());
          } while (this.eat(8));
        }
        node.body = this.flowParseObjectType({
          allowStatic: false,
          allowExact: false,
          allowSpread: false,
          allowProto: false,
          allowInexact: false
        });
        return this.finishNode(node, "InterfaceTypeAnnotation");
      }
      flowParseObjectPropertyKey() {
        return this.match(134) || this.match(133) ? super.parseExprAtom() : this.parseIdentifier(true);
      }
      flowParseObjectTypeIndexer(node, isStatic, variance) {
        node.static = isStatic;
        if (this.lookahead().type === 10) {
          node.id = this.parseIdentifier(true);
          node.key = this.flowParseTypeInitialiser();
        } else {
          node.id = null;
          node.key = this.flowParseType();
        }
        this.expect(1);
        node.value = this.flowParseTypeInitialiser();
        node.variance = variance;
        return this.finishNode(node, "ObjectTypeIndexer");
      }
      flowParseObjectTypeInternalSlot(node, isStatic) {
        node.static = isStatic;
        node.id = this.parseIdentifier(true);
        this.expect(1);
        this.expect(1);
        if (this.match(43) || this.match(6)) {
          node.method = true;
          node.optional = false;
          node.value = this.flowParseObjectTypeMethodish(this.startNodeAtNode(node));
        } else {
          node.method = false;
          if (this.eat(13)) {
            node.optional = true;
          }
          node.value = this.flowParseTypeInitialiser();
        }
        return this.finishNode(node, "ObjectTypeInternalSlot");
      }
      flowParseObjectTypeMethodish(node) {
        node.params = [];
        node.rest = null;
        node.typeParameters = null;
        node.this = null;
        if (this.match(43)) {
          node.typeParameters = this.flowParseTypeParameterDeclaration();
        }
        this.expect(6);
        if (this.match(74)) {
          node.this = this.flowParseFunctionTypeParam(true);
          node.this.name = null;
          if (!this.match(7)) {
            this.expect(8);
          }
        }
        while (!this.match(7) && !this.match(17)) {
          node.params.push(this.flowParseFunctionTypeParam(false));
          if (!this.match(7)) {
            this.expect(8);
          }
        }
        if (this.eat(17)) {
          node.rest = this.flowParseFunctionTypeParam(false);
        }
        this.expect(7);
        node.returnType = this.flowParseTypeInitialiser();
        return this.finishNode(node, "FunctionTypeAnnotation");
      }
      flowParseObjectTypeCallProperty(node, isStatic) {
        const valueNode = this.startNode();
        node.static = isStatic;
        node.value = this.flowParseObjectTypeMethodish(valueNode);
        return this.finishNode(node, "ObjectTypeCallProperty");
      }
      flowParseObjectType({
        allowStatic,
        allowExact,
        allowSpread,
        allowProto,
        allowInexact
      }) {
        const oldInType = this.state.inType;
        this.state.inType = true;
        const nodeStart = this.startNode();
        nodeStart.callProperties = [];
        nodeStart.properties = [];
        nodeStart.indexers = [];
        nodeStart.internalSlots = [];
        let endDelim;
        let exact;
        let inexact = false;
        if (allowExact && this.match(3)) {
          this.expect(3);
          endDelim = 5;
          exact = true;
        } else {
          this.expect(2);
          endDelim = 4;
          exact = false;
        }
        nodeStart.exact = exact;
        while (!this.match(endDelim)) {
          let isStatic = false;
          let protoStartLoc = null;
          let inexactStartLoc = null;
          const node = this.startNode();
          if (allowProto && this.isContextual(117)) {
            const lookahead = this.lookahead();
            if (lookahead.type !== 10 && lookahead.type !== 13) {
              this.next();
              protoStartLoc = this.state.startLoc;
              allowStatic = false;
            }
          }
          if (allowStatic && this.isContextual(103)) {
            const lookahead = this.lookahead();
            if (lookahead.type !== 10 && lookahead.type !== 13) {
              this.next();
              isStatic = true;
            }
          }
          const variance = this.flowParseVariance();
          if (this.eat(0)) {
            if (protoStartLoc != null) {
              this.unexpected(protoStartLoc);
            }
            if (this.eat(0)) {
              if (variance) {
                this.unexpected(variance.start);
              }
              nodeStart.internalSlots.push(this.flowParseObjectTypeInternalSlot(node, isStatic));
            } else {
              nodeStart.indexers.push(this.flowParseObjectTypeIndexer(node, isStatic, variance));
            }
          } else if (this.match(6) || this.match(43)) {
            if (protoStartLoc != null) {
              this.unexpected(protoStartLoc);
            }
            if (variance) {
              this.unexpected(variance.start);
            }
            nodeStart.callProperties.push(this.flowParseObjectTypeCallProperty(node, isStatic));
          } else {
            let kind = "init";
            if (this.isContextual(96) || this.isContextual(101)) {
              const lookahead = this.lookahead();
              if (tokenIsLiteralPropertyName(lookahead.type)) {
                kind = this.state.value;
                this.next();
              }
            }
            const propOrInexact = this.flowParseObjectTypeProperty(node, isStatic, protoStartLoc, variance, kind, allowSpread, allowInexact ?? !exact);
            if (propOrInexact === null) {
              inexact = true;
              inexactStartLoc = this.state.lastTokStartLoc;
            } else {
              nodeStart.properties.push(propOrInexact);
            }
          }
          this.flowObjectTypeSemicolon();
          if (inexactStartLoc && !this.match(4) && !this.match(5)) {
            this.raise(FlowErrors.UnexpectedExplicitInexactInObject, inexactStartLoc);
          }
        }
        this.expect(endDelim);
        if (allowSpread) {
          nodeStart.inexact = inexact;
        }
        const out = this.finishNode(nodeStart, "ObjectTypeAnnotation");
        this.state.inType = oldInType;
        return out;
      }
      flowParseObjectTypeProperty(node, isStatic, protoStartLoc, variance, kind, allowSpread, allowInexact) {
        if (this.eat(17)) {
          const isInexactToken = this.match(8) || this.match(9) || this.match(4) || this.match(5);
          if (isInexactToken) {
            if (!allowSpread) {
              this.raise(FlowErrors.InexactInsideNonObject, this.state.lastTokStartLoc);
            } else if (!allowInexact) {
              this.raise(FlowErrors.InexactInsideExact, this.state.lastTokStartLoc);
            }
            if (variance) {
              this.raise(FlowErrors.InexactVariance, variance);
            }
            return null;
          }
          if (!allowSpread) {
            this.raise(FlowErrors.UnexpectedSpreadType, this.state.lastTokStartLoc);
          }
          if (protoStartLoc != null) {
            this.unexpected(protoStartLoc);
          }
          if (variance) {
            this.raise(FlowErrors.SpreadVariance, variance);
          }
          node.argument = this.flowParseType();
          return this.finishNode(node, "ObjectTypeSpreadProperty");
        } else {
          node.key = this.flowParseObjectPropertyKey();
          node.static = isStatic;
          node.proto = protoStartLoc != null;
          node.kind = kind;
          let optional = false;
          if (this.match(43) || this.match(6)) {
            node.method = true;
            if (protoStartLoc != null) {
              this.unexpected(protoStartLoc);
            }
            if (variance) {
              this.unexpected(variance.start);
            }
            node.value = this.flowParseObjectTypeMethodish(this.startNodeAtNode(node));
            if (kind === "get" || kind === "set") {
              this.flowCheckGetterSetterParams(node);
            } else if (!isStatic && !allowSpread && node.key.name === "constructor" && node.value.this) {
              this.raise(FlowErrors.ThisParamBannedInConstructor, node.value.this);
            }
          } else {
            if (kind !== "init") this.unexpected();
            node.method = false;
            if (this.eat(13)) {
              optional = true;
            }
            node.value = this.flowParseTypeInitialiser();
            node.variance = variance;
          }
          node.optional = optional;
          return this.finishNode(node, "ObjectTypeProperty");
        }
      }
      flowCheckGetterSetterParams(property) {
        const paramCount = property.kind === "get" ? 0 : 1;
        const value2 = property.value;
        const length = value2.params.length + (value2.rest ? 1 : 0);
        if (value2.this) {
          this.raise(property.kind === "get" ? FlowErrors.GetterMayNotHaveThisParam : FlowErrors.SetterMayNotHaveThisParam, value2.this);
        }
        if (length !== paramCount) {
          this.raise(property.kind === "get" ? Errors.BadGetterArity : Errors.BadSetterArity, property);
        }
        if (property.kind === "set" && value2.rest) {
          this.raise(Errors.BadSetterRestParameter, property);
        }
      }
      flowObjectTypeSemicolon() {
        if (!this.eat(9) && !this.eat(8) && !this.match(4) && !this.match(5)) {
          this.unexpected();
        }
      }
      flowParseQualifiedTypeIdentifier(startLoc, id) {
        startLoc ??= this.state.startLoc;
        let node = id || this.flowParseRestrictedIdentifier(true);
        while (this.eat(12)) {
          const node2 = this.startNodeAt(startLoc);
          node2.qualification = node;
          node2.id = this.flowParseRestrictedIdentifier(true);
          node = this.finishNode(node2, "QualifiedTypeIdentifier");
        }
        return node;
      }
      flowParseGenericType(startLoc, id) {
        const node = this.startNodeAt(startLoc);
        node.typeParameters = null;
        node.id = this.flowParseQualifiedTypeIdentifier(startLoc, id);
        if (this.match(43)) {
          node.typeParameters = this.flowParseTypeParameterInstantiation();
        }
        return this.finishNode(node, "GenericTypeAnnotation");
      }
      flowParseTypeofType() {
        const node = this.startNode();
        this.expect(83);
        node.argument = this.flowParsePrimaryType();
        return this.finishNode(node, "TypeofTypeAnnotation");
      }
      flowParseTupleType() {
        const node = this.startNode();
        node.types = [];
        this.expect(0);
        while (this.state.pos < this.length && !this.match(1)) {
          node.types.push(this.flowParseType());
          if (this.match(1)) break;
          this.expect(8);
        }
        this.expect(1);
        return this.finishNode(node, "TupleTypeAnnotation");
      }
      flowParseFunctionTypeParam(first) {
        let name = null;
        let optional = false;
        let typeAnnotation;
        const node = this.startNode();
        const lh = this.lookahead();
        const isThis = this.state.type === 74;
        if (lh.type === 10 || lh.type === 13) {
          if (isThis && !first) {
            this.raise(FlowErrors.ThisParamMustBeFirst, node);
          }
          name = this.parseIdentifier(isThis);
          if (this.eat(13)) {
            optional = true;
            if (isThis) {
              this.raise(FlowErrors.ThisParamMayNotBeOptional, node);
            }
          }
          typeAnnotation = this.flowParseTypeInitialiser();
        } else {
          typeAnnotation = this.flowParseType();
        }
        node.name = name;
        node.optional = optional;
        node.typeAnnotation = typeAnnotation;
        return this.finishNode(node, "FunctionTypeParam");
      }
      reinterpretTypeAsFunctionTypeParam(type) {
        const node = this.startNodeAtNode(type);
        node.name = null;
        node.optional = false;
        node.typeAnnotation = type;
        return this.finishNode(node, "FunctionTypeParam");
      }
      flowParseFunctionTypeParams(params = []) {
        let rest = null;
        let _this = null;
        if (this.match(74)) {
          _this = this.flowParseFunctionTypeParam(true);
          _this.name = null;
          if (!this.match(7)) {
            this.expect(8);
          }
        }
        while (!this.match(7) && !this.match(17)) {
          params.push(this.flowParseFunctionTypeParam(false));
          if (!this.match(7)) {
            this.expect(8);
          }
        }
        if (this.eat(17)) {
          rest = this.flowParseFunctionTypeParam(false);
        }
        return {
          params,
          rest,
          _this
        };
      }
      flowIdentToTypeAnnotation(startLoc, node, id) {
        switch (id.name) {
          case "any":
            return this.finishNode(node, "AnyTypeAnnotation");
          case "bool":
          case "boolean":
            return this.finishNode(node, "BooleanTypeAnnotation");
          case "mixed":
            return this.finishNode(node, "MixedTypeAnnotation");
          case "empty":
            return this.finishNode(node, "EmptyTypeAnnotation");
          case "number":
            return this.finishNode(node, "NumberTypeAnnotation");
          case "string":
            return this.finishNode(node, "StringTypeAnnotation");
          case "symbol":
            return this.finishNode(node, "SymbolTypeAnnotation");
          default:
            this.checkNotUnderscore(id.name);
            return this.flowParseGenericType(startLoc, id);
        }
      }
      flowParsePrimaryType() {
        const startLoc = this.state.startLoc;
        const node = this.startNode();
        let tmp;
        let type;
        let isGroupedType = false;
        const oldNoAnonFunctionType = this.state.noAnonFunctionType;
        switch (this.state.type) {
          case 2:
            return this.flowParseObjectType({
              allowStatic: false,
              allowExact: false,
              allowSpread: true,
              allowProto: false,
              allowInexact: true
            });
          case 3:
            return this.flowParseObjectType({
              allowStatic: false,
              allowExact: true,
              allowSpread: true,
              allowProto: false,
              allowInexact: false
            });
          case 0:
            this.state.noAnonFunctionType = false;
            type = this.flowParseTupleType();
            this.state.noAnonFunctionType = oldNoAnonFunctionType;
            return type;
          case 43: {
            const node2 = this.startNode();
            node2.typeParameters = this.flowParseTypeParameterDeclaration();
            this.expect(6);
            tmp = this.flowParseFunctionTypeParams();
            node2.params = tmp.params;
            node2.rest = tmp.rest;
            node2.this = tmp._this;
            this.expect(7);
            this.expect(15);
            node2.returnType = this.flowParseType();
            return this.finishNode(node2, "FunctionTypeAnnotation");
          }
          case 6: {
            const node2 = this.startNode();
            this.next();
            if (!this.match(7) && !this.match(17)) {
              if (tokenIsIdentifier(this.state.type) || this.match(74)) {
                const token = this.lookahead().type;
                isGroupedType = token !== 13 && token !== 10;
              } else {
                isGroupedType = true;
              }
            }
            if (isGroupedType) {
              this.state.noAnonFunctionType = false;
              type = this.flowParseType();
              this.state.noAnonFunctionType = oldNoAnonFunctionType;
              if (this.state.noAnonFunctionType || !(this.match(8) || this.match(7) && this.lookahead().type === 15)) {
                this.expect(7);
                return type;
              } else {
                this.eat(8);
              }
            }
            if (type) {
              tmp = this.flowParseFunctionTypeParams([this.reinterpretTypeAsFunctionTypeParam(type)]);
            } else {
              tmp = this.flowParseFunctionTypeParams();
            }
            node2.params = tmp.params;
            node2.rest = tmp.rest;
            node2.this = tmp._this;
            this.expect(7);
            this.expect(15);
            node2.returnType = this.flowParseType();
            node2.typeParameters = null;
            return this.finishNode(node2, "FunctionTypeAnnotation");
          }
          case 133:
            return this.parseLiteral(this.state.value, "StringLiteralTypeAnnotation");
          case 81:
          case 82:
            node.value = this.match(81);
            this.next();
            return this.finishNode(node, "BooleanLiteralTypeAnnotation");
          case 49:
            if (this.state.value === "-") {
              this.next();
              if (this.match(134)) {
                return this.parseLiteralAtNode(-this.state.value, "NumberLiteralTypeAnnotation", node);
              }
              if (this.match(135)) {
                return this.parseLiteralAtNode(-this.state.value, "BigIntLiteralTypeAnnotation", node);
              }
              throw this.raise(FlowErrors.UnexpectedSubtractionOperand, this.state.startLoc);
            }
            throw this.unexpected();
          case 134:
            return this.parseLiteral(this.state.value, "NumberLiteralTypeAnnotation");
          case 135:
            return this.parseLiteral(this.state.value, "BigIntLiteralTypeAnnotation");
          case 84:
            this.next();
            return this.finishNode(node, "VoidTypeAnnotation");
          case 80:
            this.next();
            return this.finishNode(node, "NullLiteralTypeAnnotation");
          case 74:
            this.next();
            return this.finishNode(node, "ThisTypeAnnotation");
          case 51:
            this.next();
            return this.finishNode(node, "ExistsTypeAnnotation");
          case 83:
            return this.flowParseTypeofType();
          default:
            if (tokenIsKeyword(this.state.type)) {
              const label = tokenLabelName(this.state.type);
              this.next();
              return super.createIdentifier(node, label);
            } else if (tokenIsIdentifier(this.state.type)) {
              if (this.isContextual(128)) {
                return this.flowParseInterfaceType();
              }
              return this.flowIdentToTypeAnnotation(startLoc, node, this.parseIdentifier());
            }
        }
        throw this.unexpected();
      }
      flowParsePostfixType() {
        const startLoc = this.state.startLoc;
        let type = this.flowParsePrimaryType();
        let seenOptionalIndexedAccess = false;
        while ((this.match(0) || this.match(14)) && !this.canInsertSemicolon()) {
          const node = this.startNodeAt(startLoc);
          const optional = this.eat(14);
          seenOptionalIndexedAccess = seenOptionalIndexedAccess || optional;
          this.expect(0);
          if (!optional && this.match(1)) {
            node.elementType = type;
            this.next();
            type = this.finishNode(node, "ArrayTypeAnnotation");
          } else {
            node.objectType = type;
            node.indexType = this.flowParseType();
            this.expect(1);
            if (seenOptionalIndexedAccess) {
              node.optional = optional;
              type = this.finishNode(node, "OptionalIndexedAccessType");
            } else {
              type = this.finishNode(node, "IndexedAccessType");
            }
          }
        }
        return type;
      }
      flowParsePrefixType() {
        const node = this.startNode();
        if (this.eat(13)) {
          node.typeAnnotation = this.flowParsePrefixType();
          return this.finishNode(node, "NullableTypeAnnotation");
        } else {
          return this.flowParsePostfixType();
        }
      }
      flowParseAnonFunctionWithoutParens() {
        const param = this.flowParsePrefixType();
        if (!this.state.noAnonFunctionType && this.eat(15)) {
          const node = this.startNodeAtNode(param);
          node.params = [this.reinterpretTypeAsFunctionTypeParam(param)];
          node.rest = null;
          node.this = null;
          node.returnType = this.flowParseType();
          node.typeParameters = null;
          return this.finishNode(node, "FunctionTypeAnnotation");
        }
        return param;
      }
      flowParseIntersectionType() {
        const node = this.startNode();
        this.eat(41);
        const type = this.flowParseAnonFunctionWithoutParens();
        node.types = [type];
        while (this.eat(41)) {
          node.types.push(this.flowParseAnonFunctionWithoutParens());
        }
        return node.types.length === 1 ? type : this.finishNode(node, "IntersectionTypeAnnotation");
      }
      flowParseUnionType() {
        const node = this.startNode();
        this.eat(39);
        const type = this.flowParseIntersectionType();
        node.types = [type];
        while (this.eat(39)) {
          node.types.push(this.flowParseIntersectionType());
        }
        return node.types.length === 1 ? type : this.finishNode(node, "UnionTypeAnnotation");
      }
      flowParseType() {
        const oldInType = this.state.inType;
        this.state.inType = true;
        const type = this.flowParseUnionType();
        this.state.inType = oldInType;
        return type;
      }
      flowParseTypeOrImplicitInstantiation() {
        if (this.state.type === 131 && this.state.value === "_") {
          const startLoc = this.state.startLoc;
          const node = this.parseIdentifier();
          return this.flowParseGenericType(startLoc, node);
        } else {
          return this.flowParseType();
        }
      }
      flowParseTypeAnnotation() {
        const node = this.startNode();
        node.typeAnnotation = this.flowParseTypeInitialiser();
        return this.finishNode(node, "TypeAnnotation");
      }
      flowParseTypeAnnotatableIdentifier() {
        const node = this.startNode();
        const name = this.parseIdentifierName();
        if (this.match(10)) {
          node.typeAnnotation = this.flowParseTypeAnnotation();
        }
        return this.createIdentifier(node, name);
      }
      typeCastToParameter(node) {
        node.expression.typeAnnotation = node.typeAnnotation;
        this.resetEndLocationFromNode(node.expression, node.typeAnnotation);
        return node.expression;
      }
      flowParseVariance() {
        let variance = null;
        if (this.match(49)) {
          variance = this.startNode();
          if (this.state.value === "+") {
            variance.kind = "plus";
          } else {
            variance.kind = "minus";
          }
          this.next();
          return this.finishNode(variance, "Variance");
        }
        return variance;
      }
      parseFunctionBody(node, allowExpressionBody, isMethod = false) {
        if (allowExpressionBody) {
          this.forwardNoArrowParamsConversionAt(node, () => super.parseFunctionBody(node, true, isMethod));
          return;
        }
        super.parseFunctionBody(node, false, isMethod);
      }
      parseFunctionBodyAndFinish(node, type, isMethod = false) {
        if (this.match(10)) {
          const typeNode = this.startNode();
          if (type === "FunctionDeclaration" || type === "FunctionExpression" || type === "ArrowFunctionExpression") {
            [typeNode.typeAnnotation, node.predicate] = this.flowParseTypeAndPredicateInitialiser(true);
          } else {
            typeNode.typeAnnotation = this.flowParseTypeInitialiser();
          }
          node.returnType = typeNode.typeAnnotation ? this.finishNode(typeNode, "TypeAnnotation") : null;
        }
        return super.parseFunctionBodyAndFinish(node, type, isMethod);
      }
      parseStatementLike(flags) {
        if (this.state.strict && this.isContextual(128)) {
          const lookahead = this.lookahead();
          if (tokenIsKeywordOrIdentifier(lookahead.type)) {
            const node = this.startNode();
            this.next();
            return this.flowParseInterface(node);
          }
        } else if (this.isContextual(125)) {
          const node = this.startNode();
          this.next();
          return this.flowParseEnumDeclaration(node);
        }
        const stmt = super.parseStatementLike(flags);
        if (this.flowPragma === void 0 && !this.isValidDirective(stmt)) {
          this.flowPragma = null;
        }
        return stmt;
      }
      parseExpressionStatement(node, expr, flags) {
        if (expr.type === "Identifier") {
          if (expr.name === "declare") {
            if (this.match(76) || tokenIsIdentifier(this.state.type) || this.match(64) || this.match(70) || this.match(78)) {
              return this.flowParseDeclare(node);
            }
          } else if (tokenIsIdentifier(this.state.type)) {
            if (expr.name === "interface") {
              return this.flowParseInterface(node);
            } else if (expr.name === "type") {
              return this.flowParseTypeAlias(node);
            } else if (expr.name === "opaque") {
              return this.flowParseOpaqueType(node, false);
            }
          }
        }
        return super.parseExpressionStatement(node, expr, flags);
      }
      shouldParseExportDeclaration() {
        const {
          type
        } = this.state;
        if (type === 125 || tokenIsFlowInterfaceOrTypeOrOpaque(type)) {
          return !this.state.containsEsc;
        }
        return super.shouldParseExportDeclaration();
      }
      isExportDefaultSpecifier() {
        const {
          type
        } = this.state;
        if (type === 125 || tokenIsFlowInterfaceOrTypeOrOpaque(type)) {
          return this.state.containsEsc;
        }
        return super.isExportDefaultSpecifier();
      }
      parseExportDefaultExpression() {
        if (this.isContextual(125)) {
          const node = this.startNode();
          this.next();
          return this.flowParseEnumDeclaration(node);
        }
        return super.parseExportDefaultExpression();
      }
      parseConditional(expr, startLoc, refExpressionErrors) {
        if (!this.match(13)) return expr;
        if (refExpressionErrors != null) {
          const nextCh = this.lookaheadCharCode();
          if (nextCh === 44 || nextCh === 61 || nextCh === 58 || nextCh === 41) {
            this.setOptionalParametersError(refExpressionErrors);
            return expr;
          }
        }
        this.expect(13);
        const state = this.state.clone();
        const node = this.startNodeAt(startLoc);
        let {
          consequent,
          failed
        } = this.tryParseConditionalConsequent();
        const result = this.getArrowLikeExpressions(consequent);
        let valid = result[0];
        const invalid = result[1];
        if (failed || invalid.length > 0) {
          if (invalid.length > 0) {
            this.state = state;
            for (let i = 0; i < invalid.length; i++) {
              this.noArrowAt.add(this.offsetToSourcePos(invalid[i].start));
            }
            ({
              consequent,
              failed
            } = this.tryParseConditionalConsequent());
            [valid] = this.getArrowLikeExpressions(consequent);
          }
          if (failed && valid.length > 1) {
            this.raise(FlowErrors.AmbiguousConditionalArrow, state.startLoc);
          }
          if (failed && valid.length === 1) {
            this.state = state;
            this.noArrowAt.add(this.offsetToSourcePos(valid[0].start));
            ({
              consequent
            } = this.tryParseConditionalConsequent());
          }
        }
        this.getArrowLikeExpressions(consequent, true);
        this.expect(10);
        node.test = expr;
        node.consequent = consequent;
        node.alternate = this.forwardNoArrowParamsConversionAt(node, () => this.parseMaybeAssign());
        return this.finishNode(node, "ConditionalExpression");
      }
      tryParseConditionalConsequent() {
        this.state.noArrowParamsConversionAt.push(this.state.start);
        const consequent = this.parseMaybeAssignAllowIn();
        const failed = !this.match(10);
        this.state.noArrowParamsConversionAt.pop();
        return {
          consequent,
          failed
        };
      }
      getArrowLikeExpressions(node, disallowInvalid) {
        const stack = [node];
        const arrows = [];
        while (stack.length !== 0) {
          const node2 = stack.pop();
          if (node2.type === "ArrowFunctionExpression") {
            if (node2.typeParameters || !node2.returnType) {
              this.finishArrowValidation(node2);
            } else {
              arrows.push(node2);
            }
            if (node2.body.type !== "BlockStatement") {
              stack.push(node2.body);
            }
          } else if (node2.type === "ConditionalExpression") {
            stack.push(node2.consequent);
            stack.push(node2.alternate);
          }
        }
        if (disallowInvalid) {
          arrows.forEach((node2) => this.finishArrowValidation(node2));
          return [arrows, []];
        }
        return partition(arrows, (node2) => node2.params.every((param) => this.isAssignable(param, true)));
      }
      finishArrowValidation(node) {
        this.toAssignableList(node.params, node.extra?.trailingCommaLoc, false);
        this.scope.enter(514 | 4);
        super.checkParams(node, false, true);
        this.scope.exit();
      }
      forwardNoArrowParamsConversionAt(node, parse2) {
        let result;
        if (this.state.noArrowParamsConversionAt.includes(this.offsetToSourcePos(node.start))) {
          this.state.noArrowParamsConversionAt.push(this.state.start);
          result = parse2();
          this.state.noArrowParamsConversionAt.pop();
        } else {
          result = parse2();
        }
        return result;
      }
      parseParenItem(node, startLoc) {
        const newNode = super.parseParenItem(node, startLoc);
        if (this.eat(13)) {
          newNode.optional = true;
          this.resetEndLocation(node);
        }
        if (this.match(10)) {
          const typeCastNode = this.startNodeAt(startLoc);
          typeCastNode.expression = newNode;
          typeCastNode.typeAnnotation = this.flowParseTypeAnnotation();
          return this.finishNode(typeCastNode, "TypeCastExpression");
        }
        return newNode;
      }
      assertModuleNodeAllowed(node) {
        if (node.type === "ImportDeclaration" && (node.importKind === "type" || node.importKind === "typeof") || node.type === "ExportNamedDeclaration" && node.exportKind === "type" || node.type === "ExportAllDeclaration" && node.exportKind === "type") {
          return;
        }
        super.assertModuleNodeAllowed(node);
      }
      parseExportDeclaration(node) {
        if (this.isContextual(129)) {
          node.exportKind = "type";
          const declarationNode = this.startNode();
          this.next();
          if (this.match(2)) {
            node.specifiers = this.parseExportSpecifiers(true);
            super.parseExportFrom(node);
            return null;
          } else {
            return this.flowParseTypeAlias(declarationNode);
          }
        } else if (this.isContextual(130)) {
          node.exportKind = "type";
          const declarationNode = this.startNode();
          this.next();
          return this.flowParseOpaqueType(declarationNode, false);
        } else if (this.isContextual(128)) {
          node.exportKind = "type";
          const declarationNode = this.startNode();
          this.next();
          return this.flowParseInterface(declarationNode);
        } else if (this.isContextual(125)) {
          node.exportKind = "value";
          const declarationNode = this.startNode();
          this.next();
          return this.flowParseEnumDeclaration(declarationNode);
        } else {
          return super.parseExportDeclaration(node);
        }
      }
      eatExportStar(node) {
        if (super.eatExportStar(node)) return true;
        if (this.isContextual(129) && this.lookahead().type === 51) {
          node.exportKind = "type";
          this.next();
          this.next();
          return true;
        }
        return false;
      }
      maybeParseExportNamespaceSpecifier(node) {
        const {
          startLoc
        } = this.state;
        const hasNamespace = super.maybeParseExportNamespaceSpecifier(node);
        if (hasNamespace && node.exportKind === "type") {
          this.unexpected(startLoc);
        }
        return hasNamespace;
      }
      maybeParseExportNamedSpecifiers(node) {
        if (!super.maybeParseExportNamedSpecifiers(node)) return false;
        const specifier = node.specifiers[node.specifiers.length - 1];
        if (node.exportKind === "type" && specifier?.type === "ExportNamespaceSpecifier") {
          this.unexpected(specifier.start);
        }
        return true;
      }
      parseClassId(node, isStatement, optionalId) {
        if ((!isStatement || optionalId) && this.isContextual(112)) {
          node.id = null;
          return;
        }
        super.parseClassId(node, isStatement, optionalId);
        if (this.match(43)) {
          node.typeParameters = this.flowParseTypeParameterDeclaration();
        }
      }
      parseClassMember(classBody, member, state) {
        const {
          startLoc
        } = this.state;
        if (this.isContextual(124)) {
          if (super.parseClassMemberFromModifier(classBody, member)) {
            return;
          }
          member.declare = true;
        }
        super.parseClassMember(classBody, member, state);
        if (member.declare) {
          if (member.type !== "ClassProperty" && member.type !== "ClassPrivateProperty" && member.type !== "PropertyDefinition") {
            this.raise(FlowErrors.DeclareClassElement, startLoc);
          } else if (member.value) {
            this.raise(FlowErrors.DeclareClassFieldInitializer, member.value);
          }
        }
      }
      isIterator(word) {
        return word === "iterator" || word === "asyncIterator";
      }
      readIterator() {
        const word = super.readWord1();
        const fullWord = "@@" + word;
        if (!this.isIterator(word) || !this.state.inType) {
          this.raise(Errors.InvalidIdentifier, this.state.curPosition(), {
            identifierName: fullWord
          });
        }
        this.finishToken(131, fullWord);
      }
      getTokenFromCode(code2) {
        const next = this.input.charCodeAt(this.state.pos + 1);
        if (code2 === 123 && next === 124) {
          this.finishOp(3, 2);
        } else if (this.state.inType && (code2 === 62 || code2 === 60)) {
          this.finishOp(code2 === 62 ? 44 : 43, 1);
        } else if (this.state.inType && code2 === 63) {
          if (next === 46) {
            this.finishOp(14, 2);
          } else {
            this.finishOp(13, 1);
          }
        } else if (isIteratorStart(code2, next, this.input.charCodeAt(this.state.pos + 2))) {
          this.state.pos += 2;
          this.readIterator();
        } else {
          super.getTokenFromCode(code2);
        }
      }
      isAssignable(node, isBinding) {
        if (node.type === "TypeCastExpression") {
          return this.isAssignable(node.expression, isBinding);
        } else {
          return super.isAssignable(node, isBinding);
        }
      }
      toAssignable(node, isLHS = false) {
        if (!isLHS && node.type === "AssignmentExpression" && node.left.type === "TypeCastExpression") {
          node.left = this.typeCastToParameter(node.left);
        }
        super.toAssignable(node, isLHS);
      }
      toAssignableListItem(exprList, index, isLHS) {
        const node = exprList[index];
        if (node.type === "TypeCastExpression") {
          exprList[index] = this.typeCastToParameter(node);
        }
        super.toAssignableListItem(exprList, index, isLHS);
      }
      toReferencedList(exprList, isParenthesizedExpr) {
        for (let i = 0; i < exprList.length; i++) {
          const expr = exprList[i];
          if (expr?.type === "TypeCastExpression" && !expr.extra?.parenthesized && (exprList.length > 1 || !isParenthesizedExpr)) {
            this.raise(FlowErrors.TypeCastInPattern, expr.typeAnnotation);
          }
        }
        return exprList;
      }
      parseArrayLike(close, refExpressionErrors) {
        const node = super.parseArrayLike(close, refExpressionErrors);
        if (node.type === "ArrayExpression") {
          this.toReferencedList(node.elements);
        }
        return node;
      }
      isValidLVal(type, disallowCallExpression, isParenthesized, binding) {
        return type === "TypeCastExpression" || super.isValidLVal(type, disallowCallExpression, isParenthesized, binding);
      }
      parseClassProperty(node) {
        if (this.match(10)) {
          node.typeAnnotation = this.flowParseTypeAnnotation();
        }
        return super.parseClassProperty(node);
      }
      parseClassPrivateProperty(node) {
        if (this.match(10)) {
          node.typeAnnotation = this.flowParseTypeAnnotation();
        }
        return super.parseClassPrivateProperty(node);
      }
      isClassMethod() {
        return this.match(43) || super.isClassMethod();
      }
      isClassProperty() {
        return this.match(10) || super.isClassProperty();
      }
      isNonstaticConstructor(method) {
        return !this.match(10) && super.isNonstaticConstructor(method);
      }
      pushClassMethod(classBody, method, isGenerator, isAsync, isConstructor, allowsDirectSuper) {
        if (method.variance) {
          this.unexpected(method.variance.start);
        }
        delete method.variance;
        if (this.match(43)) {
          method.typeParameters = this.flowParseTypeParameterDeclaration();
        }
        super.pushClassMethod(classBody, method, isGenerator, isAsync, isConstructor, allowsDirectSuper);
        if (method.params && isConstructor) {
          const params = method.params;
          if (params.length > 0 && this.isThisParam(params[0])) {
            this.raise(FlowErrors.ThisParamBannedInConstructor, method);
          }
        } else if (method.type === "MethodDefinition" && isConstructor && method.value.params) {
          const params = method.value.params;
          if (params.length > 0 && this.isThisParam(params[0])) {
            this.raise(FlowErrors.ThisParamBannedInConstructor, method);
          }
        }
      }
      pushClassPrivateMethod(classBody, method, isGenerator, isAsync) {
        if (method.variance) {
          this.unexpected(method.variance.start);
        }
        delete method.variance;
        if (this.match(43)) {
          method.typeParameters = this.flowParseTypeParameterDeclaration();
        }
        super.pushClassPrivateMethod(classBody, method, isGenerator, isAsync);
      }
      flowParseClassImplements() {
        const node = this.startNode();
        node.id = this.flowParseRestrictedIdentifier(true);
        if (this.match(43)) {
          node.typeParameters = this.flowParseTypeParameterInstantiation();
        } else {
          node.typeParameters = null;
        }
        return this.finishNode(node, "ClassImplements");
      }
      parseClassSuper(node) {
        super.parseClassSuper(node);
        if (node.superClass && (this.match(43) || this.match(47))) {
          node.superTypeArguments = this.flowParseTypeParameterInstantiationInExpression();
        }
        if (this.eatContextual(112)) {
          const implemented = node.implements = [];
          do {
            implemented.push(this.flowParseClassImplements());
          } while (this.eat(8));
        }
      }
      checkGetterSetterParams(method) {
        super.checkGetterSetterParams(method);
        const params = this.getObjectOrClassMethodParams(method);
        if (params.length > 0) {
          const param = params[0];
          if (this.isThisParam(param) && method.kind === "get") {
            this.raise(FlowErrors.GetterMayNotHaveThisParam, param);
          } else if (this.isThisParam(param)) {
            this.raise(FlowErrors.SetterMayNotHaveThisParam, param);
          }
        }
      }
      parsePropertyNamePrefixOperator(node) {
        node.variance = this.flowParseVariance();
      }
      parseObjPropValue(prop, startLoc, isGenerator, isAsync, isPattern, isAccessor, refExpressionErrors) {
        if (prop.variance) {
          this.unexpected(prop.variance.start);
        }
        delete prop.variance;
        let typeParameters;
        if (this.match(43) && !isAccessor) {
          typeParameters = this.flowParseTypeParameterDeclaration();
          if (!this.match(6)) this.unexpected();
        }
        const result = super.parseObjPropValue(prop, startLoc, isGenerator, isAsync, isPattern, isAccessor, refExpressionErrors);
        if (typeParameters) {
          (result.value || result).typeParameters = typeParameters;
        }
        return result;
      }
      parseFunctionParamType(param) {
        if (this.eat(13)) {
          if (param.type !== "Identifier") {
            this.raise(FlowErrors.PatternIsOptional, param);
          }
          if (this.isThisParam(param)) {
            this.raise(FlowErrors.ThisParamMayNotBeOptional, param);
          }
          param.optional = true;
        }
        if (this.match(10)) {
          param.typeAnnotation = this.flowParseTypeAnnotation();
        } else if (this.isThisParam(param)) {
          this.raise(FlowErrors.ThisParamAnnotationRequired, param);
        }
        if (this.match(25) && this.isThisParam(param)) {
          this.raise(FlowErrors.ThisParamNoDefault, param);
        }
        this.resetEndLocation(param);
        return param;
      }
      parseMaybeDefault(startLoc, left) {
        const node = super.parseMaybeDefault(startLoc, left);
        if (node.type === "AssignmentPattern" && node.typeAnnotation && node.right.start < node.typeAnnotation.start) {
          this.raise(FlowErrors.TypeBeforeInitializer, node.typeAnnotation);
        }
        return node;
      }
      parseImportSpecifierLocal(node, specifier, type) {
        specifier.local = hasTypeImportKind(node) ? this.flowParseRestrictedIdentifier(true, true) : this.parseIdentifier();
        node.specifiers.push(this.finishImportSpecifier(specifier, type));
      }
      isPotentialImportPhase(isExport) {
        if (super.isPotentialImportPhase(isExport)) return true;
        if (this.isContextual(129)) {
          if (!isExport) return true;
          const ch = this.lookaheadCharCode();
          return ch === 123 || ch === 42;
        }
        return !isExport && this.isContextual(83);
      }
      applyImportPhase(node, isExport, phase, loc) {
        super.applyImportPhase(node, isExport, phase, loc);
        if (isExport) {
          if (!phase && this.match(61)) {
            return;
          }
          node.exportKind = phase === "type" ? phase : "value";
        } else {
          if (phase === "type" && this.match(51)) this.unexpected();
          node.importKind = phase === "type" || phase === "typeof" ? phase : "value";
        }
      }
      parseNamedOrFilteredImportSpecifiers(node) {
        super.parseNamedOrFilteredImportSpecifiers(node);
        const specifier = node.specifiers[node.specifiers.length - 1];
        if (hasTypeImportKind(node) && specifier?.type === "ImportNamespaceSpecifier") {
          this.unexpected(specifier.start);
        }
      }
      parseImportSpecifier(specifier, importedIsString, isInTypeOnlyImport, isMaybeTypeOnly) {
        const firstIdent = specifier.imported;
        let specifierTypeKind = null;
        if (firstIdent.type === "Identifier") {
          if (firstIdent.name === "type") {
            specifierTypeKind = "type";
          } else if (firstIdent.name === "typeof") {
            specifierTypeKind = "typeof";
          }
        }
        if (this.isContextual(90) && !this.isLookaheadContextual("as")) {
          const as_ident = this.parseIdentifier(true);
          if (specifierTypeKind !== null && !tokenIsKeywordOrIdentifier(this.state.type)) {
            specifier.imported = as_ident;
            specifier.importKind = specifierTypeKind;
            specifier.local = this.cloneIdentifier(as_ident);
          } else {
            specifier.imported = firstIdent;
            specifier.importKind = null;
            specifier.local = this.parseIdentifier();
          }
        } else {
          if (specifierTypeKind !== null && tokenIsKeywordOrIdentifier(this.state.type)) {
            specifier.imported = this.parseIdentifier(true);
            specifier.importKind = specifierTypeKind;
          } else {
            specifier.imported = firstIdent;
            specifier.importKind = null;
          }
          if (this.eatContextual(90)) {
            specifier.local = this.parseIdentifier();
          } else {
            specifier.local = this.cloneIdentifier(specifier.imported);
          }
        }
        return this.finishNode(specifier, "ImportSpecifier");
      }
      checkImportSpecifier(specifier, isInTypeOnlyImport) {
        const specifierIsTypeImport = hasTypeImportKind(specifier);
        const isTypeImport = isInTypeOnlyImport || specifierIsTypeImport;
        if (isTypeImport) {
          if (isInTypeOnlyImport && specifierIsTypeImport) {
            this.raise(FlowErrors.ImportTypeShorthandOnlyInPureImport, specifier);
          }
          const {
            local
          } = specifier;
          this.checkReservedType(local.name, local.start, true);
        }
        super.checkImportSpecifier(specifier, isInTypeOnlyImport, 8201, !isTypeImport);
      }
      parseBindingAtom() {
        switch (this.state.type) {
          case 74:
            return this.parseIdentifier(true);
          default:
            return super.parseBindingAtom();
        }
      }
      parseFunctionParams(node, isConstructor) {
        const kind = node.kind;
        if (kind !== "get" && kind !== "set" && this.match(43)) {
          node.typeParameters = this.flowParseTypeParameterDeclaration();
        }
        super.parseFunctionParams(node, isConstructor);
      }
      parseVarId(decl, kind) {
        super.parseVarId(decl, kind);
        if (this.match(10)) {
          decl.id.typeAnnotation = this.flowParseTypeAnnotation();
          this.resetEndLocation(decl.id);
        }
      }
      parseAsyncArrowFromCallExpression(node, call) {
        if (this.match(10)) {
          const oldNoAnonFunctionType = this.state.noAnonFunctionType;
          this.state.noAnonFunctionType = true;
          node.returnType = this.flowParseTypeAnnotation();
          this.state.noAnonFunctionType = oldNoAnonFunctionType;
        }
        return super.parseAsyncArrowFromCallExpression(node, call);
      }
      parseAsyncArrowHead(startLoc) {
        return this.match(10) ? this.startNodeAt(startLoc) : super.parseAsyncArrowHead(startLoc);
      }
      parseMaybeAssign(refExpressionErrors, isParenItem) {
        let state = null;
        let jsx2;
        if (this.hasPlugin("jsx") && (this.match(141) || this.match(43))) {
          state = this.state.clone();
          jsx2 = this.tryParse(() => super.parseMaybeAssign(refExpressionErrors, isParenItem), state);
          if (!jsx2.error) return jsx2.node;
          const {
            context
          } = this.state;
          const currentContext = context[context.length - 1];
          if (currentContext === types.j_oTag || currentContext === types.j_expr) {
            context.pop();
          }
        }
        if (jsx2?.error || this.match(43)) {
          state = state || this.state.clone();
          let typeParameters;
          const arrow = this.tryParse((abort) => {
            typeParameters = this.flowParseTypeParameterDeclaration();
            const arrowExpression2 = this.forwardNoArrowParamsConversionAt(typeParameters, () => {
              const result = super.parseMaybeAssign(refExpressionErrors, isParenItem);
              this.resetStartLocationFromNode(result, typeParameters);
              return result;
            });
            if (arrowExpression2.extra?.parenthesized) abort();
            const expr = this.maybeUnwrapTypeCastExpression(arrowExpression2);
            if (expr.type !== "ArrowFunctionExpression") abort();
            expr.typeParameters = typeParameters;
            this.resetStartLocationFromNode(expr, typeParameters);
            return arrowExpression2;
          }, state);
          let arrowExpression = null;
          if (arrow.node && this.maybeUnwrapTypeCastExpression(arrow.node).type === "ArrowFunctionExpression") {
            if (!arrow.error && !arrow.aborted) {
              if (arrow.node.async) {
                this.raise(FlowErrors.UnexpectedTypeParameterBeforeAsyncArrowFunction, typeParameters);
              }
              return arrow.node;
            }
            arrowExpression = arrow.node;
          }
          if (jsx2?.node) {
            this.state = jsx2.failState;
            return jsx2.node;
          }
          if (arrowExpression) {
            this.state = arrow.failState;
            return arrowExpression;
          }
          if (jsx2?.thrown) throw jsx2.error;
          if (arrow.thrown) throw arrow.error;
          throw this.raise(FlowErrors.UnexpectedTokenAfterTypeParameter, typeParameters);
        }
        return super.parseMaybeAssign(refExpressionErrors, isParenItem);
      }
      parseArrow(node) {
        if (this.match(10)) {
          const result = this.tryParse(() => {
            const oldNoAnonFunctionType = this.state.noAnonFunctionType;
            this.state.noAnonFunctionType = true;
            const typeNode = this.startNode();
            [typeNode.typeAnnotation, node.predicate] = this.flowParseTypeAndPredicateInitialiser(true);
            this.state.noAnonFunctionType = oldNoAnonFunctionType;
            if (this.canInsertSemicolon()) this.unexpected();
            if (!this.match(15)) this.unexpected();
            return typeNode;
          });
          if (result.thrown) return null;
          if (result.error) this.state = result.failState;
          node.returnType = result.node.typeAnnotation ? this.finishNode(result.node, "TypeAnnotation") : null;
        }
        return super.parseArrow(node);
      }
      shouldParseArrow(params) {
        return this.match(10) || super.shouldParseArrow(params);
      }
      setArrowFunctionParameters(node, params) {
        if (this.state.noArrowParamsConversionAt.includes(this.offsetToSourcePos(node.start))) {
          node.params = params;
        } else {
          super.setArrowFunctionParameters(node, params);
        }
      }
      checkParams(node, allowDuplicates, isArrowFunction, strictModeChanged = true) {
        if (isArrowFunction && this.state.noArrowParamsConversionAt.includes(this.offsetToSourcePos(node.start))) {
          return;
        }
        for (let i = 0; i < node.params.length; i++) {
          if (this.isThisParam(node.params[i]) && i > 0) {
            this.raise(FlowErrors.ThisParamMustBeFirst, node.params[i]);
          }
        }
        super.checkParams(node, allowDuplicates, isArrowFunction, strictModeChanged);
      }
      parseParenAndDistinguishExpression(canStartArrow) {
        return super.parseParenAndDistinguishExpression(canStartArrow && !this.noArrowAt.has(this.state.start));
      }
      parseSubscripts(base2, startLoc, noCalls) {
        if (base2.type === "Identifier" && base2.name === "async" && this.noArrowAt.has(this.offsetToSourcePos(startLoc.index))) {
          this.next();
          const node = this.startNodeAt(startLoc);
          node.callee = base2;
          node.arguments = super.parseCallExpressionArguments();
          base2 = this.finishNode(node, "CallExpression");
        } else if (base2.type === "Identifier" && base2.name === "async" && this.match(43)) {
          const state = this.state.clone();
          const arrow = this.tryParse((abort) => this.parseAsyncArrowWithTypeParameters(startLoc) || abort(), state);
          if (!arrow.error && !arrow.aborted) return arrow.node;
          const result = this.tryParse(() => super.parseSubscripts(base2, startLoc, noCalls), state);
          if (result.node && !result.error) return result.node;
          if (arrow.node) {
            this.state = arrow.failState;
            return arrow.node;
          }
          if (result.node) {
            this.state = result.failState;
            return result.node;
          }
          throw arrow.error || result.error;
        }
        return super.parseSubscripts(base2, startLoc, noCalls);
      }
      parseSubscript(base2, startLoc, noCalls, subscriptState) {
        if (this.match(14) && this.isLookaheadToken_lt()) {
          subscriptState.optionalChainMember = true;
          if (noCalls) {
            subscriptState.stop = true;
            return base2;
          }
          this.next();
          const node = this.startNodeAt(startLoc);
          node.callee = base2;
          node.typeArguments = this.flowParseTypeParameterInstantiationInExpression();
          this.expect(6);
          node.arguments = this.parseCallExpressionArguments();
          node.optional = true;
          return this.finishCallExpression(node, true);
        } else if (!noCalls && this.shouldParseTypes() && (this.match(43) || this.match(47))) {
          const node = this.startNodeAt(startLoc);
          node.callee = base2;
          const result = this.tryParse(() => {
            node.typeArguments = this.flowParseTypeParameterInstantiationCallOrNew();
            this.expect(6);
            node.arguments = super.parseCallExpressionArguments();
            if (subscriptState.optionalChainMember) {
              node.optional = false;
            }
            return this.finishCallExpression(node, subscriptState.optionalChainMember);
          });
          if (result.node) {
            if (result.error) this.state = result.failState;
            return result.node;
          }
        }
        return super.parseSubscript(base2, startLoc, noCalls, subscriptState);
      }
      parseNewCallee(node) {
        super.parseNewCallee(node);
        let targs = null;
        if (this.shouldParseTypes() && this.match(43)) {
          targs = this.tryParse(() => this.flowParseTypeParameterInstantiationCallOrNew()).node;
        }
        node.typeArguments = targs;
      }
      parseAsyncArrowWithTypeParameters(startLoc) {
        const node = this.startNodeAt(startLoc);
        this.parseFunctionParams(node, false);
        if (!this.parseArrow(node)) return;
        return super.parseArrowExpression(node, void 0, true);
      }
      readToken_mult_modulo(code2) {
        const next = this.input.charCodeAt(this.state.pos + 1);
        if (code2 === 42 && next === 47 && this.state.hasFlowComment) {
          this.state.hasFlowComment = false;
          this.state.pos += 2;
          this.nextToken();
          return;
        }
        super.readToken_mult_modulo(code2);
      }
      readToken_pipe_amp(code2) {
        const next = this.input.charCodeAt(this.state.pos + 1);
        if (code2 === 124 && next === 125) {
          this.finishOp(5, 2);
          return;
        }
        super.readToken_pipe_amp(code2);
      }
      parseTopLevel(file, program) {
        const fileNode = super.parseTopLevel(file, program);
        if (this.state.hasFlowComment) {
          this.raise(FlowErrors.UnterminatedFlowComment, this.state.curPosition());
        }
        return fileNode;
      }
      skipBlockComment() {
        if (this.hasPlugin("flowComments") && this.skipFlowComment()) {
          if (this.state.hasFlowComment) {
            throw this.raise(FlowErrors.NestedFlowComment, this.state.startLoc);
          }
          this.hasFlowCommentCompletion();
          const commentSkip = this.skipFlowComment();
          if (commentSkip) {
            this.state.pos += commentSkip;
            this.state.hasFlowComment = true;
          }
          return;
        }
        return super.skipBlockComment(this.state.hasFlowComment ? "*-/" : "*/");
      }
      skipFlowComment() {
        const {
          pos
        } = this.state;
        let shiftToFirstNonWhiteSpace = 2;
        while ([32, 9].includes(this.input.charCodeAt(pos + shiftToFirstNonWhiteSpace))) {
          shiftToFirstNonWhiteSpace++;
        }
        const ch2 = this.input.charCodeAt(shiftToFirstNonWhiteSpace + pos);
        const ch3 = this.input.charCodeAt(shiftToFirstNonWhiteSpace + pos + 1);
        if (ch2 === 58 && ch3 === 58) {
          return shiftToFirstNonWhiteSpace + 2;
        }
        if (this.input.slice(shiftToFirstNonWhiteSpace + pos, shiftToFirstNonWhiteSpace + pos + 12) === "flow-include") {
          return shiftToFirstNonWhiteSpace + 12;
        }
        if (ch2 === 58 && ch3 !== 58) {
          return shiftToFirstNonWhiteSpace;
        }
        return false;
      }
      hasFlowCommentCompletion() {
        const end = this.input.indexOf("*/", this.state.pos);
        if (end === -1) {
          throw this.raise(Errors.UnterminatedComment, this.state.curPosition());
        }
      }
      flowEnumErrorBooleanMemberNotInitialized(loc, names) {
        this.raise(FlowErrors.EnumBooleanMemberNotInitialized, loc, names);
      }
      flowEnumErrorInvalidMemberInitializer(loc, enumContext) {
        return this.raise(!enumContext.explicitType ? FlowErrors.EnumInvalidMemberInitializerUnknownType : enumContext.explicitType === "symbol" ? FlowErrors.EnumInvalidMemberInitializerSymbolType : FlowErrors.EnumInvalidMemberInitializerPrimaryType, loc, enumContext);
      }
      flowEnumErrorNumberMemberNotInitialized(loc, details) {
        this.raise(FlowErrors.EnumNumberMemberNotInitialized, loc, details);
      }
      flowEnumErrorStringMemberInconsistentlyInitialized(node, details) {
        this.raise(FlowErrors.EnumStringMemberInconsistentlyInitialized, node, details);
      }
      flowEnumMemberInit() {
        const startLoc = this.state.startLoc;
        const endOfInit = () => this.match(8) || this.match(4);
        switch (this.state.type) {
          case 134: {
            const literal2 = this.parseNumericLiteral(this.state.value);
            if (endOfInit()) {
              return {
                type: "number",
                loc: literal2.start,
                value: literal2
              };
            }
            break;
          }
          case 133: {
            const literal2 = this.parseStringLiteral(this.state.value);
            if (endOfInit()) {
              return {
                type: "string",
                loc: literal2.start,
                value: literal2
              };
            }
            break;
          }
          case 81:
          case 82: {
            const literal2 = this.parseBooleanLiteral(this.match(81));
            if (endOfInit()) {
              return {
                type: "boolean",
                loc: literal2.start,
                value: literal2
              };
            }
          }
        }
        return {
          type: "invalid",
          loc: startLoc
        };
      }
      flowEnumMemberRaw() {
        const loc = this.state.startLoc;
        const id = this.parseIdentifier(true);
        const init = this.eat(25) ? this.flowEnumMemberInit() : {
          type: "none",
          loc
        };
        return {
          id,
          init
        };
      }
      flowEnumCheckExplicitTypeMismatch(loc, context, expectedType) {
        const {
          explicitType
        } = context;
        if (explicitType === null) {
          return;
        }
        if (explicitType !== expectedType) {
          this.flowEnumErrorInvalidMemberInitializer(loc, context);
        }
      }
      flowEnumMembers({
        enumName,
        explicitType
      }) {
        const seenNames = /* @__PURE__ */ new Set();
        const members = {
          booleanMembers: [],
          numberMembers: [],
          stringMembers: [],
          defaultedMembers: []
        };
        let hasUnknownMembers = false;
        while (!this.match(4)) {
          if (this.eat(17)) {
            hasUnknownMembers = true;
            break;
          }
          const memberNode = this.startNode();
          const {
            id,
            init
          } = this.flowEnumMemberRaw();
          const memberName = id.name;
          if (memberName === "") {
            continue;
          }
          if (/^[a-z]/.test(memberName)) {
            this.raise(FlowErrors.EnumInvalidMemberName, id, {
              memberName,
              suggestion: memberName[0].toUpperCase() + memberName.slice(1),
              enumName
            });
          }
          if (seenNames.has(memberName)) {
            this.raise(FlowErrors.EnumDuplicateMemberName, id, {
              memberName,
              enumName
            });
          }
          seenNames.add(memberName);
          const context = {
            enumName,
            explicitType,
            memberName
          };
          memberNode.id = id;
          switch (init.type) {
            case "boolean": {
              this.flowEnumCheckExplicitTypeMismatch(init.loc, context, "boolean");
              memberNode.init = init.value;
              members.booleanMembers.push(this.finishNode(memberNode, "EnumBooleanMember"));
              break;
            }
            case "number": {
              this.flowEnumCheckExplicitTypeMismatch(init.loc, context, "number");
              memberNode.init = init.value;
              members.numberMembers.push(this.finishNode(memberNode, "EnumNumberMember"));
              break;
            }
            case "string": {
              this.flowEnumCheckExplicitTypeMismatch(init.loc, context, "string");
              memberNode.init = init.value;
              members.stringMembers.push(this.finishNode(memberNode, "EnumStringMember"));
              break;
            }
            case "invalid": {
              throw this.flowEnumErrorInvalidMemberInitializer(init.loc, context);
            }
            case "none": {
              switch (explicitType) {
                case "boolean":
                  this.flowEnumErrorBooleanMemberNotInitialized(init.loc, context);
                  break;
                case "number":
                  this.flowEnumErrorNumberMemberNotInitialized(init.loc, context);
                  break;
                default:
                  members.defaultedMembers.push(this.finishNode(memberNode, "EnumDefaultedMember"));
              }
            }
          }
          if (!this.match(4)) {
            this.expect(8);
          }
        }
        return {
          members,
          hasUnknownMembers
        };
      }
      flowEnumStringMembers(initializedMembers, defaultedMembers, {
        enumName
      }) {
        if (initializedMembers.length === 0) {
          return defaultedMembers;
        } else if (defaultedMembers.length === 0) {
          return initializedMembers;
        } else if (defaultedMembers.length > initializedMembers.length) {
          for (const member of initializedMembers) {
            this.flowEnumErrorStringMemberInconsistentlyInitialized(member, {
              enumName
            });
          }
          return defaultedMembers;
        } else {
          for (const member of defaultedMembers) {
            this.flowEnumErrorStringMemberInconsistentlyInitialized(member, {
              enumName
            });
          }
          return initializedMembers;
        }
      }
      flowEnumParseExplicitType({
        enumName
      }) {
        if (!this.eatContextual(99)) return null;
        if (!tokenIsIdentifier(this.state.type)) {
          throw this.raise(FlowErrors.EnumInvalidExplicitTypeUnknownSupplied, this.state.startLoc, {
            enumName
          });
        }
        const {
          value: value2
        } = this.state;
        this.next();
        if (value2 !== "boolean" && value2 !== "number" && value2 !== "string" && value2 !== "symbol") {
          this.raise(FlowErrors.EnumInvalidExplicitType, this.state.startLoc, {
            enumName,
            invalidEnumType: value2
          });
        }
        return value2;
      }
      flowEnumBody(node, id) {
        const enumName = id.name;
        const nameLoc = id.start;
        const explicitType = this.flowEnumParseExplicitType({
          enumName
        });
        this.expect(2);
        const {
          members,
          hasUnknownMembers
        } = this.flowEnumMembers({
          enumName,
          explicitType
        });
        node.hasUnknownMembers = hasUnknownMembers;
        switch (explicitType) {
          case "boolean":
            node.explicitType = true;
            node.members = members.booleanMembers;
            this.expect(4);
            return this.finishNode(node, "EnumBooleanBody");
          case "number":
            node.explicitType = true;
            node.members = members.numberMembers;
            this.expect(4);
            return this.finishNode(node, "EnumNumberBody");
          case "string":
            node.explicitType = true;
            node.members = this.flowEnumStringMembers(members.stringMembers, members.defaultedMembers, {
              enumName
            });
            this.expect(4);
            return this.finishNode(node, "EnumStringBody");
          case "symbol":
            node.members = members.defaultedMembers;
            this.expect(4);
            return this.finishNode(node, "EnumSymbolBody");
          default: {
            const empty = () => {
              node.members = [];
              this.expect(4);
              return this.finishNode(node, "EnumStringBody");
            };
            node.explicitType = false;
            const boolsLen = members.booleanMembers.length;
            const numsLen = members.numberMembers.length;
            const strsLen = members.stringMembers.length;
            const defaultedLen = members.defaultedMembers.length;
            if (!boolsLen && !numsLen && !strsLen && !defaultedLen) {
              return empty();
            } else if (!boolsLen && !numsLen) {
              node.members = this.flowEnumStringMembers(members.stringMembers, members.defaultedMembers, {
                enumName
              });
              this.expect(4);
              return this.finishNode(node, "EnumStringBody");
            } else if (!numsLen && !strsLen && boolsLen >= defaultedLen) {
              for (const member of members.defaultedMembers) {
                this.flowEnumErrorBooleanMemberNotInitialized(member.start, {
                  enumName,
                  memberName: member.id.name
                });
              }
              node.members = members.booleanMembers;
              this.expect(4);
              return this.finishNode(node, "EnumBooleanBody");
            } else if (!boolsLen && !strsLen && numsLen >= defaultedLen) {
              for (const member of members.defaultedMembers) {
                this.flowEnumErrorNumberMemberNotInitialized(member.start, {
                  enumName,
                  memberName: member.id.name
                });
              }
              node.members = members.numberMembers;
              this.expect(4);
              return this.finishNode(node, "EnumNumberBody");
            } else {
              this.raise(FlowErrors.EnumInconsistentMemberValues, nameLoc, {
                enumName
              });
              return empty();
            }
          }
        }
      }
      flowParseEnumDeclaration(node) {
        const id = this.parseIdentifier();
        node.id = id;
        node.body = this.flowEnumBody(this.startNode(), id);
        return this.finishNode(node, "EnumDeclaration");
      }
      jsxParseOpeningElementAfterName(node) {
        if (this.shouldParseTypes()) {
          if (this.match(43) || this.match(47)) {
            node.typeArguments = this.flowParseTypeParameterInstantiationInExpression();
          }
        }
        return super.jsxParseOpeningElementAfterName(node);
      }
      isLookaheadToken_lt() {
        const next = this.nextTokenStart();
        if (this.input.charCodeAt(next) === 60) {
          const afterNext = this.input.charCodeAt(next + 1);
          return afterNext !== 60 && afterNext !== 61;
        }
        return false;
      }
      reScan_lt_gt() {
        const {
          type
        } = this.state;
        if (type === 43) {
          this.state.pos -= 1;
          this.readToken_lt();
        } else if (type === 44) {
          this.state.pos -= 1;
          this.readToken_gt();
        }
      }
      reScan_lt() {
        const {
          type
        } = this.state;
        if (type === 47) {
          this.state.pos -= 2;
          this.finishOp(43, 1);
          return 43;
        }
        return type;
      }
      maybeUnwrapTypeCastExpression(node) {
        return node.type === "TypeCastExpression" ? node.expression : node;
      }
    };
    entities = {
      __proto__: null,
      quot: '"',
      amp: "&",
      apos: "'",
      lt: "<",
      gt: ">",
      nbsp: "\xA0",
      iexcl: "\xA1",
      cent: "\xA2",
      pound: "\xA3",
      curren: "\xA4",
      yen: "\xA5",
      brvbar: "\xA6",
      sect: "\xA7",
      uml: "\xA8",
      copy: "\xA9",
      ordf: "\xAA",
      laquo: "\xAB",
      not: "\xAC",
      shy: "\xAD",
      reg: "\xAE",
      macr: "\xAF",
      deg: "\xB0",
      plusmn: "\xB1",
      sup2: "\xB2",
      sup3: "\xB3",
      acute: "\xB4",
      micro: "\xB5",
      para: "\xB6",
      middot: "\xB7",
      cedil: "\xB8",
      sup1: "\xB9",
      ordm: "\xBA",
      raquo: "\xBB",
      frac14: "\xBC",
      frac12: "\xBD",
      frac34: "\xBE",
      iquest: "\xBF",
      Agrave: "\xC0",
      Aacute: "\xC1",
      Acirc: "\xC2",
      Atilde: "\xC3",
      Auml: "\xC4",
      Aring: "\xC5",
      AElig: "\xC6",
      Ccedil: "\xC7",
      Egrave: "\xC8",
      Eacute: "\xC9",
      Ecirc: "\xCA",
      Euml: "\xCB",
      Igrave: "\xCC",
      Iacute: "\xCD",
      Icirc: "\xCE",
      Iuml: "\xCF",
      ETH: "\xD0",
      Ntilde: "\xD1",
      Ograve: "\xD2",
      Oacute: "\xD3",
      Ocirc: "\xD4",
      Otilde: "\xD5",
      Ouml: "\xD6",
      times: "\xD7",
      Oslash: "\xD8",
      Ugrave: "\xD9",
      Uacute: "\xDA",
      Ucirc: "\xDB",
      Uuml: "\xDC",
      Yacute: "\xDD",
      THORN: "\xDE",
      szlig: "\xDF",
      agrave: "\xE0",
      aacute: "\xE1",
      acirc: "\xE2",
      atilde: "\xE3",
      auml: "\xE4",
      aring: "\xE5",
      aelig: "\xE6",
      ccedil: "\xE7",
      egrave: "\xE8",
      eacute: "\xE9",
      ecirc: "\xEA",
      euml: "\xEB",
      igrave: "\xEC",
      iacute: "\xED",
      icirc: "\xEE",
      iuml: "\xEF",
      eth: "\xF0",
      ntilde: "\xF1",
      ograve: "\xF2",
      oacute: "\xF3",
      ocirc: "\xF4",
      otilde: "\xF5",
      ouml: "\xF6",
      divide: "\xF7",
      oslash: "\xF8",
      ugrave: "\xF9",
      uacute: "\xFA",
      ucirc: "\xFB",
      uuml: "\xFC",
      yacute: "\xFD",
      thorn: "\xFE",
      yuml: "\xFF",
      OElig: "\u0152",
      oelig: "\u0153",
      Scaron: "\u0160",
      scaron: "\u0161",
      Yuml: "\u0178",
      fnof: "\u0192",
      circ: "\u02C6",
      tilde: "\u02DC",
      Alpha: "\u0391",
      Beta: "\u0392",
      Gamma: "\u0393",
      Delta: "\u0394",
      Epsilon: "\u0395",
      Zeta: "\u0396",
      Eta: "\u0397",
      Theta: "\u0398",
      Iota: "\u0399",
      Kappa: "\u039A",
      Lambda: "\u039B",
      Mu: "\u039C",
      Nu: "\u039D",
      Xi: "\u039E",
      Omicron: "\u039F",
      Pi: "\u03A0",
      Rho: "\u03A1",
      Sigma: "\u03A3",
      Tau: "\u03A4",
      Upsilon: "\u03A5",
      Phi: "\u03A6",
      Chi: "\u03A7",
      Psi: "\u03A8",
      Omega: "\u03A9",
      alpha: "\u03B1",
      beta: "\u03B2",
      gamma: "\u03B3",
      delta: "\u03B4",
      epsilon: "\u03B5",
      zeta: "\u03B6",
      eta: "\u03B7",
      theta: "\u03B8",
      iota: "\u03B9",
      kappa: "\u03BA",
      lambda: "\u03BB",
      mu: "\u03BC",
      nu: "\u03BD",
      xi: "\u03BE",
      omicron: "\u03BF",
      pi: "\u03C0",
      rho: "\u03C1",
      sigmaf: "\u03C2",
      sigma: "\u03C3",
      tau: "\u03C4",
      upsilon: "\u03C5",
      phi: "\u03C6",
      chi: "\u03C7",
      psi: "\u03C8",
      omega: "\u03C9",
      thetasym: "\u03D1",
      upsih: "\u03D2",
      piv: "\u03D6",
      ensp: "\u2002",
      emsp: "\u2003",
      thinsp: "\u2009",
      zwnj: "\u200C",
      zwj: "\u200D",
      lrm: "\u200E",
      rlm: "\u200F",
      ndash: "\u2013",
      mdash: "\u2014",
      lsquo: "\u2018",
      rsquo: "\u2019",
      sbquo: "\u201A",
      ldquo: "\u201C",
      rdquo: "\u201D",
      bdquo: "\u201E",
      dagger: "\u2020",
      Dagger: "\u2021",
      bull: "\u2022",
      hellip: "\u2026",
      permil: "\u2030",
      prime: "\u2032",
      Prime: "\u2033",
      lsaquo: "\u2039",
      rsaquo: "\u203A",
      oline: "\u203E",
      frasl: "\u2044",
      euro: "\u20AC",
      image: "\u2111",
      weierp: "\u2118",
      real: "\u211C",
      trade: "\u2122",
      alefsym: "\u2135",
      larr: "\u2190",
      uarr: "\u2191",
      rarr: "\u2192",
      darr: "\u2193",
      harr: "\u2194",
      crarr: "\u21B5",
      lArr: "\u21D0",
      uArr: "\u21D1",
      rArr: "\u21D2",
      dArr: "\u21D3",
      hArr: "\u21D4",
      forall: "\u2200",
      part: "\u2202",
      exist: "\u2203",
      empty: "\u2205",
      nabla: "\u2207",
      isin: "\u2208",
      notin: "\u2209",
      ni: "\u220B",
      prod: "\u220F",
      sum: "\u2211",
      minus: "\u2212",
      lowast: "\u2217",
      radic: "\u221A",
      prop: "\u221D",
      infin: "\u221E",
      ang: "\u2220",
      and: "\u2227",
      or: "\u2228",
      cap: "\u2229",
      cup: "\u222A",
      int: "\u222B",
      there4: "\u2234",
      sim: "\u223C",
      cong: "\u2245",
      asymp: "\u2248",
      ne: "\u2260",
      equiv: "\u2261",
      le: "\u2264",
      ge: "\u2265",
      sub: "\u2282",
      sup: "\u2283",
      nsub: "\u2284",
      sube: "\u2286",
      supe: "\u2287",
      oplus: "\u2295",
      otimes: "\u2297",
      perp: "\u22A5",
      sdot: "\u22C5",
      lceil: "\u2308",
      rceil: "\u2309",
      lfloor: "\u230A",
      rfloor: "\u230B",
      lang: "\u2329",
      rang: "\u232A",
      loz: "\u25CA",
      spades: "\u2660",
      clubs: "\u2663",
      hearts: "\u2665",
      diams: "\u2666"
    };
    lineBreakG = /\r\n|[\r\n\u2028\u2029]/g;
    skipWhiteSpace = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g;
    skipWhiteSpaceAnnexB = /(?:[^\S\n\r\u2028\u2029]|\/\*.*?\*\/)*(?:(?!-->)(?:\s|\/\/.*|\/\*[^]*?\*\/|<!--.*|-->.*)*)?/g;
    skipWhiteSpaceInLine = /(?:[^\S\n\r\u2028\u2029]|\/\/.*|\/\*.*?\*\/)*/g;
    JsxErrorTemplates = {
      AttributeIsEmpty: "JSX attributes must only be assigned a non-empty expression.",
      MissingClosingTagElement: ({
        openingTagName
      }) => `Expected corresponding JSX closing tag for <${openingTagName}>.`,
      MissingClosingTagFragment: "Expected corresponding JSX closing tag for <>.",
      UnexpectedSequenceExpression: "Sequence expressions cannot be directly nested inside JSX. Did you mean to wrap it in parentheses (...)?",
      UnexpectedToken: ({
        unexpected,
        HTMLEntity
      }) => `Unexpected token \`${unexpected}\`. Did you mean \`${HTMLEntity}\` or \`{'${unexpected}'}\`?`,
      UnsupportedJsxValue: "JSX value should be either an expression or a quoted JSX text.",
      UnterminatedJsxContent: "Unterminated JSX contents.",
      UnwrappedAdjacentJSXElements: "Adjacent JSX elements must be wrapped in an enclosing tag. Did you want a JSX fragment <>...</>?"
    };
    JsxErrors = ParseErrorEnum`jsx`(JsxErrorTemplates);
    jsx = (superClass) => class JSXParserMixin extends superClass {
      jsxReadToken() {
        let out = "";
        let chunkStart = this.state.pos;
        for (; ; ) {
          if (this.state.pos >= this.length) {
            throw this.raise(JsxErrors.UnterminatedJsxContent, this.state.startLoc);
          }
          const ch = this.input.charCodeAt(this.state.pos);
          switch (ch) {
            case 60:
            case 123:
              if (this.state.pos === this.state.start) {
                if (ch === 60 && this.state.canStartJSXElement) {
                  ++this.state.pos;
                  this.finishToken(141);
                } else {
                  super.getTokenFromCode(ch);
                }
                return;
              }
              out += this.input.slice(chunkStart, this.state.pos);
              this.finishToken(140, out);
              return;
            case 38:
              out += this.input.slice(chunkStart, this.state.pos);
              out += this.jsxReadEntity();
              chunkStart = this.state.pos;
              break;
            case 62:
            case 125:
              this.raise(JsxErrors.UnexpectedToken, this.state.curPosition(), {
                unexpected: this.input[this.state.pos],
                HTMLEntity: ch === 125 ? "&rbrace;" : "&gt;"
              });
            default:
              if (isNewLine(ch)) {
                out += this.input.slice(chunkStart, this.state.pos);
                out += this.jsxReadNewLine(true);
                chunkStart = this.state.pos;
              } else {
                ++this.state.pos;
              }
          }
        }
      }
      jsxReadNewLine(normalizeCRLF) {
        const ch = this.input.charCodeAt(this.state.pos);
        let out;
        ++this.state.pos;
        if (ch === 13 && this.input.charCodeAt(this.state.pos) === 10) {
          ++this.state.pos;
          out = normalizeCRLF ? "\n" : "\r\n";
        } else {
          out = String.fromCharCode(ch);
        }
        ++this.state.curLine;
        this.state.lineStart = this.state.pos;
        return out;
      }
      jsxReadString(quote) {
        let out = "";
        let chunkStart = ++this.state.pos;
        for (; ; ) {
          if (this.state.pos >= this.length) {
            throw this.raise(Errors.UnterminatedString, this.state.startLoc);
          }
          const ch = this.input.charCodeAt(this.state.pos);
          if (ch === quote) break;
          if (ch === 38) {
            out += this.input.slice(chunkStart, this.state.pos);
            out += this.jsxReadEntity();
            chunkStart = this.state.pos;
          } else if (isNewLine(ch)) {
            out += this.input.slice(chunkStart, this.state.pos);
            out += this.jsxReadNewLine(false);
            chunkStart = this.state.pos;
          } else {
            ++this.state.pos;
          }
        }
        out += this.input.slice(chunkStart, this.state.pos++);
        this.finishToken(133, out);
      }
      jsxReadEntity() {
        const startPos = ++this.state.pos;
        if (this.codePointAtPos(this.state.pos) === 35) {
          ++this.state.pos;
          let radix = 10;
          if (this.codePointAtPos(this.state.pos) === 120) {
            radix = 16;
            ++this.state.pos;
          }
          const codePoint = this.readInt(radix, void 0, false, "bail");
          if (codePoint !== null && codePoint <= 1114111 && this.codePointAtPos(this.state.pos) === 59) {
            ++this.state.pos;
            return String.fromCodePoint(codePoint);
          }
        } else {
          let count = 0;
          let semi = false;
          while (count++ < 10 && this.state.pos < this.length && !(semi = this.codePointAtPos(this.state.pos) === 59)) {
            ++this.state.pos;
          }
          if (semi) {
            const desc = this.input.slice(startPos, this.state.pos);
            const entity = entities[desc];
            ++this.state.pos;
            if (entity) {
              return entity;
            }
          }
        }
        this.state.pos = startPos;
        return "&";
      }
      jsxReadWord() {
        let ch;
        const start = this.state.pos;
        do {
          ch = this.input.charCodeAt(++this.state.pos);
        } while (isIdentifierChar(ch) || ch === 45);
        this.finishToken(139, this.input.slice(start, this.state.pos));
      }
      jsxParseIdentifier() {
        const node = this.startNode();
        if (this.match(139)) {
          node.name = this.state.value;
        } else if (tokenIsKeyword(this.state.type)) {
          node.name = tokenLabelName(this.state.type);
        } else {
          this.unexpected();
        }
        this.next();
        return this.finishNode(node, "JSXIdentifier");
      }
      jsxParseNamespacedName() {
        const startLoc = this.state.startLoc;
        const name = this.jsxParseIdentifier();
        if (!this.eat(10)) return name;
        const node = this.startNodeAt(startLoc);
        node.namespace = name;
        node.name = this.jsxParseIdentifier();
        return this.finishNode(node, "JSXNamespacedName");
      }
      jsxParseElementName() {
        const startLoc = this.state.startLoc;
        let node = this.jsxParseNamespacedName();
        if (node.type === "JSXNamespacedName") {
          return node;
        }
        while (this.eat(12)) {
          const newNode = this.startNodeAt(startLoc);
          newNode.object = node;
          newNode.property = this.jsxParseIdentifier();
          node = this.finishNode(newNode, "JSXMemberExpression");
        }
        return node;
      }
      jsxParseAttributeValue() {
        let node;
        switch (this.state.type) {
          case 2:
            node = this.startNode();
            this.setContext(types.brace);
            this.next();
            node = this.jsxParseExpressionContainer(node, types.j_oTag);
            if (node.expression.type === "JSXEmptyExpression") {
              this.raise(JsxErrors.AttributeIsEmpty, node);
            }
            return node;
          case 141:
          case 133:
            return this.parseExprAtom();
          default:
            throw this.raise(JsxErrors.UnsupportedJsxValue, this.state.startLoc);
        }
      }
      jsxParseEmptyExpression() {
        const node = this.startNodeAt(this.state.lastTokEndLoc);
        return this.finishNodeAt(node, "JSXEmptyExpression", this.state.startLoc);
      }
      jsxParseSpreadChild(node) {
        this.next();
        node.expression = this.parseExpression();
        this.setContext(types.j_expr);
        this.state.canStartJSXElement = true;
        this.expect(4);
        return this.finishNode(node, "JSXSpreadChild");
      }
      jsxParseExpressionContainer(node, previousContext) {
        if (this.match(4)) {
          node.expression = this.jsxParseEmptyExpression();
        } else {
          const expression = this.parseExpression();
          if (expression.type === "SequenceExpression" && !expression.extra?.parenthesized) {
            this.raise(JsxErrors.UnexpectedSequenceExpression, expression.expressions[1]);
          }
          node.expression = expression;
        }
        this.setContext(previousContext);
        this.state.canStartJSXElement = true;
        this.expect(4);
        return this.finishNode(node, "JSXExpressionContainer");
      }
      jsxParseAttribute() {
        if (this.match(2)) {
          const node2 = this.startNode();
          this.setContext(types.brace);
          this.next();
          this.expect(17);
          node2.argument = this.parseMaybeAssignAllowIn();
          this.setContext(types.j_oTag);
          this.state.canStartJSXElement = true;
          this.expect(4);
          return this.finishNode(node2, "JSXSpreadAttribute");
        }
        const node = this.startNode();
        node.name = this.jsxParseNamespacedName();
        node.value = this.eat(25) ? this.jsxParseAttributeValue() : null;
        return this.finishNode(node, "JSXAttribute");
      }
      jsxParseOpeningElementAt(startLoc) {
        if (this.eat(142)) {
          const node2 = this.startNodeAt(startLoc);
          return this.finishNode(node2, "JSXOpeningFragment");
        }
        const node = this.startNodeAt(startLoc);
        node.name = this.jsxParseElementName();
        return this.jsxParseOpeningElementAfterName(node);
      }
      jsxParseOpeningElementAfterName(node) {
        const attributes = [];
        while (!this.match(52) && !this.match(142)) {
          attributes.push(this.jsxParseAttribute());
        }
        node.attributes = attributes;
        node.selfClosing = this.eat(52);
        this.expect(142);
        return this.finishNode(node, "JSXOpeningElement");
      }
      jsxParseClosingElementAt(startLoc) {
        if (this.eat(142)) {
          const node2 = this.startNodeAt(startLoc);
          return this.finishNode(node2, "JSXClosingFragment");
        }
        const node = this.startNodeAt(startLoc);
        node.name = this.jsxParseElementName();
        this.expect(142);
        return this.finishNode(node, "JSXClosingElement");
      }
      jsxParseElementAt(startLoc) {
        const node = this.startNodeAt(startLoc);
        const children = [];
        const openingElement = this.jsxParseOpeningElementAt(startLoc);
        let closingElement = null;
        if (!openingElement.selfClosing) {
          contents: for (; ; ) {
            switch (this.state.type) {
              case 141:
                startLoc = this.state.startLoc;
                this.next();
                if (this.eat(52)) {
                  closingElement = this.jsxParseClosingElementAt(startLoc);
                  break contents;
                }
                children.push(this.jsxParseElementAt(startLoc));
                break;
              case 140:
                children.push(this.parseLiteral(this.state.value, "JSXText"));
                break;
              case 2: {
                const node2 = this.startNode();
                this.setContext(types.brace);
                this.next();
                if (this.match(17)) {
                  children.push(this.jsxParseSpreadChild(node2));
                } else {
                  children.push(this.jsxParseExpressionContainer(node2, types.j_expr));
                }
                break;
              }
              default:
                this.unexpected();
            }
          }
          if (isFragment(openingElement) && !isFragment(closingElement) && closingElement !== null) {
            this.raise(JsxErrors.MissingClosingTagFragment, closingElement);
          } else if (!isFragment(openingElement) && isFragment(closingElement)) {
            this.raise(JsxErrors.MissingClosingTagElement, closingElement, {
              openingTagName: getQualifiedJSXName(openingElement.name)
            });
          } else if (!isFragment(openingElement) && !isFragment(closingElement)) {
            if (getQualifiedJSXName(closingElement.name) !== getQualifiedJSXName(openingElement.name)) {
              this.raise(JsxErrors.MissingClosingTagElement, closingElement, {
                openingTagName: getQualifiedJSXName(openingElement.name)
              });
            }
          }
        }
        if (isFragment(openingElement)) {
          node.openingFragment = openingElement;
          node.closingFragment = closingElement;
        } else {
          node.openingElement = openingElement;
          node.closingElement = closingElement;
        }
        node.children = children;
        if (this.match(43)) {
          throw this.raise(JsxErrors.UnwrappedAdjacentJSXElements, this.state.startLoc);
        }
        return isFragment(openingElement) ? this.finishNode(node, "JSXFragment") : this.finishNode(node, "JSXElement");
      }
      jsxParseElement() {
        const startLoc = this.state.startLoc;
        this.next();
        return this.jsxParseElementAt(startLoc);
      }
      setContext(newContext) {
        const {
          context
        } = this.state;
        context[context.length - 1] = newContext;
      }
      parseExprAtom(refExpressionErrors) {
        if (this.match(141)) {
          return this.jsxParseElement();
        } else if (this.match(43) && this.input.charCodeAt(this.state.pos) !== 33) {
          this.replaceToken(141);
          return this.jsxParseElement();
        } else {
          return super.parseExprAtom(refExpressionErrors);
        }
      }
      skipSpace() {
        const curContext = this.curContext();
        if (!curContext.preserveSpace) super.skipSpace();
      }
      getTokenFromCode(code2) {
        const context = this.curContext();
        if (context === types.j_expr) {
          this.jsxReadToken();
          return;
        }
        if (context === types.j_oTag || context === types.j_cTag) {
          if (isIdentifierStart(code2)) {
            this.jsxReadWord();
            return;
          }
          if (code2 === 62) {
            ++this.state.pos;
            this.finishToken(142);
            return;
          }
          if ((code2 === 34 || code2 === 39) && context === types.j_oTag) {
            this.jsxReadString(code2);
            return;
          }
        }
        if (code2 === 60 && this.state.canStartJSXElement && this.input.charCodeAt(this.state.pos + 1) !== 33) {
          ++this.state.pos;
          this.finishToken(141);
          return;
        }
        super.getTokenFromCode(code2);
      }
      updateContext(prevType) {
        const {
          context,
          type
        } = this.state;
        if (type === 52 && prevType === 141) {
          context.splice(-2, 2, types.j_cTag);
          this.state.canStartJSXElement = false;
        } else if (type === 141) {
          context.push(types.j_oTag);
        } else if (type === 142) {
          const out = context[context.length - 1];
          if (out === types.j_oTag && prevType === 52 || out === types.j_cTag) {
            context.pop();
            this.state.canStartJSXElement = context[context.length - 1] === types.j_expr;
          } else {
            this.setContext(types.j_expr);
            this.state.canStartJSXElement = true;
          }
        } else {
          this.state.canStartJSXElement = tokenComesBeforeExpression(type);
        }
      }
    };
    TypeScriptScope = class extends Scope {
      tsNames = /* @__PURE__ */ new Map();
    };
    TypeScriptScopeHandler = class extends ScopeHandler {
      get inTSNamespace() {
        const scopeStack = this.scopeStack;
        return scopeStack.length >= 2 && scopeStack[scopeStack.length - 1].flags === 0 && (scopeStack[scopeStack.length - 2].flags & 2048) > 0;
      }
      importsStack = [];
      createScope(flags) {
        this.importsStack.push(/* @__PURE__ */ new Set());
        return new TypeScriptScope(flags);
      }
      enter(flags) {
        if (flags & (1024 | 2048)) {
          this.importsStack.push(/* @__PURE__ */ new Set());
        }
        super.enter(flags);
      }
      exit() {
        const flags = super.exit();
        if (flags & (1024 | 2048)) {
          this.importsStack.pop();
        }
        return flags;
      }
      hasImport(name, allowShadow) {
        const len = this.importsStack.length;
        if (this.importsStack[len - 1].has(name)) {
          return true;
        }
        if (!allowShadow && len > 1) {
          for (let i = 0; i < len - 1; i++) {
            if (this.importsStack[i].has(name)) return true;
          }
        }
        return false;
      }
      declareName(name, bindingType, loc) {
        const scope = this.currentScope();
        if (bindingType & 4096) {
          if (this.hasImport(name, true)) {
            this.parser.raise(Errors.VarRedeclaration, loc, {
              identifierName: name
            });
          }
          this.importsStack[this.importsStack.length - 1].add(name);
          this.maybeExportDefined(scope, name);
          return;
        }
        let type = scope.tsNames.get(name) || 0;
        if (bindingType & 1024) {
          this.maybeExportDefined(scope, name);
          scope.tsNames.set(name, type | 16);
          return;
        }
        super.declareName(name, bindingType, loc);
        if (bindingType & 2) {
          if (!(bindingType & 1)) {
            this.checkRedeclarationInScope(scope, name, bindingType, loc);
            this.maybeExportDefined(scope, name);
          }
          type = type | 1;
        }
        if (bindingType & 256) {
          type = type | 2;
        }
        if (bindingType & 512) {
          type = type | 4;
        }
        if (bindingType & 128) {
          type = type | 8;
        }
        if (type) scope.tsNames.set(name, type);
      }
      isRedeclaredInScope(scope, name, bindingType) {
        const type = scope.tsNames.get(name);
        if ((type & 2) > 0) {
          if (bindingType & 256) {
            const isConst = (bindingType & 512) > 0;
            const wasConst = (type & 4) > 0;
            return isConst !== wasConst;
          }
          return true;
        }
        if (bindingType & 128 && (type & 8) > 0) {
          if (scope.names.get(name) & 2) {
            return !!(bindingType & 1);
          } else {
            return false;
          }
        }
        if (bindingType & 2 && (type & 1) > 0) {
          return true;
        }
        return super.isRedeclaredInScope(scope, name, bindingType);
      }
      checkLocalExport(id) {
        const {
          name
        } = id;
        if (this.hasImport(name)) return;
        const len = this.scopeStack.length;
        for (let i = len - 1; i >= 0; i--) {
          const scope = this.scopeStack[i];
          const type = scope.tsNames.get(name);
          if ((type & 1) > 0 || (type & 16) > 0) {
            return;
          }
        }
        super.checkLocalExport(id);
      }
    };
    BaseParser = class {
      sawUnambiguousESM = false;
      ambiguousScriptDifferentAst = false;
      noArrowAt = /* @__PURE__ */ new Set();
      sourceToOffsetPos(sourcePos) {
        return sourcePos + this.startIndex;
      }
      offsetToSourcePos(offsetPos) {
        return offsetPos - this.startIndex;
      }
      hasPlugin(pluginConfig) {
        if (typeof pluginConfig === "string") {
          return this.plugins.has(pluginConfig);
        } else {
          const [pluginName, pluginOptions] = pluginConfig;
          if (!this.hasPlugin(pluginName)) {
            return false;
          }
          const actualOptions = this.plugins.get(pluginName);
          for (const key of Object.keys(pluginOptions)) {
            if (actualOptions?.[key] !== pluginOptions[key]) {
              return false;
            }
          }
          return true;
        }
      }
      getPluginOption(plugin, name) {
        return this.plugins.get(plugin)?.[name];
      }
    };
    CommentsParser = class extends BaseParser {
      addComment(comment) {
        if (this.filename) comment.loc.filename = this.filename;
        const {
          commentsLen
        } = this.state;
        if (this.comments.length !== commentsLen) {
          this.comments.length = commentsLen;
        }
        this.comments.push(comment);
        this.state.commentsLen++;
      }
      processComment(node) {
        const {
          commentStack
        } = this.state;
        const commentStackLength = commentStack.length;
        if (commentStackLength === 0) return;
        let i = commentStackLength - 1;
        const lastCommentWS = commentStack[i];
        if (lastCommentWS.start === node.end) {
          lastCommentWS.leadingNode = node;
          i--;
        }
        const nodeStart = node.start;
        for (; i >= 0; i--) {
          const commentWS = commentStack[i];
          const commentEnd = commentWS.end;
          if (commentEnd > nodeStart) {
            commentWS.containingNode = node;
            this.finalizeComment(commentWS);
            commentStack.splice(i, 1);
          } else {
            if (commentEnd === nodeStart) {
              commentWS.trailingNode = node;
            }
            break;
          }
        }
      }
      finalizeComment(commentWS) {
        const {
          comments
        } = commentWS;
        if (commentWS.leadingNode !== null || commentWS.trailingNode !== null) {
          if (commentWS.leadingNode !== null) {
            setTrailingComments(commentWS.leadingNode, comments);
          }
          if (commentWS.trailingNode !== null) {
            setLeadingComments(commentWS.trailingNode, comments);
          }
        } else {
          const node = commentWS.containingNode;
          const commentStart = commentWS.start;
          if (this.input.charCodeAt(this.offsetToSourcePos(commentStart) - 1) === 44) {
            switch (node.type) {
              case "ObjectExpression":
              case "ObjectPattern":
                adjustInnerComments(node, node.properties, commentWS);
                break;
              case "CallExpression":
              case "NewExpression":
              case "OptionalCallExpression":
                adjustInnerComments(node, node.arguments, commentWS);
                break;
              case "ImportExpression":
                adjustInnerComments(node, [node.source, node.options ?? null], commentWS);
                break;
              case "FunctionDeclaration":
              case "FunctionExpression":
              case "ArrowFunctionExpression":
              case "ObjectMethod":
              case "ClassMethod":
              case "ClassPrivateMethod":
              case "TSTypeParameterDeclaration":
                adjustInnerComments(node, node.params, commentWS);
                break;
              case "ArrayExpression":
              case "ArrayPattern":
                adjustInnerComments(node, node.elements, commentWS);
                break;
              case "ExportNamedDeclaration":
              case "ImportDeclaration":
                adjustInnerComments(node, node.specifiers, commentWS);
                break;
              case "ImportNamespaceSpecifier":
              case "ExportNamespaceSpecifier":
                adjustInnerComments(node, node.exportsFilter ?? [], commentWS);
                break;
              case "TSEnumBody":
                adjustInnerComments(node, node.members, commentWS);
                break;
              case "TSInterfaceBody":
                adjustInnerComments(node, node.body, commentWS);
                break;
              default: {
                setInnerComments(node, comments);
              }
            }
          } else {
            setInnerComments(node, comments);
          }
        }
      }
      finalizeRemainingComments() {
        const {
          commentStack
        } = this.state;
        for (let i = commentStack.length - 1; i >= 0; i--) {
          this.finalizeComment(commentStack[i]);
        }
        this.state.commentStack = [];
      }
      resetPreviousNodeTrailingComments(node) {
        const {
          commentStack
        } = this.state;
        const {
          length
        } = commentStack;
        if (length === 0) return;
        const commentWS = commentStack[length - 1];
        if (commentWS.leadingNode === node) {
          commentWS.leadingNode = null;
        }
      }
      replaceNodeInPendingComments(oldNode, newNode) {
        for (const commentWS of this.state.commentStack) {
          if (commentWS.leadingNode === oldNode) commentWS.leadingNode = newNode;
          if (commentWS.trailingNode === oldNode) commentWS.trailingNode = newNode;
        }
      }
      takeSurroundingComments(node, start, end) {
        const {
          commentStack
        } = this.state;
        const commentStackLength = commentStack.length;
        if (commentStackLength === 0) return;
        let i = commentStackLength - 1;
        for (; i >= 0; i--) {
          const commentWS = commentStack[i];
          const commentEnd = commentWS.end;
          const commentStart = commentWS.start;
          if (commentStart === end) {
            commentWS.leadingNode = node;
          } else if (commentEnd === start) {
            commentWS.trailingNode = node;
          } else if (commentEnd < start) {
            break;
          }
        }
      }
    };
    State = class _State {
      flags = 1024;
      get strict() {
        return (this.flags & 1) > 0;
      }
      set strict(v) {
        if (v) this.flags |= 1;
        else this.flags &= -2;
      }
      startIndex;
      curLine;
      lineStart;
      startLoc;
      endLoc;
      init({
        strictMode,
        sourceType,
        startIndex,
        startLine,
        startColumn
      }) {
        this.strict = strictMode === false ? false : strictMode === true ? true : sourceType === "module";
        this.startIndex = startIndex;
        this.curLine = startLine;
        this.lineStart = -startColumn;
        this.startLoc = this.endLoc = new Position(startLine, startColumn, startIndex);
      }
      errors = [];
      noArrowParamsConversionAt = [];
      tsArrowReturnTypeRestrictionAt = -1;
      regExpAllowedAt = -1;
      get canStartArrow() {
        return (this.flags & 2) > 0;
      }
      set canStartArrow(v) {
        if (v) this.flags |= 2;
        else this.flags &= -3;
      }
      get inType() {
        return (this.flags & 4) > 0;
      }
      set inType(v) {
        if (v) this.flags |= 4;
        else this.flags &= -5;
      }
      get noAnonFunctionType() {
        return (this.flags & 8) > 0;
      }
      set noAnonFunctionType(v) {
        if (v) this.flags |= 8;
        else this.flags &= -9;
      }
      get hasFlowComment() {
        return (this.flags & 16) > 0;
      }
      set hasFlowComment(v) {
        if (v) this.flags |= 16;
        else this.flags &= -17;
      }
      get isAmbientContext() {
        return (this.flags & 32) > 0;
      }
      set isAmbientContext(v) {
        if (v) this.flags |= 32;
        else this.flags &= -33;
      }
      get inAbstractClass() {
        return (this.flags & 64) > 0;
      }
      set inAbstractClass(v) {
        if (v) this.flags |= 64;
        else this.flags &= -65;
      }
      get inDisallowConditionalTypesContext() {
        return (this.flags & 128) > 0;
      }
      set inDisallowConditionalTypesContext(v) {
        if (v) this.flags |= 128;
        else this.flags &= -129;
      }
      get inHackPipelineBody() {
        return (this.flags & 256) > 0;
      }
      set inHackPipelineBody(v) {
        if (v) this.flags |= 256;
        else this.flags &= -257;
      }
      get seenTopicReference() {
        return (this.flags & 512) > 0;
      }
      set seenTopicReference(v) {
        if (v) this.flags |= 512;
        else this.flags &= -513;
      }
      labels = [];
      commentsLen = 0;
      commentStack = [];
      pos = 0;
      type = 138;
      value = null;
      start = 0;
      end = 0;
      lastTokEndLoc = null;
      lastTokStartLoc = null;
      context = [types.brace];
      get canStartJSXElement() {
        return (this.flags & 1024) > 0;
      }
      set canStartJSXElement(v) {
        if (v) this.flags |= 1024;
        else this.flags &= -1025;
      }
      get containsEsc() {
        return (this.flags & 2048) > 0;
      }
      set containsEsc(v) {
        if (v) this.flags |= 2048;
        else this.flags &= -2049;
      }
      firstInvalidTemplateEscapePos = null;
      get hasTopLevelAwait() {
        return (this.flags & 4096) > 0;
      }
      set hasTopLevelAwait(v) {
        if (v) this.flags |= 4096;
        else this.flags &= -4097;
      }
      get tsArrowReturnTypeAllowed() {
        return (this.flags & 8192) > 0;
      }
      set tsArrowReturnTypeAllowed(v) {
        if (v) this.flags |= 8192;
        else this.flags &= -8193;
      }
      get tsGenericArrowParams() {
        return (this.flags & 16384) > 0;
      }
      set tsGenericArrowParams(v) {
        if (v) this.flags |= 16384;
        else this.flags &= -16385;
      }
      strictErrors = /* @__PURE__ */ new Map();
      tokensLength = 0;
      curPosition() {
        return new Position(this.curLine, this.pos - this.lineStart, this.pos + this.startIndex);
      }
      clone() {
        const state = new _State();
        state.flags = this.flags;
        state.startIndex = this.startIndex;
        state.curLine = this.curLine;
        state.lineStart = this.lineStart;
        state.startLoc = this.startLoc;
        state.endLoc = this.endLoc;
        state.errors = this.errors.slice();
        state.noArrowParamsConversionAt = this.noArrowParamsConversionAt.slice();
        state.tsArrowReturnTypeRestrictionAt = this.tsArrowReturnTypeRestrictionAt;
        state.regExpAllowedAt = this.regExpAllowedAt;
        state.labels = this.labels.slice();
        state.commentsLen = this.commentsLen;
        state.commentStack = this.commentStack.slice();
        state.pos = this.pos;
        state.type = this.type;
        state.value = this.value;
        state.start = this.start;
        state.end = this.end;
        state.lastTokEndLoc = this.lastTokEndLoc;
        state.lastTokStartLoc = this.lastTokStartLoc;
        state.context = this.context.slice();
        state.firstInvalidTemplateEscapePos = this.firstInvalidTemplateEscapePos;
        state.strictErrors = this.strictErrors;
        state.tokensLength = this.tokensLength;
        return state;
      }
    };
    _isDigit = function isDigit(code2) {
      return code2 >= 48 && code2 <= 57;
    };
    forbiddenNumericSeparatorSiblings = {
      decBinOct: /* @__PURE__ */ new Set([46, 66, 69, 79, 95, 98, 101, 111, 43, 45]),
      hex: /* @__PURE__ */ new Set([46, 88, 95, 120])
    };
    isAllowedNumericSeparatorSibling = {
      bin: (ch) => ch === 48 || ch === 49,
      oct: (ch) => ch >= 48 && ch <= 55,
      dec: (ch) => ch >= 48 && ch <= 57,
      hex: (ch) => ch >= 48 && ch <= 57 || ch >= 65 && ch <= 70 || ch >= 97 && ch <= 102
    };
    VALID_REGEX_FLAGS = /* @__PURE__ */ new Set([103, 109, 115, 105, 121, 117, 100, 118]);
    Token = class {
      constructor(state) {
        const startIndex = state.startIndex || 0;
        this.type = state.type;
        this.value = state.value;
        this.start = startIndex + state.start;
        this.end = startIndex + state.end;
        this.loc = new SourceLocation(state.startLoc, state.endLoc);
      }
    };
    asciiIdentifierChar = new Uint8Array(128);
    for (let i = 0; i < 128; i++) {
      asciiIdentifierChar[i] = isIdentifierChar(i) ? 1 : 0;
    }
    keywordBuckets = [];
    maxKeywordLength = 0;
    keywords$1.forEach((type, word) => {
      const index = word.length << 7 | word.charCodeAt(0);
      (keywordBuckets[index] ??= []).push(word, type);
      if (word.length > maxKeywordLength) maxKeywordLength = word.length;
    });
    Tokenizer = class extends CommentsParser {
      isLookahead;
      tokens = [];
      constructor(options, input) {
        super();
        this.state = new State();
        this.state.init(options);
        this.input = input;
        this.length = input.length;
        this.comments = [];
        this.isLookahead = false;
        if (!locDataCache || locDataCache.length < (this.length + 1) * 2) {
          locDataCache = new Uint32Array((this.length + 1) * 2);
        }
        this.locData = locDataCache;
      }
      setLoc(loc) {
        const dataIndex = this.offsetToSourcePos(loc.index);
        this.locData[dataIndex * 2] = loc.line;
        this.locData[dataIndex * 2 + 1] = loc.column;
      }
      getLoc(locIndex) {
        const dataIndex = this.offsetToSourcePos(locIndex);
        const loc = new Position(this.locData[dataIndex * 2], this.locData[dataIndex * 2 + 1], locIndex);
        return loc;
      }
      pushToken(token) {
        this.tokens.length = this.state.tokensLength;
        this.tokens.push(token);
        ++this.state.tokensLength;
      }
      next() {
        this.checkKeywordEscapes();
        if (this.optionFlags & 512) {
          this.pushToken(new Token(this.state));
        }
        this.state.lastTokEndLoc = this.state.endLoc;
        this.state.lastTokStartLoc = this.state.startLoc;
        this.nextToken();
      }
      eat(type) {
        if (this.match(type)) {
          this.next();
          return true;
        } else {
          return false;
        }
      }
      match(type) {
        return this.state.type === type;
      }
      createLookaheadState(state) {
        return {
          pos: state.pos,
          value: null,
          type: state.type,
          start: state.start,
          end: state.end,
          context: [this.curContext()],
          inType: state.inType,
          strict: state.strict,
          startLoc: state.startLoc,
          lastTokEndLoc: state.lastTokEndLoc,
          curLine: state.curLine,
          lineStart: state.lineStart,
          curPosition: state.curPosition
        };
      }
      lookahead() {
        const old = this.state;
        this.state = this.createLookaheadState(old);
        this.isLookahead = true;
        this.nextToken();
        this.isLookahead = false;
        const curr = this.state;
        this.state = old;
        return curr;
      }
      nextTokenStart() {
        return this.nextTokenStartSince(this.state.pos);
      }
      nextTokenStartSince(pos) {
        const skipWhiteSpaceRe = this.inModule || !(this.optionFlags & 16384) ? skipWhiteSpace : skipWhiteSpaceAnnexB;
        skipWhiteSpaceRe.lastIndex = pos;
        return skipWhiteSpaceRe.test(this.input) ? skipWhiteSpaceRe.lastIndex : pos;
      }
      lookaheadCharCode() {
        return this.lookaheadCharCodeSince(this.state.pos);
      }
      lookaheadCharCodeSince(pos) {
        return this.input.charCodeAt(this.nextTokenStartSince(pos));
      }
      nextTokenInLineStart() {
        return this.nextTokenInLineStartSince(this.state.pos);
      }
      nextTokenInLineStartSince(pos) {
        skipWhiteSpaceInLine.lastIndex = pos;
        return skipWhiteSpaceInLine.test(this.input) ? skipWhiteSpaceInLine.lastIndex : pos;
      }
      lookaheadInLineCharCode() {
        return this.input.charCodeAt(this.nextTokenInLineStart());
      }
      codePointAtPos(pos) {
        let cp = this.input.charCodeAt(pos);
        if ((cp & 64512) === 55296 && ++pos < this.input.length) {
          const trail = this.input.charCodeAt(pos);
          if ((trail & 64512) === 56320) {
            cp = 65536 + ((cp & 1023) << 10) + (trail & 1023);
          }
        }
        return cp;
      }
      setStrict(strict) {
        this.state.strict = strict;
        if (strict) {
          this.state.strictErrors.forEach(([toParseError, at]) => this.raise(toParseError, at));
          this.state.strictErrors.clear();
        }
      }
      curContext() {
        return this.state.context[this.state.context.length - 1];
      }
      nextToken() {
        this.skipSpace();
        this.state.start = this.state.pos;
        if (!this.isLookahead) this.state.startLoc = this.state.curPosition();
        if (this.state.pos >= this.length) {
          this.finishToken(138);
          return;
        }
        this.getTokenFromCode(this.codePointAtPos(this.state.pos));
      }
      skipBlockComment(commentEnd) {
        let startLoc;
        if (!this.isLookahead) startLoc = this.state.curPosition();
        const start = this.state.pos;
        const end = this.input.indexOf(commentEnd, start + 2);
        if (end === -1) {
          throw this.raise(Errors.UnterminatedComment, this.state.curPosition());
        }
        this.state.pos = end + commentEnd.length;
        lineBreakG.lastIndex = start + 2;
        while (lineBreakG.test(this.input) && lineBreakG.lastIndex <= end) {
          ++this.state.curLine;
          this.state.lineStart = lineBreakG.lastIndex;
        }
        if (this.isLookahead) return;
        const comment = {
          type: "CommentBlock",
          value: this.input.slice(start + 2, end),
          start: this.sourceToOffsetPos(start),
          end: this.sourceToOffsetPos(end + commentEnd.length),
          loc: new SourceLocation(startLoc, this.state.curPosition())
        };
        if (this.optionFlags & 512) this.pushToken(comment);
        return comment;
      }
      skipLineComment(startSkip) {
        const start = this.state.pos;
        let startLoc;
        if (!this.isLookahead) startLoc = this.state.curPosition();
        let ch = this.input.charCodeAt(this.state.pos += startSkip);
        if (this.state.pos < this.length) {
          while (!isNewLine(ch) && ++this.state.pos < this.length) {
            ch = this.input.charCodeAt(this.state.pos);
          }
        }
        if (this.isLookahead) return;
        const end = this.state.pos;
        const value2 = this.input.slice(start + startSkip, end);
        const comment = {
          type: "CommentLine",
          value: value2,
          start: this.sourceToOffsetPos(start),
          end: this.sourceToOffsetPos(end),
          loc: new SourceLocation(startLoc, this.state.curPosition())
        };
        if (this.optionFlags & 512) this.pushToken(comment);
        return comment;
      }
      skipSpace() {
        const spaceStart = this.state.pos;
        const attachComment = (this.optionFlags & 8192) > 0;
        let comments;
        const {
          input,
          length
        } = this;
        let pos = spaceStart;
        loop: while (pos < length) {
          const ch = input.charCodeAt(pos);
          switch (ch) {
            case 32:
            case 160:
            case 9:
              ++pos;
              break;
            case 13:
              if (input.charCodeAt(pos + 1) === 10) {
                ++pos;
              }
            case 10:
            case 8232:
            case 8233:
              ++pos;
              ++this.state.curLine;
              this.state.lineStart = pos;
              break;
            case 47:
              switch (input.charCodeAt(pos + 1)) {
                case 42: {
                  this.state.pos = pos;
                  const comment = this.skipBlockComment("*/");
                  pos = this.state.pos;
                  if (comment !== void 0) {
                    this.addComment(comment);
                    if (attachComment) {
                      (comments ??= []).push(comment);
                    }
                  }
                  break;
                }
                case 47: {
                  this.state.pos = pos;
                  const comment = this.skipLineComment(2);
                  pos = this.state.pos;
                  if (comment !== void 0) {
                    this.addComment(comment);
                    if (attachComment) {
                      (comments ??= []).push(comment);
                    }
                  }
                  break;
                }
                default:
                  break loop;
              }
              break;
            default:
              if (isWhitespace(ch)) {
                ++pos;
              } else if (ch === 45 && !this.inModule && this.optionFlags & 16384) {
                if (input.charCodeAt(pos + 1) === 45 && input.charCodeAt(pos + 2) === 62 && (spaceStart === 0 || this.state.lineStart > spaceStart)) {
                  this.state.pos = pos;
                  const comment = this.skipLineComment(3);
                  pos = this.state.pos;
                  if (comment !== void 0) {
                    this.addComment(comment);
                    if (attachComment) {
                      (comments ??= []).push(comment);
                    }
                  }
                } else {
                  break loop;
                }
              } else if (ch === 60 && !this.inModule && this.optionFlags & 16384) {
                if (input.charCodeAt(pos + 1) === 33 && input.charCodeAt(pos + 2) === 45 && input.charCodeAt(pos + 3) === 45) {
                  this.state.pos = pos;
                  const comment = this.skipLineComment(4);
                  pos = this.state.pos;
                  if (comment !== void 0) {
                    this.addComment(comment);
                    if (attachComment) {
                      (comments ??= []).push(comment);
                    }
                  }
                } else {
                  break loop;
                }
              } else {
                break loop;
              }
          }
        }
        this.state.pos = pos;
        if (comments?.length) {
          const end = this.state.pos;
          const commentWhitespace = {
            start: this.sourceToOffsetPos(spaceStart),
            end: this.sourceToOffsetPos(end),
            comments,
            leadingNode: null,
            trailingNode: null,
            containingNode: null
          };
          this.state.commentStack.push(commentWhitespace);
        }
      }
      finishToken(type, val) {
        this.state.end = this.state.pos;
        this.state.endLoc = this.state.curPosition();
        const prevType = this.state.type;
        this.state.type = type;
        this.state.value = val;
        if (!this.isLookahead) {
          this.updateContext(prevType);
        }
      }
      replaceToken(type) {
        this.state.type = type;
        this.updateContext();
      }
      readToken_numberSign() {
        if (this.state.pos === 0 && this.readToken_interpreter()) {
          return;
        }
        const nextPos = this.state.pos + 1;
        const next = this.codePointAtPos(nextPos);
        if (next >= 48 && next <= 57) {
          throw this.raise(Errors.UnexpectedDigitAfterHash, this.state.curPosition());
        }
        if (isIdentifierStart(next)) {
          ++this.state.pos;
          this.finishToken(137, this.readWord1(next));
        } else if (next === 92) {
          ++this.state.pos;
          this.finishToken(137, this.readWord1());
        } else {
          this.finishOp(23, 1);
        }
      }
      readToken_dot() {
        const next = this.input.charCodeAt(this.state.pos + 1);
        if (next >= 48 && next <= 57) {
          this.readNumber(true);
          return;
        }
        if (next === 46 && this.input.charCodeAt(this.state.pos + 2) === 46) {
          this.state.pos += 3;
          this.finishToken(17);
        } else {
          ++this.state.pos;
          this.finishToken(12);
        }
      }
      readToken_slash() {
        const next = this.input.charCodeAt(this.state.pos + 1);
        if (next === 61) {
          this.finishOp(27, 2);
        } else {
          this.finishOp(52, 1);
        }
      }
      readToken_interpreter() {
        if (this.state.pos !== 0 || this.length < 2) return false;
        let ch = this.input.charCodeAt(this.state.pos + 1);
        if (ch !== 33) return false;
        const start = this.state.pos;
        this.state.pos += 1;
        while (!isNewLine(ch) && ++this.state.pos < this.length) {
          ch = this.input.charCodeAt(this.state.pos);
        }
        const value2 = this.input.slice(start + 2, this.state.pos);
        this.finishToken(24, value2);
        return true;
      }
      readToken_mult_modulo(code2) {
        let type = code2 === 42 ? 51 : 50;
        let width = 1;
        let next = this.input.charCodeAt(this.state.pos + 1);
        if (code2 === 42 && next === 42) {
          width++;
          next = this.input.charCodeAt(this.state.pos + 2);
          type = 53;
        }
        if (next === 61 && !this.state.inType) {
          width++;
          type = code2 === 37 ? 29 : 26;
        }
        this.finishOp(type, width);
      }
      readToken_pipe_amp(code2) {
        const next = this.input.charCodeAt(this.state.pos + 1);
        if (next === code2) {
          if (this.input.charCodeAt(this.state.pos + 2) === 61) {
            this.finishOp(26, 3);
          } else {
            this.finishOp(code2 === 124 ? 37 : 38, 2);
          }
          return;
        }
        if (code2 === 124) {
          if (next === 62) {
            this.finishOp(35, 2);
            return;
          }
        }
        if (next === 61) {
          this.finishOp(26, 2);
          return;
        }
        this.finishOp(code2 === 124 ? 39 : 41, 1);
      }
      readToken_caret() {
        const next = this.input.charCodeAt(this.state.pos + 1);
        if (next === 61 && !this.state.inType) {
          this.finishOp(28, 2);
        } else if (next === 94 && this.hasPlugin(["pipelineOperator", {
          proposal: "hack",
          topicToken: "^^"
        }])) {
          this.finishOp(33, 2);
          const lookaheadCh = this.input.codePointAt(this.state.pos);
          if (lookaheadCh === 94) {
            this.unexpected();
          }
        } else {
          this.finishOp(40, 1);
        }
      }
      readToken_atSign() {
        const next = this.input.charCodeAt(this.state.pos + 1);
        if (next === 64 && this.hasPlugin(["pipelineOperator", {
          proposal: "hack",
          topicToken: "@@"
        }])) {
          this.finishOp(34, 2);
        } else {
          this.finishOp(22, 1);
        }
      }
      readToken_plus_min(code2) {
        const next = this.input.charCodeAt(this.state.pos + 1);
        if (next === code2) {
          this.finishOp(30, 2);
          return;
        }
        if (next === 61) {
          this.finishOp(26, 2);
        } else {
          this.finishOp(49, 1);
        }
      }
      readToken_lt() {
        const {
          pos
        } = this.state;
        const next = this.input.charCodeAt(pos + 1);
        if (next === 60) {
          if (this.input.charCodeAt(pos + 2) === 61) {
            this.finishOp(26, 3);
            return;
          }
          this.finishOp(47, 2);
          return;
        }
        if (next === 61) {
          this.finishOp(45, 2);
          return;
        }
        this.finishOp(43, 1);
      }
      readToken_gt() {
        const {
          pos
        } = this.state;
        const next = this.input.charCodeAt(pos + 1);
        if (next === 62) {
          const size = this.input.charCodeAt(pos + 2) === 62 ? 3 : 2;
          if (this.input.charCodeAt(pos + size) === 61) {
            this.finishOp(26, size + 1);
            return;
          }
          this.finishOp(48, size);
          return;
        }
        if (next === 61) {
          this.finishOp(45, 2);
          return;
        }
        this.finishOp(44, 1);
      }
      readToken_eq_excl(code2) {
        const next = this.input.charCodeAt(this.state.pos + 1);
        if (next === 61) {
          this.finishOp(42, this.input.charCodeAt(this.state.pos + 2) === 61 ? 3 : 2);
          return;
        }
        if (code2 === 61 && next === 62) {
          this.state.pos += 2;
          this.finishToken(15);
          return;
        }
        this.finishOp(code2 === 61 ? 25 : 31, 1);
      }
      readToken_question() {
        const next = this.input.charCodeAt(this.state.pos + 1);
        const next2 = this.input.charCodeAt(this.state.pos + 2);
        if (next === 63) {
          if (next2 === 61) {
            this.finishOp(26, 3);
          } else {
            this.finishOp(36, 2);
          }
        } else if (next === 46 && !(next2 >= 48 && next2 <= 57)) {
          this.state.pos += 2;
          this.finishToken(14);
        } else {
          ++this.state.pos;
          this.finishToken(13);
        }
      }
      getTokenFromCode(code2) {
        switch (code2) {
          case 46:
            this.readToken_dot();
            return;
          case 40:
            ++this.state.pos;
            this.finishToken(6);
            return;
          case 41:
            ++this.state.pos;
            this.finishToken(7);
            return;
          case 59:
            ++this.state.pos;
            this.finishToken(9);
            return;
          case 44:
            ++this.state.pos;
            this.finishToken(8);
            return;
          case 91:
            ++this.state.pos;
            this.finishToken(0);
            return;
          case 93:
            ++this.state.pos;
            this.finishToken(1);
            return;
          case 123:
            ++this.state.pos;
            this.finishToken(2);
            return;
          case 125:
            ++this.state.pos;
            this.finishToken(4);
            return;
          case 58:
            if (this.hasPlugin("functionBind") && this.input.charCodeAt(this.state.pos + 1) === 58) {
              this.finishOp(11, 2);
            } else {
              ++this.state.pos;
              this.finishToken(10);
            }
            return;
          case 63:
            this.readToken_question();
            return;
          case 96:
            this.readTemplateToken();
            return;
          case 48: {
            const next = this.input.charCodeAt(this.state.pos + 1);
            if (next === 120 || next === 88) {
              this.readRadixNumber(16);
              return;
            }
            if (next === 111 || next === 79) {
              this.readRadixNumber(8);
              return;
            }
            if (next === 98 || next === 66) {
              this.readRadixNumber(2);
              return;
            }
          }
          case 49:
          case 50:
          case 51:
          case 52:
          case 53:
          case 54:
          case 55:
          case 56:
          case 57:
            this.readNumber(false);
            return;
          case 34:
          case 39:
            this.readString(code2);
            return;
          case 47:
            this.readToken_slash();
            return;
          case 37:
          case 42:
            this.readToken_mult_modulo(code2);
            return;
          case 124:
          case 38:
            this.readToken_pipe_amp(code2);
            return;
          case 94:
            this.readToken_caret();
            return;
          case 43:
          case 45:
            this.readToken_plus_min(code2);
            return;
          case 60:
            this.readToken_lt();
            return;
          case 62:
            this.readToken_gt();
            return;
          case 61:
          case 33:
            this.readToken_eq_excl(code2);
            return;
          case 126:
            this.finishOp(32, 1);
            return;
          case 64:
            this.readToken_atSign();
            return;
          case 35:
            this.readToken_numberSign();
            return;
          case 92:
            this.readWord();
            return;
          default:
            if (isIdentifierStart(code2)) {
              this.readWord(code2);
              return;
            }
        }
        throw this.raise(Errors.InvalidOrUnexpectedToken, this.state.curPosition(), {
          unexpected: String.fromCodePoint(code2)
        });
      }
      finishOp(type, size) {
        const str = this.input.slice(this.state.pos, this.state.pos + size);
        this.state.pos += size;
        this.finishToken(type, str);
      }
      readRegexp() {
        const startLoc = this.state.startLoc;
        const start = this.state.start + 1;
        let escaped, inClass;
        let {
          pos
        } = this.state;
        for (; ; ++pos) {
          if (pos >= this.length) {
            throw this.raise(Errors.UnterminatedRegExp, createPositionWithColumnOffset(startLoc, 1));
          }
          const ch = this.input.charCodeAt(pos);
          if (isNewLine(ch)) {
            throw this.raise(Errors.UnterminatedRegExp, createPositionWithColumnOffset(startLoc, 1));
          }
          if (escaped) {
            escaped = false;
          } else {
            if (ch === 91) {
              inClass = true;
            } else if (ch === 93 && inClass) {
              inClass = false;
            } else if (ch === 47 && !inClass) {
              break;
            }
            escaped = ch === 92;
          }
        }
        const content = this.input.slice(start, pos);
        ++pos;
        let mods = "";
        const nextPos = () => createPositionWithColumnOffset(startLoc, pos + 2 - start);
        while (pos < this.length) {
          const cp = this.codePointAtPos(pos);
          const char = String.fromCharCode(cp);
          if (VALID_REGEX_FLAGS.has(cp)) {
            if (cp === 118) {
              if (mods.includes("u")) {
                this.raise(Errors.IncompatibleRegExpUVFlags, nextPos());
              }
            } else if (cp === 117) {
              if (mods.includes("v")) {
                this.raise(Errors.IncompatibleRegExpUVFlags, nextPos());
              }
            }
            if (mods.includes(char)) {
              this.raise(Errors.DuplicateRegExpFlags, nextPos());
            }
          } else if (isIdentifierChar(cp) || cp === 92) {
            this.raise(Errors.MalformedRegExpFlags, nextPos());
          } else {
            break;
          }
          ++pos;
          mods += char;
        }
        this.state.pos = pos;
        this.finishToken(136, {
          pattern: content,
          flags: mods
        });
      }
      readInt(radix, len, forceLen = false, allowNumSeparator = true) {
        const {
          n,
          pos
        } = readInt(this.input, this.state.pos, this.state.lineStart, this.state.curLine, radix, len, forceLen, allowNumSeparator, this.errorHandlers_readInt, false);
        this.state.pos = pos;
        return n;
      }
      readLiteralInt(radix) {
        let pos = this.state.pos;
        let val = 0;
        let code2;
        for (; ; ) {
          code2 = this.input.charCodeAt(pos);
          let digit;
          if (code2 >= 48 && code2 <= 57) {
            digit = code2 - 48;
          } else {
            digit = (code2 | 32) - 97;
            if (digit < 0 || digit > 5) break;
            digit += 10;
          }
          if (digit >= radix) break;
          val = val * radix + digit;
          ++pos;
        }
        if (code2 === 95 || code2 >= 48 && code2 <= 57) {
          return this.readInt(radix);
        }
        if (pos === this.state.pos) return null;
        this.state.pos = pos;
        return val;
      }
      readRadixNumber(radix) {
        const start = this.state.pos;
        const startLoc = this.state.curPosition();
        this.state.pos += 2;
        let val = this.readLiteralInt(radix);
        const end = this.state.pos;
        if (val == null) {
          this.raise(Errors.InvalidDigit, createPositionWithColumnOffset(startLoc, 2), {
            radix
          });
        }
        const isBigInt = this.input.charCodeAt(this.state.pos) === 110;
        if (isBigInt) ++this.state.pos;
        if (isIdentifierStart(this.codePointAtPos(this.state.pos))) {
          throw this.raise(Errors.NumberIdentifier, this.state.curPosition());
        }
        if (isBigInt || val !== null && val > Number.MAX_SAFE_INTEGER) {
          const str = this.input.slice(start, end).replaceAll("_", "");
          if (isBigInt) {
            this.finishToken(135, str);
            return;
          }
          val = Number(radix !== 16 && this.optionFlags & 4096 ? str.replace(radix === 2 ? /[2-9]/g : /[89]/g, "0") : str);
        }
        this.finishToken(134, val);
      }
      readNumber(startsWithDot) {
        const start = this.state.pos;
        const startLoc = this.state.curPosition();
        let isFloat = false;
        let isOctal = false;
        const integerValue = startsWithDot ? 0 : this.readLiteralInt(10);
        const hasLeadingZero = this.state.pos - start >= 2 && this.input.charCodeAt(start) === 48;
        if (hasLeadingZero) {
          const integer = this.input.slice(start, this.state.pos);
          this.recordStrictModeErrors(Errors.StrictOctalLiteral, startLoc);
          if (!this.state.strict) {
            const underscorePos = integer.indexOf("_");
            if (underscorePos > 0) {
              this.raise(Errors.ZeroDigitNumericSeparator, createPositionWithColumnOffset(startLoc, underscorePos));
            }
          }
          isOctal = !/[89]/.test(integer);
        }
        let next = this.input.charCodeAt(this.state.pos);
        if (next === 46 && !isOctal) {
          ++this.state.pos;
          this.readLiteralInt(10);
          isFloat = true;
          next = this.input.charCodeAt(this.state.pos);
        }
        if ((next === 69 || next === 101) && !isOctal) {
          next = this.input.charCodeAt(++this.state.pos);
          if (next === 43 || next === 45) {
            ++this.state.pos;
          }
          if (this.readLiteralInt(10) === null) {
            this.raise(Errors.InvalidOrMissingExponent, startLoc);
          }
          isFloat = true;
          next = this.input.charCodeAt(this.state.pos);
        }
        const end = this.state.pos;
        const isBigInt = next === 110;
        if (isBigInt) {
          if (isFloat || hasLeadingZero) {
            this.raise(Errors.InvalidBigIntLiteral, startLoc);
          }
          ++this.state.pos;
        }
        if (isIdentifierStart(this.codePointAtPos(this.state.pos))) {
          throw this.raise(Errors.NumberIdentifier, this.state.curPosition());
        }
        if (!isFloat && !isBigInt && !hasLeadingZero && integerValue <= Number.MAX_SAFE_INTEGER) {
          this.finishToken(134, integerValue);
          return;
        }
        const str = this.input.slice(start, end).replaceAll("_", "");
        if (isBigInt) {
          this.finishToken(135, str);
          return;
        }
        const val = isOctal ? parseInt(str, 8) : parseFloat(str);
        this.finishToken(134, val);
      }
      readCodePoint(throwOnInvalid) {
        const {
          code: code2,
          pos
        } = readCodePoint(this.input, this.state.pos, this.state.lineStart, this.state.curLine, throwOnInvalid, this.errorHandlers_readCodePoint);
        this.state.pos = pos;
        return code2;
      }
      readString(quote) {
        const {
          str,
          pos,
          curLine,
          lineStart
        } = readStringContents(quote === 34 ? "double" : "single", this.input, this.state.pos + 1, this.state.lineStart, this.state.curLine, this.errorHandlers_readStringContents_string);
        this.state.pos = pos + 1;
        this.state.lineStart = lineStart;
        this.state.curLine = curLine;
        this.finishToken(133, str);
      }
      readTemplateContinuation() {
        if (!this.match(4)) {
          this.unexpected(null, 4);
        }
        this.state.pos--;
        this.readTemplateToken();
      }
      readTemplateToken() {
        const opening = this.input[this.state.pos];
        const {
          str,
          firstInvalidLoc,
          pos,
          curLine,
          lineStart
        } = readStringContents("template", this.input, this.state.pos + 1, this.state.lineStart, this.state.curLine, this.errorHandlers_readStringContents_template);
        this.state.pos = pos + 1;
        this.state.lineStart = lineStart;
        this.state.curLine = curLine;
        if (firstInvalidLoc) {
          this.state.firstInvalidTemplateEscapePos = new Position(firstInvalidLoc.curLine, firstInvalidLoc.pos - firstInvalidLoc.lineStart, this.sourceToOffsetPos(firstInvalidLoc.pos));
        }
        if (this.input.codePointAt(pos) === 96) {
          this.finishToken(20, firstInvalidLoc ? null : opening + str + "`");
        } else {
          this.state.pos++;
          this.finishToken(21, firstInvalidLoc ? null : opening + str + "${");
        }
      }
      recordStrictModeErrors(toParseError, at) {
        if (this.isLookahead) return;
        const index = at.index;
        if (this.state.strict && !this.state.strictErrors.has(index)) {
          this.raise(toParseError, at);
        } else {
          this.state.strictErrors.set(index, [toParseError, at]);
        }
      }
      readWord1(firstCode) {
        this.state.containsEsc = false;
        let word = "";
        const start = this.state.pos;
        let chunkStart = start;
        const {
          input,
          length
        } = this;
        let pos = start;
        if (firstCode !== void 0) {
          pos += firstCode <= 65535 ? 1 : 2;
        }
        while (pos < length) {
          let ch = input.charCodeAt(pos);
          if (ch < 128) {
            if (asciiIdentifierChar[ch] === 1) {
              ++pos;
              continue;
            }
            if (ch !== 92) break;
            this.state.containsEsc = true;
            word += input.slice(chunkStart, pos);
            this.state.pos = pos;
            const escStart = this.state.curPosition();
            const identifierCheck = pos === start ? isIdentifierStart : isIdentifierChar;
            if (input.charCodeAt(++this.state.pos) !== 117) {
              this.raise(Errors.MissingUnicodeEscape, this.state.curPosition());
              chunkStart = this.state.pos - 1;
              pos = this.state.pos;
              continue;
            }
            ++this.state.pos;
            const esc2 = this.readCodePoint(true);
            if (esc2 !== null) {
              if (!identifierCheck(esc2)) {
                this.raise(Errors.EscapedCharNotAnIdentifier, escStart);
              }
              word += String.fromCodePoint(esc2);
            }
            chunkStart = pos = this.state.pos;
          } else {
            if ((ch & 64512) === 55296 && pos + 1 < length) {
              const trail = input.charCodeAt(pos + 1);
              if ((trail & 64512) === 56320) {
                ch = 65536 + ((ch & 1023) << 10) + (trail & 1023);
              }
            }
            if (isIdentifierChar(ch)) {
              pos += ch <= 65535 ? 1 : 2;
            } else {
              break;
            }
          }
        }
        this.state.pos = pos;
        return word + input.slice(chunkStart, pos);
      }
      readWord(firstCode) {
        const word = this.readWord1(firstCode);
        const type = lookupKeyword(word, firstCode === void 0 ? word.charCodeAt(0) : firstCode);
        if (type !== void 0) {
          this.finishToken(type, tokenLabelName(type));
        } else {
          this.finishToken(131, word);
        }
      }
      checkKeywordEscapes() {
        const {
          type
        } = this.state;
        if (tokenIsKeyword(type) && this.state.containsEsc) {
          this.raise(Errors.InvalidEscapedReservedWord, this.state.startLoc, {
            reservedWord: tokenLabelName(type)
          });
        }
      }
      raise(toParseError, at, details = {}) {
        const loc = at instanceof Position ? at : typeof at === "number" ? this.getLoc(at) : this.optionFlags & 256 ? at.loc.start : this.getLoc(at.start);
        const pos = at instanceof Position ? loc.index : typeof at === "number" ? at : at.start;
        const error = toParseError(loc, pos, details);
        if (!(this.optionFlags & 4096)) throw error;
        if (!this.isLookahead) this.state.errors.push(error);
        return error;
      }
      raiseOverwrite(toParseError, at, details = {}) {
        const loc = at instanceof Position ? at : this.optionFlags & 256 ? at.loc.start : this.getLoc(at.start);
        const pos = at instanceof Position ? loc.index : at.start;
        const errors = this.state.errors;
        for (let i = errors.length - 1; i >= 0; i--) {
          const error = errors[i];
          if (error.pos === pos) {
            return errors[i] = toParseError(loc, pos, details);
          }
          if (error.pos < pos) break;
        }
        return this.raise(toParseError, loc, details);
      }
      updateContext(prevType) {
      }
      unexpected(loc, type) {
        throw this.raise(Errors.UnexpectedToken, loc != null ? loc : this.state.startLoc, {
          expected: type ? tokenLabelName(type) : null
        });
      }
      expectPlugin(pluginName, loc) {
        if (this.hasPlugin(pluginName)) {
          return true;
        }
        throw this.raise(Errors.MissingPlugin, loc != null ? loc : this.state.startLoc, {
          missingPlugin: [pluginName]
        });
      }
      expectOnePlugin(pluginNames) {
        if (!pluginNames.some((name) => this.hasPlugin(name))) {
          throw this.raise(Errors.MissingOneOfPlugins, this.state.startLoc, {
            missingPlugin: pluginNames
          });
        }
      }
      errorBuilder(error) {
        return (pos, lineStart, curLine) => {
          this.raise(error, buildPosition(pos, lineStart, curLine));
        };
      }
      errorHandlers_readInt = {
        invalidDigit: (pos, lineStart, curLine, radix) => {
          this.raise(Errors.InvalidDigit, buildPosition(pos, lineStart, curLine), {
            radix
          });
        },
        numericSeparatorInEscapeSequence: this.errorBuilder(Errors.NumericSeparatorInEscapeSequence),
        unexpectedNumericSeparator: this.errorBuilder(Errors.UnexpectedNumericSeparator)
      };
      errorHandlers_readCodePoint = {
        ...this.errorHandlers_readInt,
        invalidEscapeSequence: this.errorBuilder(Errors.InvalidEscapeSequence),
        invalidCodePoint: this.errorBuilder(Errors.InvalidCodePoint)
      };
      errorHandlers_readStringContents_string = {
        ...this.errorHandlers_readCodePoint,
        strictNumericEscape: (pos, lineStart, curLine) => {
          this.recordStrictModeErrors(Errors.StrictNumericEscape, buildPosition(pos, lineStart, curLine));
        },
        unterminated: (pos, lineStart, curLine) => {
          throw this.raise(Errors.UnterminatedString, buildPosition(pos - 1, lineStart, curLine));
        }
      };
      errorHandlers_readStringContents_template = {
        ...this.errorHandlers_readCodePoint,
        strictNumericEscape: this.errorBuilder(Errors.StrictNumericEscape),
        unterminated: (pos, lineStart, curLine) => {
          throw this.raise(Errors.UnterminatedTemplate, buildPosition(pos, lineStart, curLine));
        }
      };
    };
    ClassScope = class {
      privateNames = /* @__PURE__ */ new Set();
      loneAccessors = /* @__PURE__ */ new Map();
      undefinedPrivateNames = /* @__PURE__ */ new Map();
    };
    ClassScopeHandler = class {
      parser;
      stack = [];
      constructor(parser) {
        this.parser = parser;
      }
      current() {
        return this.stack[this.stack.length - 1];
      }
      enter() {
        this.stack.push(new ClassScope());
      }
      exit() {
        const oldClassScope = this.stack.pop();
        const current = this.current();
        for (const [name, loc] of Array.from(oldClassScope.undefinedPrivateNames)) {
          if (current) {
            if (!current.undefinedPrivateNames.has(name)) {
              current.undefinedPrivateNames.set(name, loc);
            }
          } else {
            this.parser.raise(Errors.InvalidPrivateFieldResolution, loc, {
              identifierName: name
            });
          }
        }
      }
      declarePrivateName(name, elementType, loc) {
        const {
          privateNames,
          loneAccessors,
          undefinedPrivateNames
        } = this.current();
        let redefined = privateNames.has(name);
        if (elementType & 3) {
          const accessor = redefined && loneAccessors.get(name);
          if (accessor) {
            const oldStatic = accessor & 4;
            const newStatic = elementType & 4;
            const oldKind = accessor & 3;
            const newKind = elementType & 3;
            redefined = oldKind === newKind || oldStatic !== newStatic;
            if (!redefined) loneAccessors.delete(name);
          } else if (!redefined) {
            loneAccessors.set(name, elementType);
          }
        }
        if (redefined) {
          this.parser.raise(Errors.PrivateNameRedeclaration, loc, {
            identifierName: name
          });
        }
        privateNames.add(name);
        undefinedPrivateNames.delete(name);
      }
      usePrivateName(name, loc) {
        let classScope;
        for (classScope of this.stack) {
          if (classScope.privateNames.has(name)) return;
        }
        if (classScope) {
          classScope.undefinedPrivateNames.set(name, loc);
        } else {
          this.parser.raise(Errors.InvalidPrivateFieldResolution, loc, {
            identifierName: name
          });
        }
      }
    };
    ExpressionScope = class {
      constructor(type = 0) {
        this.type = type;
      }
      canBeArrowParameterDeclaration() {
        return this.type === 2 || this.type === 1;
      }
      isCertainlyParameterDeclaration() {
        return this.type === 3;
      }
      isInitializer() {
        return this.type === 4;
      }
    };
    ArrowHeadParsingScope = class extends ExpressionScope {
      declarationErrors = /* @__PURE__ */ new Map();
      constructor(type) {
        super(type);
      }
      recordDeclarationError(ParsingErrorClass, index) {
        this.declarationErrors.set(index, ParsingErrorClass);
      }
      clearDeclarationError(index) {
        this.declarationErrors.delete(index);
      }
      iterateErrors(iterator) {
        this.declarationErrors.forEach(iterator);
      }
    };
    ExpressionScopeHandler = class {
      parser;
      stack = [new ExpressionScope()];
      constructor(parser) {
        this.parser = parser;
      }
      enter(scope) {
        this.stack.push(scope);
      }
      exit() {
        this.stack.pop();
      }
      canBeInParameters() {
        const scope = this.stack[this.stack.length - 1];
        return scope.canBeArrowParameterDeclaration() || scope.isCertainlyParameterDeclaration();
      }
      recordParameterInitializerError(toParseError, loc) {
        const {
          stack
        } = this;
        let i = stack.length - 1;
        let scope = stack[i];
        while (!scope.isCertainlyParameterDeclaration()) {
          if (scope.canBeArrowParameterDeclaration()) {
            scope.recordDeclarationError(toParseError, loc);
          } else if (!scope.isInitializer()) {
            return;
          }
          scope = stack[--i];
        }
        this.parser.raise(toParseError, loc);
      }
      recordArrowParameterBindingError(error, node) {
        const {
          stack
        } = this;
        const scope = stack[stack.length - 1];
        const origin = node.start;
        if (scope.isCertainlyParameterDeclaration()) {
          this.parser.raise(error, origin);
        } else if (scope.canBeArrowParameterDeclaration()) {
          scope.recordDeclarationError(error, origin);
        } else {
          return;
        }
      }
      recordAsyncArrowParametersError(at) {
        const {
          stack
        } = this;
        for (let i = stack.length - 1; ; i--) {
          const scope = stack[i];
          if (scope.canBeArrowParameterDeclaration()) {
            if (scope.type === 2) {
              scope.recordDeclarationError(Errors.AwaitBindingIdentifier, at);
            }
          } else if (!scope.isInitializer()) {
            return;
          }
        }
      }
      validateAsPattern() {
        const {
          stack
        } = this;
        const currentScope = stack[stack.length - 1];
        if (!currentScope.canBeArrowParameterDeclaration()) return;
        currentScope.iterateErrors((toParseError, key) => {
          this.parser.raise(toParseError, key);
          for (let i = stack.length - 2; ; i--) {
            const scope = stack[i];
            if (scope.canBeArrowParameterDeclaration()) {
              scope.clearDeclarationError(key);
            } else if (!scope.isInitializer()) {
              break;
            }
          }
        });
      }
    };
    sharedExpressionScope = new ExpressionScope();
    parameterDeclarationScope = new ExpressionScope(3);
    initializerScope = new ExpressionScope(4);
    ProductionParameterHandler = class {
      stacks = [];
      enter(flags) {
        this.stacks.push(flags);
      }
      exit() {
        this.stacks.pop();
      }
      currentFlags() {
        return this.stacks[this.stacks.length - 1];
      }
      get hasAwait() {
        return (this.currentFlags() & 2) > 0;
      }
      get hasYield() {
        return (this.currentFlags() & 1) > 0;
      }
      get hasReturn() {
        return (this.currentFlags() & 4) > 0;
      }
      get hasIn() {
        return (this.currentFlags() & 8) > 0;
      }
      get inFSharpPipelineDirectBody() {
        return (this.currentFlags() & 16) === 0;
      }
    };
    UtilParser = class extends Tokenizer {
      addExtra(node, key, value2, enumerable = true) {
        if (!node) return;
        let {
          extra
        } = node;
        if (extra == null) {
          extra = {};
          node.extra = extra;
        }
        if (enumerable) {
          extra[key] = value2;
        } else {
          Object.defineProperty(extra, key, {
            enumerable,
            value: value2
          });
        }
      }
      isContextual(token) {
        return this.state.type === token && !this.state.containsEsc;
      }
      isUnparsedContextual(nameStart, name) {
        if (this.input.startsWith(name, nameStart)) {
          const nextCh = this.input.charCodeAt(nameStart + name.length);
          return !(isIdentifierChar(nextCh) || nextCh === 92 || (nextCh & 64512) === 55296);
        }
        return false;
      }
      isLookaheadContextual(name) {
        const next = this.nextTokenStart();
        return this.isUnparsedContextual(next, name);
      }
      eatContextual(token) {
        if (this.isContextual(token)) {
          this.next();
          return true;
        }
        return false;
      }
      expectContextual(token, toParseError) {
        if (!this.eatContextual(token)) {
          if (toParseError != null) {
            throw this.raise(toParseError, this.state.startLoc);
          }
          this.unexpected(null, token);
        }
      }
      canInsertSemicolon() {
        return this.match(138) || this.match(4) || this.hasPrecedingLineBreak();
      }
      hasPrecedingLineBreak() {
        return hasNewLine(this.input, this.offsetToSourcePos(this.state.lastTokEndLoc.index), this.state.start);
      }
      hasFollowingLineBreak() {
        return hasNewLine(this.input, this.state.end, this.nextTokenStart());
      }
      isLineTerminator() {
        return this.eat(9) || this.canInsertSemicolon();
      }
      semicolon(allowAsi = true) {
        if (allowAsi ? this.isLineTerminator() : this.eat(9)) return;
        this.raise(Errors.MissingSemicolon, this.state.lastTokEndLoc);
      }
      expect(type, loc) {
        if (!this.eat(type)) {
          this.unexpected(loc, type);
        }
      }
      snapshotScopeStacks() {
        return {
          scopeDepth: this.scope.scopeStack.length,
          prodParamDepth: this.prodParam.stacks.length,
          classScopeDepth: this.classScope.stack.length,
          expressionScopeDepth: this.expressionScope.stack.length
        };
      }
      restoreScopeStacks(snapshot) {
        const {
          scope
        } = this;
        while (scope.scopeStack.length > snapshot.scopeDepth) scope.exit();
        this.prodParam.stacks.length = snapshot.prodParamDepth;
        this.classScope.stack.length = snapshot.classScopeDepth;
        this.expressionScope.stack.length = snapshot.expressionScopeDepth;
      }
      tryParse(fn, oldState = this.state.clone()) {
        const abortSignal = {
          node: null
        };
        const scopeStacksSnapshot = this.snapshotScopeStacks();
        try {
          const node = fn((node2 = null) => {
            abortSignal.node = node2;
            throw abortSignal;
          });
          if (this.state.errors.length > oldState.errors.length) {
            const failState = this.state;
            this.state = oldState;
            this.state.tokensLength = failState.tokensLength;
            return {
              node,
              error: failState.errors[oldState.errors.length],
              thrown: false,
              aborted: false,
              failState
            };
          }
          return {
            node,
            error: null,
            thrown: false,
            aborted: false,
            failState: null
          };
        } catch (error) {
          const failState = this.state;
          this.state = oldState;
          this.restoreScopeStacks(scopeStacksSnapshot);
          if (error instanceof SyntaxError) {
            return {
              node: null,
              error,
              thrown: true,
              aborted: false,
              failState
            };
          }
          if (error === abortSignal) {
            return {
              node: abortSignal.node,
              error: null,
              thrown: false,
              aborted: true,
              failState
            };
          }
          throw error;
        }
      }
      checkExpressionErrors(refExpressionErrors, andThrow) {
        if (!refExpressionErrors) return false;
        const {
          shorthandAssignLoc,
          doubleProtoLoc,
          privateKeyLoc,
          optionalParametersLoc,
          voidPatternLoc
        } = refExpressionErrors;
        const hasErrors = !!shorthandAssignLoc || !!doubleProtoLoc || !!optionalParametersLoc || !!privateKeyLoc || !!voidPatternLoc;
        if (!andThrow) {
          return hasErrors;
        }
        if (shorthandAssignLoc != null) {
          this.raise(Errors.InvalidCoverInitializedName, shorthandAssignLoc);
        }
        if (doubleProtoLoc != null) {
          this.raise(Errors.DuplicateProto, doubleProtoLoc);
        }
        if (privateKeyLoc != null) {
          this.raise(Errors.UnexpectedPrivateField, privateKeyLoc);
        }
        if (optionalParametersLoc != null) {
          this.unexpected(optionalParametersLoc);
        }
        if (voidPatternLoc != null) {
          this.raise(Errors.InvalidCoverDiscardElement, voidPatternLoc);
        }
      }
      isLiteralPropertyName() {
        return tokenIsLiteralPropertyName(this.state.type);
      }
      isPrivateName(node) {
        return node.type === "PrivateName";
      }
      getPrivateNameSV(node) {
        return node.id.name;
      }
      hasPropertyAsPrivateName(node) {
        return (node.type === "MemberExpression" || node.type === "OptionalMemberExpression") && this.isPrivateName(node.property);
      }
      isObjectProperty(node) {
        return node.type === "ObjectProperty";
      }
      isObjectMethod(node) {
        return node.type === "ObjectMethod";
      }
      initializeScopes(inModule = this.options.sourceType === "module") {
        const oldLabels = this.state.labels;
        this.state.labels = [];
        const oldExportedIdentifiers = this.exportedIdentifiers;
        this.exportedIdentifiers = /* @__PURE__ */ new Set();
        const oldInModule = this.inModule;
        this.inModule = inModule;
        const oldScope = this.scope;
        const ScopeHandler2 = this.getScopeHandler();
        this.scope = new ScopeHandler2(this, inModule);
        const oldProdParam = this.prodParam;
        this.prodParam = new ProductionParameterHandler();
        const oldClassScope = this.classScope;
        this.classScope = new ClassScopeHandler(this);
        const oldExpressionScope = this.expressionScope;
        this.expressionScope = new ExpressionScopeHandler(this);
        return () => {
          this.state.labels = oldLabels;
          this.exportedIdentifiers = oldExportedIdentifiers;
          this.inModule = oldInModule;
          this.scope = oldScope;
          this.prodParam = oldProdParam;
          this.classScope = oldClassScope;
          this.expressionScope = oldExpressionScope;
        };
      }
      enterInitialScopes() {
        let paramFlags = 0;
        if (this.inModule || this.optionFlags & 1) {
          paramFlags |= 2;
        }
        if (this.optionFlags & 32) {
          paramFlags |= 1;
        }
        const isCommonJS = !this.inModule && this.options.sourceType === "commonjs";
        if (isCommonJS || this.optionFlags & 2) {
          paramFlags |= 4;
        }
        this.prodParam.enter(paramFlags);
        let scopeFlags = isCommonJS ? 514 : 1;
        if (this.optionFlags & 4) {
          scopeFlags |= 512;
        }
        if (this.optionFlags & 16) {
          scopeFlags |= 16 | 32;
        }
        this.scope.enter(scopeFlags);
      }
      checkDestructuringPrivate(refExpressionErrors) {
        const {
          privateKeyLoc
        } = refExpressionErrors;
        if (privateKeyLoc !== null) {
          this.expectPlugin("destructuringPrivate", privateKeyLoc);
        }
      }
    };
    ExpressionErrors = class {
      shorthandAssignLoc = null;
      doubleProtoLoc = null;
      privateKeyLoc = null;
      optionalParametersLoc = null;
      voidPatternLoc = null;
    };
    Node = class {
      constructor(optionFlags, filename, pos, loc) {
        this.start = pos;
        this.end = 0;
        if (loc !== void 0) this.loc = new SourceLocation(loc);
        if (optionFlags & 128) this.range = [pos, 0];
        if (loc !== void 0 && filename) {
          this.loc.filename = filename;
        }
      }
      type = "";
    };
    NodePrototype = Node.prototype;
    NodeUtils = class extends UtilParser {
      createPosition(loc) {
        return loc;
      }
      startNode() {
        return this.startNodeAt(this.state.startLoc);
      }
      startNodeAt(loc) {
        this.setLoc(loc);
        const {
          optionFlags,
          filename
        } = this;
        if (!(optionFlags & 256)) {
          return new Node(optionFlags, filename, loc.index);
        }
        return new Node(optionFlags, filename, loc.index, this.createPosition(loc));
      }
      startNodeAtNode(type) {
        const {
          optionFlags,
          filename
        } = this;
        if (!(optionFlags & 256)) {
          return new Node(optionFlags, filename, type.start);
        }
        return new Node(optionFlags, filename, type.start, type.loc.start);
      }
      finishNode(node, type) {
        return this.finishNodeAt(node, type, this.state.lastTokEndLoc);
      }
      finishNodeAt(node, type, endLoc) {
        node.type = type;
        node.end = endLoc.index;
        const {
          optionFlags
        } = this;
        if (optionFlags & 256) {
          node.loc.end = this.createPosition(endLoc);
        }
        if (optionFlags & 128) node.range[1] = endLoc.index;
        if (optionFlags & 8192) this.processComment(node);
        return node;
      }
      finishNodeAtNode(node, type, endNode) {
        node.type = type;
        node.end = endNode.end;
        const {
          optionFlags
        } = this;
        if (optionFlags & 256) {
          node.loc.end = endNode.loc.end;
        }
        if (optionFlags & 128) node.range[1] = node.end;
        if (optionFlags & 8192) this.processComment(node);
        return node;
      }
      resetStartLocation(node, startLoc) {
        node.start = startLoc.index;
        const {
          optionFlags
        } = this;
        if (optionFlags & 256) {
          node.loc.start = this.createPosition(startLoc);
        }
        if (optionFlags & 128) node.range[0] = startLoc.index;
      }
      resetEndLocation(node, endLoc = this.state.lastTokEndLoc) {
        node.end = endLoc.index;
        const {
          optionFlags
        } = this;
        if (optionFlags & 256) {
          node.loc.end = this.createPosition(endLoc);
        }
        if (optionFlags & 128) node.range[1] = endLoc.index;
      }
      resetStartLocationFromNode(node, locationNode) {
        node.start = locationNode.start;
        const {
          optionFlags
        } = this;
        if (optionFlags & 256) {
          node.loc.start = locationNode.loc.start;
        }
        if (optionFlags & 128) node.range[0] = locationNode.start;
      }
      resetEndLocationFromNode(node, locationNode) {
        node.end = locationNode.end;
        const {
          optionFlags
        } = this;
        if (optionFlags & 256) {
          node.loc.end = locationNode.loc.end;
        }
        if (optionFlags & 128) node.range[1] = locationNode.end;
      }
      castNodeTo(node, type) {
        node.type = type;
        return node;
      }
      cloneIdentifier(node) {
        const {
          type,
          start,
          end,
          loc,
          range,
          name
        } = node;
        const cloned = Object.create(NodePrototype);
        cloned.type = type;
        cloned.start = start;
        cloned.end = end;
        cloned.loc = loc;
        cloned.range = range;
        cloned.name = name;
        if (node.extra) cloned.extra = node.extra;
        return cloned;
      }
      cloneStringLiteral(node) {
        const {
          type,
          start,
          end,
          loc,
          range,
          extra
        } = node;
        const cloned = Object.create(NodePrototype);
        cloned.type = type;
        cloned.start = start;
        cloned.end = end;
        cloned.loc = loc;
        cloned.range = range;
        cloned.extra = extra;
        cloned.value = node.value;
        return cloned;
      }
    };
    unwrapParenthesizedExpression = (node) => {
      return node.type === "ParenthesizedExpression" ? unwrapParenthesizedExpression(node.expression) : node;
    };
    LValParser = class extends NodeUtils {
      raiseOnce(toParseError, node) {
        const {
          errors
        } = this.state;
        const length = errors.length;
        const error = this.raise(toParseError, node);
        if (errors.length === length) return;
        for (let i = length - 1; i >= 0; i--) {
          if (errors[i].pos === error.pos && errors[i].reasonCode === error.reasonCode) {
            errors.pop();
            return;
          }
        }
      }
      toAssignable(node, isLHS = false) {
        let parenthesized = void 0;
        if (node.type === "ParenthesizedExpression" || node.extra?.parenthesized) {
          parenthesized = unwrapParenthesizedExpression(node);
          if (isLHS) {
            if (parenthesized.type === "Identifier") {
              this.expressionScope.recordArrowParameterBindingError(Errors.InvalidParenthesizedAssignment, node);
            } else if (parenthesized.type !== "CallExpression" && parenthesized.type !== "MemberExpression" && !this.isOptionalMemberExpression(parenthesized)) {
              this.raiseOnce(Errors.InvalidParenthesizedAssignment, node);
            }
          } else {
            this.raiseOnce(Errors.InvalidParenthesizedAssignment, node);
          }
        }
        switch (node.type) {
          case "Identifier":
          case "ObjectPattern":
          case "ArrayPattern":
          case "AssignmentPattern":
          case "RestElement":
          case "VoidPattern":
            break;
          case "ObjectExpression":
            this.castNodeTo(node, "ObjectPattern");
            for (let i = 0, length = node.properties.length, last = length - 1; i < length; i++) {
              const prop = node.properties[i];
              const isLast = i === last;
              this.toAssignableObjectExpressionProp(prop, isLast, isLHS);
              if (isLast && prop.type === "RestElement" && node.extra?.trailingCommaLoc) {
                this.raise(Errors.RestTrailingComma, node.extra.trailingCommaLoc);
              }
            }
            break;
          case "ObjectProperty": {
            const {
              key,
              value: value2
            } = node;
            if (this.isPrivateName(key)) {
              this.classScope.usePrivateName(this.getPrivateNameSV(key), key.start);
            }
            this.toAssignable(value2, isLHS);
            break;
          }
          case "SpreadElement": {
            throw new Error("Internal @babel/parser error (this is a bug, please report it). SpreadElement should be converted by .toAssignable's caller.");
          }
          case "ArrayExpression":
            this.castNodeTo(node, "ArrayPattern");
            this.toAssignableList(node.elements, node.extra?.trailingCommaLoc, isLHS);
            break;
          case "AssignmentExpression":
            if (node.operator !== "=") {
              this.raise(Errors.MissingEqInAssignment, this.optionFlags & 256 ? node.left.loc.end : node.left);
            }
            this.castNodeTo(node, "AssignmentPattern");
            delete node.operator;
            if (node.left.type === "VoidPattern") {
              this.raise(Errors.VoidPatternInitializer, node.left);
            }
            this.toAssignable(node.left, isLHS);
            break;
          case "ParenthesizedExpression":
            this.toAssignable(parenthesized, isLHS);
            break;
        }
      }
      toAssignableObjectExpressionProp(prop, isLast, isLHS) {
        if (prop.type === "ObjectMethod") {
          this.raise(prop.kind === "get" || prop.kind === "set" ? Errors.PatternHasAccessor : Errors.PatternHasMethod, prop.key);
        } else if (prop.type === "SpreadElement") {
          this.castNodeTo(prop, "RestElement");
          const arg = prop.argument;
          this.checkToRestConversion(arg, false);
          this.toAssignable(arg, isLHS);
          if (!isLast) {
            this.raise(Errors.RestTrailingComma, prop);
          }
        } else {
          this.toAssignable(prop, isLHS);
        }
      }
      toAssignableList(exprList, trailingCommaLoc, isLHS) {
        const end = exprList.length - 1;
        for (let i = 0; i <= end; i++) {
          const elt = exprList[i];
          if (!elt) continue;
          this.toAssignableListItem(exprList, i, isLHS);
          if (elt.type === "RestElement") {
            if (i < end) {
              this.raise(Errors.RestTrailingComma, elt);
            } else if (trailingCommaLoc) {
              this.raise(Errors.RestTrailingComma, trailingCommaLoc);
            }
          }
        }
      }
      toAssignableListItem(exprList, index, isLHS) {
        const node = exprList[index];
        if (node.type === "SpreadElement") {
          this.castNodeTo(node, "RestElement");
          const arg = node.argument;
          this.checkToRestConversion(arg, true);
          this.toAssignable(arg, isLHS);
        } else {
          this.toAssignable(node, isLHS);
        }
      }
      isAssignable(node, isBinding) {
        switch (node.type) {
          case "Identifier":
          case "ObjectPattern":
          case "ArrayPattern":
          case "AssignmentPattern":
          case "RestElement":
          case "VoidPattern":
            return true;
          case "ObjectExpression": {
            const last = node.properties.length - 1;
            return node.properties.every((prop, i) => {
              return prop.type !== "ObjectMethod" && (i === last || prop.type !== "SpreadElement") && this.isAssignable(prop);
            });
          }
          case "ObjectProperty":
            return this.isAssignable(node.value);
          case "SpreadElement":
            return this.isAssignable(node.argument);
          case "ArrayExpression":
            return node.elements.every((element) => element === null || this.isAssignable(element));
          case "AssignmentExpression":
            return node.operator === "=";
          case "ParenthesizedExpression":
            return this.isAssignable(node.expression);
          case "MemberExpression":
          case "OptionalMemberExpression":
            return !isBinding;
          default:
            return false;
        }
      }
      toReferencedList(exprList, isParenthesizedExpr) {
        return exprList;
      }
      parseSpread(refExpressionErrors) {
        const node = this.startNode();
        this.next();
        node.argument = this.parseMaybeAssignAllowIn(refExpressionErrors);
        return this.finishNode(node, "SpreadElement");
      }
      parseRestBinding() {
        const node = this.startNode();
        this.next();
        const argument = this.parseBindingAtom();
        if (argument.type === "VoidPattern") {
          this.raise(Errors.UnexpectedVoidPattern, argument);
        }
        node.argument = argument;
        return this.finishNode(node, "RestElement");
      }
      parseBindingAtom() {
        switch (this.state.type) {
          case 0: {
            const node = this.startNode();
            this.next();
            node.elements = this.parseBindingList(1, 93, 1);
            return this.finishNode(node, "ArrayPattern");
          }
          case 2:
            return this.parseObjectLike(4, true);
          case 84:
            return this.parseVoidPattern(null);
        }
        return this.parseIdentifier();
      }
      parseBindingList(close, closeCharCode, flags) {
        const allowEmpty = flags & 1;
        const elts = [];
        let first = true;
        while (!this.eat(close)) {
          if (first) {
            first = false;
          } else {
            this.expect(8);
          }
          if (allowEmpty && this.match(8)) {
            elts.push(null);
          } else if (this.eat(close)) {
            break;
          } else if (this.match(17)) {
            let rest = this.parseRestBinding();
            if (flags & 2) {
              rest = this.parseFunctionParamType(rest);
            }
            elts.push(rest);
            if (!this.checkCommaAfterRest(closeCharCode)) {
              this.expect(close);
              break;
            }
          } else {
            const decorators = [];
            if (flags & 2) {
              if (this.match(22) && this.hasPlugin("decorators")) {
                this.raise(Errors.UnsupportedParameterDecorator, this.state.startLoc);
              }
              while (this.match(22)) {
                decorators.push(this.parseDecorator());
              }
            }
            elts.push(this.parseBindingElement(flags, decorators));
          }
        }
        return elts;
      }
      parseBindingRestProperty(prop) {
        this.next();
        if (this.hasPlugin("discardBinding") && this.match(84)) {
          prop.argument = this.parseVoidPattern(null);
          this.raise(Errors.UnexpectedVoidPattern, prop.argument);
        } else {
          prop.argument = this.parseIdentifier();
        }
        this.checkCommaAfterRest(125);
        return this.finishNode(prop, "RestElement");
      }
      parseBindingProperty() {
        const {
          type,
          startLoc
        } = this.state;
        if (type === 17) {
          return this.parseBindingRestProperty(this.startNode());
        }
        const prop = this.startNode();
        if (type === 137) {
          this.expectPlugin("destructuringPrivate", startLoc);
          this.classScope.usePrivateName(this.state.value, startLoc);
          prop.key = this.parsePrivateName();
        } else {
          this.parsePropertyName(prop);
        }
        prop.method = false;
        return this.parseObjPropValue(prop, startLoc, false, false, true, false);
      }
      parseBindingElement(flags, decorators) {
        const {
          startLoc
        } = this.state;
        const left = this.parseMaybeDefault();
        if (flags & 2) {
          this.parseFunctionParamType(left);
        }
        if (decorators.length) {
          left.decorators = decorators;
          this.resetStartLocationFromNode(left, decorators[0]);
        }
        const elt = this.parseMaybeDefault(startLoc, left);
        return elt;
      }
      parseFunctionParamType(param) {
        return param;
      }
      parseMaybeDefault(startLoc, left) {
        startLoc ??= this.state.startLoc;
        left = left ?? this.parseBindingAtom();
        if (!this.eat(25)) return left;
        const node = this.startNodeAt(startLoc);
        if (left.type === "VoidPattern") {
          this.raise(Errors.VoidPatternInitializer, left);
        }
        node.left = left;
        node.right = this.parseMaybeAssignAllowIn();
        return this.finishNode(node, "AssignmentPattern");
      }
      isValidLVal(type, disallowCallExpression, isUnparenthesizedInAssign, binding) {
        switch (type) {
          case "AssignmentPattern":
            return "left";
          case "RestElement":
            return "argument";
          case "ObjectProperty":
            return "value";
          case "ParenthesizedExpression":
            return "expression";
          case "ArrayPattern":
            return "elements";
          case "ObjectPattern":
            return "properties";
          case "VoidPattern":
            return true;
          case "CallExpression":
            if (!disallowCallExpression && !this.state.strict && this.optionFlags & 16384) {
              return true;
            }
        }
        return false;
      }
      isOptionalMemberExpression(expression) {
        return expression.type === "OptionalMemberExpression";
      }
      checkLVal(expression, ancestor, binding = 64, checkClashes = false, strictModeChanged = false, hasParenthesizedAncestor = false, disallowCallExpression = false) {
        const type = expression.type;
        if (this.isObjectMethod(expression)) return;
        const isOptionalMemberExpression = this.isOptionalMemberExpression(expression);
        if (isOptionalMemberExpression || type === "MemberExpression") {
          if (isOptionalMemberExpression) {
            this.expectPlugin("optionalChainingAssign", expression.start);
            if (ancestor.type !== "AssignmentExpression") {
              this.raise(Errors.InvalidLhsOptionalChaining, expression, {
                ancestor
              });
            }
          }
          if (binding !== 64) {
            this.raise(Errors.InvalidPropertyBindingPattern, expression);
          }
          return;
        }
        if (type === "Identifier") {
          this.checkIdentifier(expression, binding, strictModeChanged);
          const {
            name
          } = expression;
          if (checkClashes) {
            if (checkClashes.has(name)) {
              this.raise(Errors.ParamDupe, expression);
            } else {
              checkClashes.add(name);
            }
          }
          return;
        } else if (type === "VoidPattern" && ancestor.type === "CatchClause") {
          this.raise(Errors.VoidPatternCatchClauseParam, expression);
        }
        const unwrappedExpression = unwrapParenthesizedExpression(expression);
        disallowCallExpression ||= binding !== 64 || unwrappedExpression.type === "CallExpression" && (unwrappedExpression.callee.type === "Import" || unwrappedExpression.callee.type === "Super");
        const validity = this.isValidLVal(type, disallowCallExpression, !(hasParenthesizedAncestor || expression.extra?.parenthesized) && ancestor.type === "AssignmentExpression", binding);
        if (validity === true) return;
        if (validity === false) {
          const ParseErrorClass = binding === 64 ? Errors.InvalidLhs : Errors.InvalidLhsBinding;
          this.raise(ParseErrorClass, expression, {
            ancestor
          });
          return;
        }
        let key, isParenthesizedExpression;
        if (typeof validity === "string") {
          key = validity;
          isParenthesizedExpression = type === "ParenthesizedExpression";
        } else {
          [key, isParenthesizedExpression] = validity;
        }
        const nextAncestor = type === "ArrayPattern" || type === "ObjectPattern" ? {
          type
        } : ancestor;
        const val = expression[key];
        if (Array.isArray(val)) {
          for (const child of val) {
            if (child) {
              this.checkLVal(child, nextAncestor, binding, checkClashes, strictModeChanged, isParenthesizedExpression, true);
            }
          }
        } else if (val) {
          this.checkLVal(val, nextAncestor, binding, checkClashes, strictModeChanged, isParenthesizedExpression, disallowCallExpression);
        }
      }
      checkIdentifier(at, bindingType, strictModeChanged = false) {
        this.checkStrictBindReservedWord(at, bindingType, strictModeChanged);
        if (bindingType & 8192 && at.name === "let") {
          this.raise(Errors.LetInLexicalBinding, at);
        }
        if (!(bindingType & 64)) {
          this.declareNameFromIdentifier(at, bindingType);
        }
      }
      checkStrictBindReservedWord(at, bindingType, strictModeChanged = false) {
        if (this.state.strict && (strictModeChanged ? isStrictBindReservedWord(at.name, this.inModule) : isStrictBindOnlyReservedWord(at.name))) {
          if (bindingType === 64) {
            this.raise(Errors.StrictEvalArguments, at, {
              referenceName: at.name
            });
          } else {
            this.raise(Errors.StrictEvalArgumentsBinding, at, {
              bindingName: at.name
            });
          }
        }
      }
      declareNameFromIdentifier(identifier, binding) {
        this.scope.declareName(identifier.name, binding, identifier.start);
      }
      checkToRestConversion(node, allowPattern) {
        switch (node.type) {
          case "ParenthesizedExpression":
            this.checkToRestConversion(node.expression, allowPattern);
            break;
          case "Identifier":
          case "MemberExpression":
            break;
          case "ArrayExpression":
          case "ObjectExpression":
            if (allowPattern) break;
          default:
            this.raise(Errors.InvalidRestAssignmentPattern, node);
        }
      }
      checkCommaAfterRest(close) {
        if (!this.match(8)) {
          return false;
        }
        this.raise(this.lookaheadCharCode() === close ? Errors.RestTrailingComma : Errors.ElementAfterRest, this.state.startLoc);
        return true;
      }
    };
    ExpressionParser = class extends LValParser {
      checkProto(prop, sawProto, refExpressionErrors) {
        if (prop.type === "SpreadElement" || this.isObjectMethod(prop) || prop.computed || prop.shorthand) {
          return sawProto;
        }
        const key = prop.key;
        const name = key.type === "Identifier" ? key.name : key.value;
        if (name === "__proto__") {
          if (sawProto) {
            if (refExpressionErrors) {
              if (refExpressionErrors.doubleProtoLoc === null) {
                refExpressionErrors.doubleProtoLoc = this.getLoc(key.start);
              }
            } else {
              this.raise(Errors.DuplicateProto, key);
            }
          }
          return true;
        }
        return sawProto;
      }
      shouldExitDescending(expr) {
        return expr.type === "ArrowFunctionExpression" && !expr.extra?.parenthesized;
      }
      getExpression() {
        this.enterInitialScopes();
        this.nextToken();
        if (this.match(138)) {
          throw this.raise(Errors.ParseExpressionEmptyInput, this.state.startLoc);
        }
        const expr = this.parseExpression();
        if (!this.match(138)) {
          throw this.raise(Errors.ParseExpressionExpectsEOF, this.state.startLoc, {
            unexpected: this.input.codePointAt(this.state.start)
          });
        }
        this.finalizeRemainingComments();
        expr.comments = this.comments;
        expr.errors = this.state.errors;
        if (this.optionFlags & 512) {
          expr.tokens = createExportedTokens(this.tokens);
        }
        return expr;
      }
      parseExpression(disallowIn, refExpressionErrors) {
        if (disallowIn ? this.enterDisallowIn() : this.enterAllowIn()) {
          try {
            return this.parseExpressionBase(refExpressionErrors);
          } finally {
            this.prodParam.exit();
          }
        }
        return this.parseExpressionBase(refExpressionErrors);
      }
      parseExpressionBase(refExpressionErrors) {
        const startLoc = this.state.startLoc;
        const expr = this.parseMaybeAssign(refExpressionErrors);
        if (this.match(8)) {
          const node = this.startNodeAt(startLoc);
          node.expressions = [expr];
          while (this.eat(8)) {
            node.expressions.push(this.parseMaybeAssign(refExpressionErrors));
          }
          this.toReferencedList(node.expressions);
          return this.finishNode(node, "SequenceExpression");
        }
        return expr;
      }
      parseMaybeAssignDisallowIn(refExpressionErrors) {
        if (this.enterDisallowIn()) {
          try {
            return this.parseMaybeAssign(refExpressionErrors);
          } finally {
            this.prodParam.exit();
          }
        }
        return this.parseMaybeAssign(refExpressionErrors);
      }
      parseMaybeAssignAllowIn(refExpressionErrors, isParenItem) {
        if (this.enterAllowIn()) {
          try {
            return this.parseMaybeAssign(refExpressionErrors, isParenItem);
          } finally {
            this.prodParam.exit();
          }
        }
        return this.parseMaybeAssign(refExpressionErrors, isParenItem);
      }
      setOptionalParametersError(refExpressionErrors) {
        refExpressionErrors.optionalParametersLoc = this.state.startLoc;
      }
      parseMaybeAssign(refExpressionErrors, isParenItem) {
        const startLoc = this.state.startLoc;
        const isYield = this.isContextual(107);
        if (isYield) {
          if (this.prodParam.hasYield) {
            this.next();
            let left2 = this.parseYield(startLoc);
            if (isParenItem) {
              left2 = this.parseParenItem(left2, startLoc);
            }
            return left2;
          }
        }
        let ownExpressionErrors;
        let inInitializerScope = false;
        if (refExpressionErrors) {
          ownExpressionErrors = false;
        } else {
          refExpressionErrors = new ExpressionErrors();
          ownExpressionErrors = true;
          if (this.expressionScope.canBeInParameters()) {
            this.expressionScope.enter(initializerScope);
            inInitializerScope = true;
          }
        }
        this.state.canStartArrow = true;
        let left = this.parseMaybeConditional(refExpressionErrors);
        if (isParenItem) {
          left = this.parseParenItem(left, startLoc);
        }
        if (tokenIsAssignment(this.state.type) && !(this.match(27) && this.state.lastTokEndLoc.index === this.state.regExpAllowedAt)) {
          const node = this.startNodeAt(startLoc);
          const operator = this.state.value;
          node.operator = operator;
          if (this.match(25)) {
            this.toAssignable(left, true);
            node.left = left;
            const startIndex = startLoc.index;
            if (refExpressionErrors.doubleProtoLoc != null && refExpressionErrors.doubleProtoLoc.index >= startIndex) {
              refExpressionErrors.doubleProtoLoc = null;
            }
            if (refExpressionErrors.shorthandAssignLoc != null && refExpressionErrors.shorthandAssignLoc.index >= startIndex) {
              refExpressionErrors.shorthandAssignLoc = null;
            }
            if (refExpressionErrors.privateKeyLoc != null && refExpressionErrors.privateKeyLoc.index >= startIndex) {
              this.checkDestructuringPrivate(refExpressionErrors);
              refExpressionErrors.privateKeyLoc = null;
            }
            if (refExpressionErrors.voidPatternLoc != null && refExpressionErrors.voidPatternLoc.index >= startIndex) {
              refExpressionErrors.voidPatternLoc = null;
            }
          } else {
            node.left = left;
          }
          this.next();
          node.right = this.parseMaybeAssign();
          if (inInitializerScope) this.expressionScope.exit();
          this.checkLVal(left, this.finishNode(node, "AssignmentExpression"), void 0, void 0, void 0, void 0, operator === "||=" || operator === "&&=" || operator === "??=");
          return node;
        } else if (ownExpressionErrors) {
          this.checkExpressionErrors(refExpressionErrors, true);
          if (inInitializerScope) this.expressionScope.exit();
        }
        if (isYield) {
          const {
            type
          } = this.state;
          const startsExpr2 = this.hasPlugin("v8intrinsic") ? tokenCanStartExpression(type) : tokenCanStartExpression(type) && !this.match(50);
          if (startsExpr2 && !this.isAmbiguousPrefixOrIdentifier()) {
            this.raiseOverwrite(Errors.YieldNotInGeneratorFunction, startLoc);
            return this.parseYield(startLoc);
          }
        }
        return left;
      }
      parseMaybeConditional(refExpressionErrors) {
        const startLoc = this.state.startLoc;
        const expr = this.parseExprOps(refExpressionErrors);
        if (this.shouldExitDescending(expr)) {
          return expr;
        }
        return this.parseConditional(expr, startLoc, refExpressionErrors);
      }
      parseConditional(expr, startLoc, refExpressionErrors) {
        if (this.eat(13)) {
          const node = this.startNodeAt(startLoc);
          node.test = expr;
          node.consequent = this.parseMaybeAssignAllowIn();
          this.expect(10);
          node.alternate = this.parseMaybeAssign();
          return this.finishNode(node, "ConditionalExpression");
        }
        return expr;
      }
      parseMaybeUnaryOrPrivate(refExpressionErrors) {
        return this.match(137) ? this.parsePrivateName() : this.parseMaybeUnary(refExpressionErrors);
      }
      parseExprOps(refExpressionErrors) {
        const startLoc = this.state.startLoc;
        const expr = this.parseMaybeUnaryOrPrivate(refExpressionErrors);
        if (this.shouldExitDescending(expr)) {
          return expr;
        }
        return this.parseExprOp(expr, startLoc, -1);
      }
      isEscapedKeywordOperatorAfterLineBreak() {
        return tokenIsKeyword(this.state.type) && this.state.containsEsc && this.hasPrecedingLineBreak();
      }
      isBinaryOperator(op) {
        return tokenIsOperator(op) && (this.prodParam.hasIn || op !== 54) && !this.isEscapedKeywordOperatorAfterLineBreak();
      }
      parseExprOp(left, leftStartLoc, minPrec) {
        const op = this.state.type;
        const isOperator = this.isBinaryOperator(op);
        if (this.isPrivateName(left)) {
          const value2 = this.getPrivateNameSV(left);
          if (minPrec >= tokenOperatorPrecedence(54) || op !== 54 || !isOperator) {
            this.raise(Errors.PrivateInExpectedIn, leftStartLoc, {
              identifierName: value2
            });
          }
          this.classScope.usePrivateName(value2, leftStartLoc);
        }
        if (isOperator) {
          let prec = tokenOperatorPrecedence(op);
          if (prec > minPrec) {
            if (op === 35) {
              this.expectPlugin("pipelineOperator");
              if (this.prodParam.inFSharpPipelineDirectBody) {
                return left;
              }
            }
            const node = this.startNodeAt(leftStartLoc);
            node.left = left;
            node.operator = this.state.value;
            const logical = op === 37 || op === 38;
            const coalesce = op === 36;
            if (coalesce) {
              prec = tokenOperatorPrecedence(38);
            }
            this.next();
            node.right = this.parseExprOpRightExpr(op, prec);
            const finishedNode = this.finishNode(node, logical || coalesce ? "LogicalExpression" : "BinaryExpression");
            const nextOp = this.state.type;
            if (coalesce && (nextOp === 37 || nextOp === 38) || logical && nextOp === 36) {
              throw this.raise(Errors.MixingCoalesceWithLogical, this.state.startLoc);
            }
            return this.parseExprOp(finishedNode, leftStartLoc, minPrec);
          }
        }
        return left;
      }
      parseExprOpRightExpr(op, prec) {
        switch (op) {
          case 35:
            switch (this.getPluginOption("pipelineOperator", "proposal")) {
              case "hack":
                return this.withTopicBindingContext(() => {
                  return this.parseHackPipeBody();
                });
              case "fsharp":
                return this.parseFSharpPipelineBody(prec);
            }
          default:
            return this.parseExprOpBaseRightExpr(op, prec);
        }
      }
      parseExprOpBaseRightExpr(op, prec) {
        const startLoc = this.state.startLoc;
        this.state.canStartArrow = false;
        return this.parseExprOp(this.parseMaybeUnaryOrPrivate(), startLoc, tokenIsRightAssociative(op) ? prec - 1 : prec);
      }
      parseHackPipeBody() {
        const {
          startLoc
        } = this.state;
        const body = this.parseMaybeAssign();
        const requiredParentheses = UnparenthesizedPipeBodyDescriptions.has(body.type);
        if (requiredParentheses && !body.extra?.parenthesized) {
          this.raise(Errors.PipeUnparenthesizedBody, startLoc, {
            type: body.type
          });
        }
        if (!this.topicReferenceWasUsedInCurrentContext()) {
          this.raise(Errors.PipeTopicUnused, startLoc);
        }
        return body;
      }
      checkExponentialAfterUnary(node) {
        if (this.match(53)) {
          this.raise(Errors.UnexpectedTokenUnaryExponentiation, node.argument);
        }
      }
      parseMaybeUnary(refExpressionErrors, sawUnary) {
        const startLoc = this.state.startLoc;
        const isAwait = this.isContextual(93);
        if (isAwait && this.recordAwaitIfAllowed()) {
          this.next();
          const expr2 = this.parseAwait(startLoc);
          if (!sawUnary) this.checkExponentialAfterUnary(expr2);
          return expr2;
        }
        if (tokenIsPrefix(this.state.type)) {
          const update = this.match(30);
          const node = this.startNode();
          node.operator = this.state.value;
          node.prefix = true;
          this.state.canStartArrow = false;
          if (this.match(68)) {
            this.expectPlugin("throwExpressions");
          }
          const isDelete = this.match(85);
          this.next();
          node.argument = this.parseMaybeUnary(null, true);
          this.checkExpressionErrors(refExpressionErrors, true);
          if (this.state.strict && isDelete) {
            const arg = unwrapParenthesizedExpression(node.argument);
            if (arg.type === "Identifier") {
              this.raise(Errors.StrictDelete, node);
            } else if (this.hasPropertyAsPrivateName(arg)) {
              this.raise(Errors.DeletePrivateField, node);
            }
          }
          if (!update) {
            if (!sawUnary) {
              this.checkExponentialAfterUnary(node);
            }
            return this.finishNode(node, "UnaryExpression");
          }
          const result = this.finishNode(node, "UpdateExpression");
          this.checkLVal(result.argument, result);
          return result;
        }
        const expr = this.parseUpdate(refExpressionErrors);
        if (isAwait) {
          const {
            type
          } = this.state;
          const startsExpr2 = this.hasPlugin("v8intrinsic") ? tokenCanStartExpression(type) : tokenCanStartExpression(type) && !this.match(50);
          if (startsExpr2 && !this.isAmbiguousPrefixOrIdentifier()) {
            this.raiseOverwrite(Errors.AwaitNotInAsyncContext, startLoc);
            return this.parseAwait(startLoc);
          }
        }
        return expr;
      }
      parseUpdate(refExpressionErrors) {
        const startLoc = this.state.startLoc;
        let expr = this.parseExprSubscripts(refExpressionErrors);
        if (this.checkExpressionErrors(refExpressionErrors, false)) return expr;
        while (tokenIsPostfix(this.state.type) && !this.canInsertSemicolon()) {
          const node = this.startNodeAt(startLoc);
          node.operator = this.state.value;
          node.prefix = false;
          node.argument = expr;
          this.next();
          this.checkLVal(expr, expr = this.finishNode(node, "UpdateExpression"));
        }
        return expr;
      }
      parseExprSubscripts(refExpressionErrors) {
        const startLoc = this.state.startLoc;
        if (refExpressionErrors != null && (this.match(2) || this.match(0))) {
          const atomExpressionErrors = new ExpressionErrors();
          const expr2 = this.parseExprAtom(atomExpressionErrors);
          const result = this.parseSubscripts(expr2, startLoc);
          if (result !== expr2) {
            this.checkExpressionErrors(atomExpressionErrors, true);
          } else {
            refExpressionErrors.shorthandAssignLoc ??= atomExpressionErrors.shorthandAssignLoc;
            refExpressionErrors.doubleProtoLoc ??= atomExpressionErrors.doubleProtoLoc;
            refExpressionErrors.privateKeyLoc ??= atomExpressionErrors.privateKeyLoc;
            refExpressionErrors.optionalParametersLoc ??= atomExpressionErrors.optionalParametersLoc;
            refExpressionErrors.voidPatternLoc ??= atomExpressionErrors.voidPatternLoc;
          }
          return result;
        }
        const expr = this.parseExprAtom(refExpressionErrors);
        if (this.shouldExitDescending(expr)) {
          return expr;
        }
        return this.parseSubscripts(expr, startLoc);
      }
      parseSubscripts(base2, startLoc, noCalls) {
        const state = {
          optionalChainMember: false,
          maybeAsyncArrow: this.atPossibleAsyncArrow(base2),
          stop: false
        };
        do {
          base2 = this.parseSubscript(base2, startLoc, noCalls, state);
          state.maybeAsyncArrow = false;
        } while (!state.stop);
        return base2;
      }
      parseSubscript(base2, startLoc, noCalls, state) {
        const {
          type
        } = this.state;
        if (!noCalls && type === 11) {
          return this.parseBind(base2, startLoc, state);
        } else if (tokenIsTemplate(type)) {
          return this.parseTaggedTemplateExpression(base2, startLoc, state);
        }
        let optional = false;
        if (type === 14) {
          if (noCalls) {
            this.raise(Errors.OptionalChainingNoNew, this.state.startLoc);
            if (this.lookaheadCharCode() === 40) {
              return this.stopParseSubscript(base2, state);
            }
          }
          state.optionalChainMember = optional = true;
          this.next();
        }
        if (!noCalls && this.match(6)) {
          return this.parseCoverCallAndAsyncArrowHead(base2, startLoc, state, optional);
        } else {
          const computed = this.eat(0);
          if (computed || optional || this.eat(12)) {
            return this.parseMember(base2, startLoc, state, computed, optional);
          } else {
            return this.stopParseSubscript(base2, state);
          }
        }
      }
      stopParseSubscript(base2, state) {
        state.stop = true;
        return base2;
      }
      parseMember(base2, startLoc, state, computed, optional) {
        const node = this.startNodeAt(startLoc);
        node.object = base2;
        node.computed = computed;
        if (computed) {
          node.property = this.parseExpression();
          this.expect(1);
        } else if (this.match(137)) {
          if (base2.type === "Super") {
            this.raise(Errors.SuperPrivateField, startLoc);
          }
          this.classScope.usePrivateName(this.state.value, this.state.startLoc);
          node.property = this.parsePrivateName();
        } else {
          node.property = this.parseIdentifier(true);
        }
        if (state.optionalChainMember) {
          node.optional = optional;
          return this.finishNode(node, "OptionalMemberExpression");
        } else {
          return this.finishNode(node, "MemberExpression");
        }
      }
      parseBind(base2, startLoc, state) {
        const node = this.startNodeAt(startLoc);
        node.object = base2;
        this.next();
        const callee = this.parseNoCallExpr((base3) => {
          throw this.raise(Errors.UnsupportedBindRHS, base3);
        });
        if (callee.type === "Super" || callee.type === "Import") {
          throw this.raise(Errors.UnsupportedBindRHS, callee);
        }
        node.callee = callee;
        state.stop = true;
        return this.parseSubscripts(this.finishNode(node, "BindExpression"), startLoc, false);
      }
      parseCoverCallAndAsyncArrowHead(base2, startLoc, state, optional) {
        let refExpressionErrors = null;
        this.next();
        const node = this.startNodeAt(startLoc);
        node.callee = base2;
        const {
          maybeAsyncArrow,
          optionalChainMember
        } = state;
        if (maybeAsyncArrow) {
          this.expressionScope.enter(newAsyncArrowScope());
          refExpressionErrors = new ExpressionErrors();
        }
        if (optionalChainMember) {
          node.optional = optional;
        }
        if (optional) {
          node.arguments = this.parseCallExpressionArguments();
        } else {
          node.arguments = this.parseCallExpressionArguments(base2.type !== "Super", node, refExpressionErrors);
        }
        const finishedNode = this.finishCallExpression(node, optionalChainMember);
        if (maybeAsyncArrow && !optional) {
          const errorsLength = this.state.errors.length;
          const asyncArrowHead = this.parseAsyncArrowHead(startLoc);
          if (asyncArrowHead) {
            const returnTypeErrors = this.state.errors.length > errorsLength ? this.state.errors.splice(errorsLength) : void 0;
            state.stop = true;
            this.checkDestructuringPrivate(refExpressionErrors);
            this.expressionScope.validateAsPattern();
            this.expressionScope.exit();
            if (returnTypeErrors) this.state.errors.push(...returnTypeErrors);
            return this.parseAsyncArrowFromCallExpression(asyncArrowHead, finishedNode);
          }
        }
        if (maybeAsyncArrow) {
          this.checkExpressionErrors(refExpressionErrors, true);
          this.expressionScope.exit();
        }
        this.toReferencedList(node.arguments);
        return finishedNode;
      }
      parseTaggedTemplateExpression(base2, startLoc, state) {
        const node = this.startNodeAt(startLoc);
        node.tag = base2;
        node.quasi = this.parseTemplate(true);
        if (state.optionalChainMember) {
          this.raise(Errors.OptionalChainingNoTemplate, startLoc);
        }
        return this.finishNode(node, "TaggedTemplateExpression");
      }
      atPossibleAsyncArrow(base2) {
        return base2.type === "Identifier" && base2.name === "async" && this.state.lastTokEndLoc.index === base2.end && !this.canInsertSemicolon() && base2.end - base2.start === 5 && this.state.canStartArrow;
      }
      finishCallExpression(node, optional) {
        if (node.callee.type === "Import") {
          if (node.arguments.length === 0 || node.arguments.length > 2) {
            this.raise(Errors.ImportCallArity, node);
          } else {
            for (const arg of node.arguments) {
              if (arg.type === "SpreadElement") {
                this.raise(Errors.ImportCallSpreadArgument, arg);
              }
            }
          }
        }
        return this.finishNode(node, optional ? "OptionalCallExpression" : "CallExpression");
      }
      parseCallExpressionArguments(allowPlaceholder, nodeForExtra, refExpressionErrors) {
        const elts = [];
        let first = true;
        while (!this.eat(7)) {
          if (first) {
            first = false;
          } else {
            this.expect(8);
            if (this.match(7)) {
              if (nodeForExtra) {
                this.addTrailingCommaExtraToNode(nodeForExtra);
              }
              this.next();
              break;
            }
          }
          elts.push(this.parseExprListItem(7, false, refExpressionErrors, allowPlaceholder));
        }
        return elts;
      }
      parseAsyncArrowHead(startLoc) {
        return this.match(15) && !this.canInsertSemicolon() ? this.startNodeAt(startLoc) : void 0;
      }
      parseAsyncArrowFromCallExpression(node, call) {
        this.resetPreviousNodeTrailingComments(call);
        this.expect(15);
        this.parseArrowExpression(node, call.arguments, true, call.extra?.trailingCommaLoc);
        if (call.innerComments) {
          setInnerComments(node, call.innerComments);
        }
        if (call.callee.trailingComments) {
          setInnerComments(node, call.callee.trailingComments);
        }
        return node;
      }
      parseNoCallExpr(onUnparenthesizedImportExpression) {
        const startLoc = this.state.startLoc;
        const isImport = this.match(79);
        this.state.canStartArrow = false;
        const base2 = this.parseExprAtom();
        if (isImport && base2.type === "ImportExpression") {
          onUnparenthesizedImportExpression(base2);
        }
        return this.parseSubscripts(base2, startLoc, true);
      }
      parseExprAtom(refExpressionErrors) {
        let node;
        let decorators = null;
        const {
          type
        } = this.state;
        switch (type) {
          case 75:
            return this.parseSuper();
          case 79:
            node = this.startNode();
            this.next();
            if (this.match(12)) {
              return this.parseImportMetaPropertyOrPhaseCallOrSyncCall(node);
            }
            if (this.match(6)) {
              if (this.optionFlags & 1024) {
                return this.parseImportCall(node);
              } else {
                return this.finishNode(node, "Import");
              }
            } else {
              this.raise(Errors.UnsupportedImport, this.state.lastTokStartLoc);
              return this.finishNode(node, "Import");
            }
          case 74:
            node = this.startNode();
            this.next();
            return this.finishNode(node, "ThisExpression");
          case 86: {
            return this.parseDo(this.startNode(), false);
          }
          case 52:
          case 27: {
            this.readRegexp();
            return this.parseRegExpLiteral(this.state.value);
          }
          case 134:
            return this.parseNumericLiteral(this.state.value);
          case 135:
            return this.parseBigIntLiteral(this.state.value);
          case 133:
            return this.parseStringLiteral(this.state.value);
          case 80:
            return this.parseNullLiteral();
          case 81:
            return this.parseBooleanLiteral(true);
          case 82:
            return this.parseBooleanLiteral(false);
          case 6: {
            return this.parseParenAndDistinguishExpression(this.state.canStartArrow);
          }
          case 0: {
            return this.parseArrayLike(1, refExpressionErrors);
          }
          case 2: {
            return this.parseObjectLike(4, false, refExpressionErrors);
          }
          case 64:
            return this.parseFunctionOrFunctionSent();
          case 22:
            decorators = this.parseDecorators();
          case 76:
            return this.parseClass(this.maybeTakeDecorators(decorators, this.startNode()), false);
          case 73:
            return this.parseNewOrNewTarget();
          case 21:
          case 20:
            return this.parseTemplate(false);
          case 11: {
            node = this.startNode();
            this.next();
            node.object = null;
            const callee = node.callee = this.parseNoCallExpr((base2) => {
              throw this.raise(Errors.UnsupportedBind, base2);
            });
            if (callee.type === "MemberExpression") {
              return this.finishNode(node, "BindExpression");
            } else {
              throw this.raise(Errors.UnsupportedBind, callee);
            }
          }
          case 137: {
            this.raise(Errors.PrivateInExpectedIn, this.state.startLoc, {
              identifierName: this.state.value
            });
            return this.parsePrivateName();
          }
          case 29: {
            return this.parseTopicReferenceThenEqualsSign(50, "%");
          }
          case 28: {
            return this.parseTopicReferenceThenEqualsSign(40, "^");
          }
          case 33:
          case 34: {
            return this.parseTopicReference("hack");
          }
          case 40:
          case 50:
          case 23: {
            const pipeProposal = this.getPluginOption("pipelineOperator", "proposal");
            if (pipeProposal) {
              return this.parseTopicReference(pipeProposal);
            }
            throw this.unexpected();
          }
          case 43: {
            const lookaheadCh = this.input.codePointAt(this.nextTokenStart());
            if (isIdentifierStart(lookaheadCh) || lookaheadCh === 62) {
              this.expectOnePlugin(["jsx", "flow", "typescript"]);
            }
            throw this.unexpected();
          }
          default:
            if (tokenIsIdentifier(type)) {
              if (this.isContextual(126) && this.lookaheadInLineCharCode() === 123) {
                return this.parseModuleExpression();
              }
              const {
                canStartArrow,
                containsEsc
              } = this.state;
              const id = this.parseIdentifier();
              if (!containsEsc && id.name === "async" && !this.canInsertSemicolon()) {
                const {
                  type: type2
                } = this.state;
                if (type2 === 64) {
                  this.resetPreviousNodeTrailingComments(id);
                  this.next();
                  return this.parseAsyncFunctionExpression(this.startNodeAtNode(id));
                } else if (tokenIsIdentifier(type2)) {
                  if (canStartArrow && this.lookaheadCharCode() === 61) {
                    return this.parseAsyncArrowUnaryFunction(this.startNodeAtNode(id));
                  } else {
                    return id;
                  }
                } else if (type2 === 86) {
                  this.resetPreviousNodeTrailingComments(id);
                  return this.parseDo(this.startNodeAtNode(id), true);
                }
              }
              if (canStartArrow && this.match(15) && !this.canInsertSemicolon()) {
                this.next();
                return this.parseArrowExpression(this.startNodeAtNode(id), [id], false);
              }
              return id;
            } else {
              throw this.unexpected();
            }
        }
      }
      parseTopicReferenceThenEqualsSign(topicTokenType, topicTokenValue) {
        const pipeProposal = this.getPluginOption("pipelineOperator", "proposal");
        if (pipeProposal) {
          this.state.type = topicTokenType;
          this.state.value = topicTokenValue;
          this.state.pos--;
          this.state.end--;
          this.state.endLoc = createPositionWithColumnOffset(this.state.endLoc, -1);
          return this.parseTopicReference(pipeProposal);
        }
        throw this.unexpected();
      }
      parseTopicReference(pipeProposal) {
        const node = this.startNode();
        const startLoc = this.state.startLoc;
        const tokenType = this.state.type;
        this.next();
        return this.finishTopicReference(node, startLoc, pipeProposal, tokenType);
      }
      finishTopicReference(node, startLoc, pipeProposal, tokenType) {
        if (this.testTopicReferenceConfiguration(pipeProposal, startLoc, tokenType)) {
          if (!this.topicReferenceIsAllowedInCurrentContext()) {
            this.raise(Errors.PipeTopicUnbound, startLoc);
          }
          this.registerTopicReference();
          return this.finishNode(node, "TopicReference");
        } else {
          throw this.raise(Errors.PipeTopicUnconfiguredToken, startLoc, {
            token: tokenLabelName(tokenType)
          });
        }
      }
      testTopicReferenceConfiguration(pipeProposal, startLoc, tokenType) {
        switch (pipeProposal) {
          case "hack": {
            return this.hasPlugin(["pipelineOperator", {
              topicToken: tokenLabelName(tokenType)
            }]);
          }
          default:
            throw this.raise(Errors.PipeTopicRequiresHackPipes, startLoc);
        }
      }
      parseAsyncArrowUnaryFunction(node) {
        this.prodParam.enter(functionFlags(true, this.prodParam.hasYield));
        const params = [this.parseIdentifier()];
        this.prodParam.exit();
        if (this.hasPrecedingLineBreak()) {
          this.raise(Errors.LineTerminatorBeforeArrow, this.state.curPosition());
        }
        this.expect(15);
        return this.parseArrowExpression(node, params, true);
      }
      parseDo(node, isAsync) {
        this.expectPlugin("doExpressions");
        if (isAsync) {
          this.expectPlugin("asyncDoExpressions");
        }
        node.async = isAsync;
        this.next();
        const oldLabels = this.state.labels;
        this.state.labels = [];
        if (isAsync) {
          this.expressionScope.enter(sharedExpressionScope);
          this.prodParam.enter(2);
          node.body = this.parseBlock();
          this.prodParam.exit();
          this.expressionScope.exit();
        } else {
          node.body = this.parseBlock();
        }
        this.state.labels = oldLabels;
        return this.finishNode(node, "DoExpression");
      }
      parseSuper() {
        const node = this.startNode();
        this.next();
        if (this.match(6) && !this.scope.allowDirectSuper) {
          this.raise(Errors.SuperNotAllowed, node);
        } else if (!this.scope.allowSuper) {
          this.raise(Errors.UnexpectedSuper, node);
        }
        if (!this.match(6) && !this.match(0) && !this.match(12)) {
          this.raise(Errors.UnsupportedSuper, node);
        }
        return this.finishNode(node, "Super");
      }
      parsePrivateName() {
        const node = this.startNode();
        const id = this.startNodeAt(createPositionWithColumnOffset(this.state.startLoc, 1));
        const name = this.state.value;
        this.next();
        node.id = this.createIdentifier(id, name);
        return this.finishNode(node, "PrivateName");
      }
      parseFunctionOrFunctionSent() {
        const node = this.startNode();
        this.next();
        if (this.prodParam.hasYield && this.match(12)) {
          const meta = this.createIdentifier(this.startNodeAtNode(node), "function");
          this.next();
          if (this.match(100)) {
            this.expectPlugin("functionSent");
          } else if (!this.hasPlugin("functionSent")) {
            this.unexpected();
          }
          return this.parseMetaProperty(node, meta, "sent");
        }
        return this.parseFunction(node);
      }
      parseMetaProperty(node, meta, propertyName) {
        node.meta = meta;
        const containsEsc = this.state.containsEsc;
        node.property = this.parseIdentifier(true);
        if (node.property.name !== propertyName || containsEsc) {
          this.raise(Errors.UnsupportedMetaProperty, node.property, {
            target: meta.name,
            onlyValidPropertyName: propertyName
          });
        }
        return this.finishNode(node, "MetaProperty");
      }
      parseImportMetaPropertyOrPhaseCallOrSyncCall(node) {
        this.next();
        if (this.isContextual(102) || this.isContextual(94)) {
          const isSource = this.match(102);
          this.expectPlugin(isSource ? "sourcePhaseImports" : "deferredImportEvaluation");
          this.next();
          node.phase = isSource ? "source" : "defer";
          return this.parseImportCall(node);
        } else if (this.isContextual(105)) {
          this.expectPlugin("importSync");
          this.next();
          node.sync = true;
          return this.parseImportCall(node);
        } else {
          const id = this.createIdentifierAt(this.startNodeAtNode(node), "import", this.state.lastTokStartLoc);
          if (this.isContextual(98)) {
            if (!this.inModule) {
              this.raise(Errors.ImportMetaOutsideModule, id);
            }
            this.sawUnambiguousESM = true;
          }
          return this.parseMetaProperty(node, id, "meta");
        }
      }
      parseLiteralAtNode(value2, type, node) {
        this.addExtra(node, "rawValue", value2);
        this.addExtra(node, "raw", this.input.slice(this.offsetToSourcePos(node.start), this.state.end));
        node.value = value2;
        this.next();
        return this.finishNode(node, type);
      }
      parseLiteral(value2, type) {
        const node = this.startNode();
        return this.parseLiteralAtNode(value2, type, node);
      }
      parseStringLiteral(value2) {
        return this.parseLiteral(value2, "StringLiteral");
      }
      parseNumericLiteral(value2) {
        return this.parseLiteral(value2, "NumericLiteral");
      }
      parseBigIntLiteral(value2) {
        let bigInt;
        try {
          bigInt = BigInt(value2);
        } catch {
          bigInt = null;
        }
        const node = this.parseLiteral(bigInt, "BigIntLiteral");
        return node;
      }
      parseRegExpLiteral(value2) {
        const node = this.startNode();
        this.addExtra(node, "raw", this.input.slice(this.offsetToSourcePos(node.start), this.state.end));
        node.pattern = value2.pattern;
        node.flags = value2.flags;
        this.next();
        return this.finishNode(node, "RegExpLiteral");
      }
      parseBooleanLiteral(value2) {
        const node = this.startNode();
        node.value = value2;
        this.next();
        return this.finishNode(node, "BooleanLiteral");
      }
      parseNullLiteral() {
        const node = this.startNode();
        this.next();
        return this.finishNode(node, "NullLiteral");
      }
      parseParenAndDistinguishExpression(canStartArrow) {
        const startLoc = this.state.startLoc;
        let val;
        this.next();
        this.expressionScope.enter(newArrowHeadScope());
        const innerStartLoc = this.state.startLoc;
        const exprList = [];
        const refExpressionErrors = new ExpressionErrors();
        let first = true;
        let spreadStartLoc;
        let optionalCommaStartLoc;
        while (!this.match(7)) {
          if (first) {
            first = false;
          } else {
            this.expect(8, refExpressionErrors.optionalParametersLoc === null ? null : refExpressionErrors.optionalParametersLoc);
            if (this.match(7)) {
              optionalCommaStartLoc = this.state.startLoc;
              break;
            }
          }
          if (this.match(17)) {
            const spreadNodeStartLoc = this.state.startLoc;
            spreadStartLoc = this.state.startLoc;
            exprList.push(this.parseParenItem(this.parseRestBinding(), spreadNodeStartLoc));
            if (!this.checkCommaAfterRest(41)) {
              break;
            }
          } else {
            exprList.push(this.parseMaybeAssignAllowInOrVoidPattern(7, refExpressionErrors, true));
          }
        }
        const innerEndLoc = this.state.lastTokEndLoc;
        this.expect(7);
        let arrowNode;
        if (canStartArrow && this.shouldParseArrow(exprList) && (arrowNode = this.parseArrow(this.startNodeAt(startLoc)))) {
          this.checkDestructuringPrivate(refExpressionErrors);
          this.expressionScope.validateAsPattern();
          this.expressionScope.exit();
          this.parseArrowExpression(arrowNode, exprList, false);
          return arrowNode;
        }
        this.expressionScope.exit();
        if (!exprList.length) {
          this.unexpected(this.state.lastTokStartLoc);
        }
        if (optionalCommaStartLoc) this.unexpected(optionalCommaStartLoc);
        if (spreadStartLoc) this.unexpected(spreadStartLoc);
        this.checkExpressionErrors(refExpressionErrors, true);
        this.toReferencedList(exprList, true);
        if (exprList.length > 1) {
          val = this.startNodeAt(innerStartLoc);
          val.expressions = exprList;
          this.finishNode(val, "SequenceExpression");
          this.resetEndLocation(val, innerEndLoc);
        } else {
          val = exprList[0];
        }
        return this.wrapParenthesis(startLoc, val);
      }
      wrapParenthesis(startLoc, expression) {
        if (!(this.optionFlags & 2048)) {
          this.addExtra(expression, "parenthesized", true);
          this.addExtra(expression, "parenStart", startLoc.index);
          this.takeSurroundingComments(expression, startLoc.index, this.state.lastTokEndLoc.index);
          return expression;
        }
        const parenExpression = this.startNodeAt(startLoc);
        parenExpression.expression = expression;
        return this.finishNode(parenExpression, "ParenthesizedExpression");
      }
      shouldParseArrow(params) {
        return !this.canInsertSemicolon();
      }
      parseArrow(node) {
        if (this.eat(15)) {
          return node;
        }
      }
      parseParenItem(node, startLoc) {
        return node;
      }
      parseNewOrNewTarget() {
        const node = this.startNode();
        this.next();
        if (this.match(12)) {
          const meta = this.createIdentifier(this.startNodeAtNode(node), "new");
          this.next();
          const metaProp = this.parseMetaProperty(node, meta, "target");
          if (!this.scope.allowNewTarget) {
            this.raise(Errors.UnexpectedNewTarget, metaProp);
          }
          return metaProp;
        }
        return this.parseNew(node);
      }
      parseNew(node) {
        this.parseNewCallee(node);
        if (this.eat(6)) {
          const args = this.parseExprList(7);
          this.toReferencedList(args);
          node.arguments = args;
        } else {
          node.arguments = [];
        }
        return this.finishNode(node, "NewExpression");
      }
      parseNewCallee(node) {
        const callee = this.parseNoCallExpr((base2) => {
          this.raise(Errors.ImportCallNotNewExpression, base2, base2);
        });
        node.callee = callee;
        if (callee.type === "Import") {
          this.raise(Errors.ImportCallNotNewExpression, callee);
        }
        if (callee.type === "Super") {
          this.raise(Errors.SuperCallNotNewExpression, callee);
        }
      }
      parseTemplateElement(isTagged) {
        const {
          start,
          startLoc,
          end,
          value: value2
        } = this.state;
        const elemStart = start + 1;
        const elem = this.startNodeAt(createPositionWithColumnOffset(startLoc, 1));
        if (value2 === null) {
          if (!isTagged) {
            this.raise(Errors.InvalidEscapeSequenceTemplate, createPositionWithColumnOffset(this.state.firstInvalidTemplateEscapePos, 1));
          }
        }
        const isTail = this.match(20);
        const endOffset = isTail ? -1 : -2;
        const elemEnd = end + endOffset;
        elem.value = {
          raw: this.input.slice(elemStart, elemEnd).replace(/\r\n?/g, "\n"),
          cooked: value2 === null ? null : value2.slice(1, endOffset)
        };
        elem.tail = isTail;
        this.next();
        const finishedNode = this.finishNode(elem, "TemplateElement");
        this.resetEndLocation(finishedNode, createPositionWithColumnOffset(this.state.lastTokEndLoc, endOffset));
        return finishedNode;
      }
      parseTemplate(isTagged) {
        const node = this.startNode();
        let curElt = this.parseTemplateElement(isTagged);
        const quasis = [curElt];
        const substitutions = [];
        while (!curElt.tail) {
          substitutions.push(this.parseTemplateSubstitution());
          this.readTemplateContinuation();
          quasis.push(curElt = this.parseTemplateElement(isTagged));
        }
        node.expressions = substitutions;
        node.quasis = quasis;
        return this.finishNode(node, "TemplateLiteral");
      }
      parseTemplateSubstitution() {
        return this.parseExpression();
      }
      parseObjectLike(close, isPattern, refExpressionErrors) {
        let sawProto = false;
        let first = true;
        const node = this.startNode();
        node.properties = [];
        this.next();
        while (!this.match(close)) {
          if (first) {
            first = false;
          } else {
            this.expect(8);
            if (this.match(close)) {
              this.addTrailingCommaExtraToNode(node);
              break;
            }
          }
          let prop;
          if (isPattern) {
            prop = this.parseBindingProperty();
          } else {
            prop = this.parsePropertyDefinition(refExpressionErrors);
            sawProto = this.checkProto(prop, sawProto, refExpressionErrors);
          }
          node.properties.push(prop);
        }
        this.next();
        const type = isPattern ? "ObjectPattern" : "ObjectExpression";
        return this.finishNode(node, type);
      }
      addTrailingCommaExtraToNode(node) {
        this.addExtra(node, "trailingComma", this.state.lastTokStartLoc.index);
        this.addExtra(node, "trailingCommaLoc", this.state.lastTokStartLoc, false);
      }
      maybeAsyncOrAccessorProp(prop) {
        return !prop.computed && prop.key.type === "Identifier" && (this.isLiteralPropertyName() || this.match(0) || this.match(51));
      }
      parsePropertyDefinition(refExpressionErrors) {
        const decorators = [];
        const decoratorsStartLoc = this.state.startLoc;
        if (this.match(22)) {
          if (this.hasPlugin("decorators")) {
            this.raise(Errors.UnsupportedPropertyDecorator, decoratorsStartLoc);
          }
          while (this.match(22)) {
            decorators.push(this.parseDecorator());
          }
        }
        if (this.match(17)) {
          if (decorators.length) this.unexpected();
          return this.parseSpread();
        }
        const prop = this.startNodeAt(decoratorsStartLoc);
        let isAsync = false;
        let isAccessor = false;
        let startLoc;
        if (decorators.length) {
          prop.decorators = decorators;
        }
        prop.method = false;
        if (refExpressionErrors) {
          startLoc = this.state.startLoc;
        }
        let isGenerator = this.eat(51);
        this.parsePropertyNamePrefixOperator(prop);
        const containsEsc = this.state.containsEsc;
        this.parsePropertyName(prop, refExpressionErrors);
        if (!isGenerator && !containsEsc && this.maybeAsyncOrAccessorProp(prop)) {
          const {
            key
          } = prop;
          const keyName = key.name;
          if (keyName === "async" && !this.hasPrecedingLineBreak()) {
            isAsync = true;
            this.resetPreviousNodeTrailingComments(key);
            isGenerator = this.eat(51);
            this.parsePropertyName(prop);
          }
          if (keyName === "get" || keyName === "set") {
            isAccessor = true;
            this.resetPreviousNodeTrailingComments(key);
            prop.kind = keyName;
            if (this.match(51)) {
              isGenerator = true;
              this.raise(Errors.AccessorIsGenerator, this.state.curPosition(), {
                kind: keyName
              });
              this.next();
            }
            this.parsePropertyName(prop);
          }
        }
        return this.parseObjPropValue(prop, startLoc, isGenerator, isAsync, false, isAccessor, refExpressionErrors);
      }
      getGetterSetterExpectedParamCount(method) {
        return method.kind === "get" ? 0 : 1;
      }
      getObjectOrClassMethodParams(method) {
        return method.params;
      }
      checkGetterSetterParams(method) {
        const paramCount = this.getGetterSetterExpectedParamCount(method);
        const params = this.getObjectOrClassMethodParams(method);
        if (params.length !== paramCount) {
          this.raise(method.kind === "get" ? Errors.BadGetterArity : Errors.BadSetterArity, method);
        }
        if (method.kind === "set" && params[params.length - 1]?.type === "RestElement") {
          this.raise(Errors.BadSetterRestParameter, method);
        }
      }
      parseObjectMethod(prop, isGenerator, isAsync, isPattern, isAccessor) {
        if (isAccessor) {
          const finishedProp = this.parseMethod(prop, isGenerator, false, false, false, "ObjectMethod");
          this.checkGetterSetterParams(finishedProp);
          return finishedProp;
        }
        if (isAsync || isGenerator || this.match(6)) {
          if (isPattern) this.unexpected();
          prop.kind = "method";
          prop.method = true;
          return this.parseMethod(prop, isGenerator, isAsync, false, false, "ObjectMethod");
        }
      }
      parseObjectProperty(prop, startLoc, isPattern, refExpressionErrors) {
        prop.shorthand = false;
        if (this.eat(10)) {
          prop.value = isPattern ? this.parseMaybeDefault(this.state.startLoc) : this.parseMaybeAssignAllowInOrVoidPattern(4, refExpressionErrors);
          return this.finishObjectProperty(prop);
        }
        if (!prop.computed && prop.key.type === "Identifier") {
          this.checkReservedWord(prop.key.name, prop.key.start, true, false);
          if (isPattern) {
            prop.value = this.parseMaybeDefault(startLoc, this.cloneIdentifier(prop.key));
          } else if (this.match(25)) {
            const shorthandAssignLoc = this.state.startLoc;
            if (refExpressionErrors != null) {
              if (refExpressionErrors.shorthandAssignLoc === null) {
                refExpressionErrors.shorthandAssignLoc = shorthandAssignLoc;
              }
            } else {
              this.raise(Errors.InvalidCoverInitializedName, shorthandAssignLoc);
            }
            prop.value = this.parseMaybeDefault(startLoc, this.cloneIdentifier(prop.key));
          } else {
            prop.value = this.cloneIdentifier(prop.key);
          }
          prop.shorthand = true;
          return this.finishObjectProperty(prop);
        }
      }
      finishObjectProperty(node) {
        return this.finishNode(node, "ObjectProperty");
      }
      parseObjPropValue(prop, startLoc, isGenerator, isAsync, isPattern, isAccessor, refExpressionErrors) {
        const node = this.parseObjectMethod(prop, isGenerator, isAsync, isPattern, isAccessor) || this.parseObjectProperty(prop, startLoc, isPattern, refExpressionErrors);
        if (!node) this.unexpected();
        return node;
      }
      parsePropertyName(prop, refExpressionErrors) {
        if (this.eat(0)) {
          prop.computed = true;
          prop.key = this.parseMaybeAssignAllowIn();
          this.expect(1);
        } else {
          const {
            type,
            value: value2
          } = this.state;
          let key;
          if (tokenIsKeywordOrIdentifier(type)) {
            key = this.parseIdentifier(true);
          } else {
            switch (type) {
              case 134:
                key = this.parseNumericLiteral(value2);
                break;
              case 133:
                key = this.parseStringLiteral(value2);
                break;
              case 135:
                key = this.parseBigIntLiteral(value2);
                break;
              case 137: {
                const privateKeyLoc = this.state.startLoc;
                if (refExpressionErrors != null) {
                  if (refExpressionErrors.privateKeyLoc === null) {
                    refExpressionErrors.privateKeyLoc = privateKeyLoc;
                  }
                } else {
                  this.raise(Errors.UnexpectedPrivateField, privateKeyLoc);
                }
                key = this.parsePrivateName();
                break;
              }
              default:
                throw this.unexpected();
            }
          }
          prop.key = key;
          if (type !== 137) {
            prop.computed = false;
          }
        }
      }
      initFunction(node, isAsync) {
        node.id = null;
        node.generator = false;
        node.async = isAsync;
      }
      parseMethod(node, isGenerator, isAsync, isConstructor, allowDirectSuper, type, inClassScope = false) {
        this.initFunction(node, isAsync);
        node.generator = isGenerator;
        this.scope.enter(514 | 16 | (inClassScope ? 576 : 0) | (allowDirectSuper ? 32 : 0));
        this.prodParam.enter(functionFlags(isAsync, node.generator));
        this.parseFunctionParams(node, isConstructor);
        const finishedNode = this.parseFunctionBodyAndFinish(node, type, true);
        this.prodParam.exit();
        this.scope.exit();
        return finishedNode;
      }
      parseArrayLike(close, refExpressionErrors) {
        const node = this.startNode();
        this.next();
        node.elements = this.parseExprList(close, true, refExpressionErrors, node);
        return this.finishNode(node, "ArrayExpression");
      }
      parseArrowExpression(node, params, isAsync, trailingCommaLoc) {
        this.scope.enter(514 | 4);
        let flags = functionFlags(isAsync, false);
        const hasBlockBody = this.match(2);
        if (!hasBlockBody) {
          flags |= this.prodParam.currentFlags() & (8 | 16);
        }
        this.prodParam.enter(flags);
        this.initFunction(node, isAsync);
        if (params) {
          this.setArrowFunctionParameters(node, params, trailingCommaLoc);
        }
        this.parseFunctionBody(node, true);
        if (hasBlockBody) {
          this.state.regExpAllowedAt = this.state.lastTokEndLoc.index;
        }
        this.prodParam.exit();
        this.scope.exit();
        return this.finishNode(node, "ArrowFunctionExpression");
      }
      setArrowFunctionParameters(node, params, trailingCommaLoc) {
        this.toAssignableList(params, trailingCommaLoc, false);
        node.params = params;
      }
      parseFunctionBodyAndFinish(node, type, isMethod = false) {
        this.parseFunctionBody(node, false, isMethod);
        return this.finishNode(node, type);
      }
      parseFunctionBody(node, allowExpression, isMethod = false) {
        const isExpression = allowExpression && !this.match(2);
        this.expressionScope.enter(sharedExpressionScope);
        if (isExpression) {
          node.body = this.parseMaybeAssign();
          this.checkParams(node, false, allowExpression, false);
        } else {
          const oldStrict = this.state.strict;
          const oldLabels = this.state.labels;
          this.state.labels = [];
          this.prodParam.enter(this.prodParam.currentFlags() | 4);
          node.body = this.parseBlock(true, false, (hasStrictModeDirective) => {
            const nonSimple = !this.isSimpleParamList(node.params);
            if (hasStrictModeDirective && nonSimple) {
              this.raise(Errors.IllegalLanguageModeDirective, (node.kind === "method" || node.kind === "constructor") && !!node.key ? this.optionFlags & 256 ? node.key.loc.end : node.key : node);
            }
            const strictModeChanged = !oldStrict && this.state.strict;
            this.checkParams(node, !this.state.strict && !allowExpression && !isMethod && !nonSimple, allowExpression, strictModeChanged);
            if (node.id) {
              this.checkStrictBindReservedWord(node.id, 65, strictModeChanged);
            }
          });
          this.prodParam.exit();
          this.state.labels = oldLabels;
        }
        this.expressionScope.exit();
      }
      isSimpleParameter(node) {
        return node.type === "Identifier";
      }
      isSimpleParamList(params) {
        for (let i = 0, len = params.length; i < len; i++) {
          if (!this.isSimpleParameter(params[i])) return false;
        }
        return true;
      }
      checkParams(node, allowDuplicates, isArrowFunction, strictModeChanged = true) {
        const checkClashes = !allowDuplicates && /* @__PURE__ */ new Set();
        const formalParameters = {
          type: "FormalParameters"
        };
        for (const param of node.params) {
          this.checkLVal(param, formalParameters, 5, checkClashes, strictModeChanged);
        }
      }
      parseExprList(close, allowEmpty, refExpressionErrors, nodeForExtra) {
        const elts = [];
        let first = true;
        while (!this.eat(close)) {
          if (first) {
            first = false;
          } else {
            this.expect(8);
            if (this.match(close)) {
              if (nodeForExtra) {
                this.addTrailingCommaExtraToNode(nodeForExtra);
              }
              this.next();
              break;
            }
          }
          elts.push(this.parseExprListItem(close, allowEmpty, refExpressionErrors));
        }
        return elts;
      }
      parseExprListItem(close, allowEmpty, refExpressionErrors, allowPlaceholder) {
        let elt;
        if (this.match(8)) {
          if (!allowEmpty) {
            this.raise(Errors.UnexpectedToken, this.state.curPosition(), {
              unexpected: ","
            });
          }
          elt = null;
        } else if (this.match(17)) {
          const spreadNodeStartLoc = this.state.startLoc;
          elt = this.parseParenItem(this.parseSpread(refExpressionErrors), spreadNodeStartLoc);
        } else if (this.match(13)) {
          this.expectPlugin("partialApplication");
          if (!allowPlaceholder) {
            this.raise(Errors.UnexpectedArgumentPlaceholder, this.state.startLoc);
          }
          const node = this.startNode();
          this.next();
          elt = this.finishNode(node, "ArgumentPlaceholder");
        } else {
          elt = this.parseMaybeAssignAllowInOrVoidPattern(close, refExpressionErrors, true);
        }
        return elt;
      }
      parseIdentifier(liberal) {
        const node = this.startNode();
        const name = this.parseIdentifierName(liberal);
        return this.createIdentifier(node, name);
      }
      createIdentifier(node, name) {
        node.name = name;
        if (this.optionFlags & 256) {
          node.loc.identifierName = name;
        }
        return this.finishNode(node, "Identifier");
      }
      createIdentifierAt(node, name, endLoc) {
        node.name = name;
        if (this.optionFlags & 256) {
          node.loc.identifierName = name;
        }
        return this.finishNodeAt(node, "Identifier", endLoc);
      }
      parseIdentifierName(liberal) {
        let name;
        const {
          start,
          type
        } = this.state;
        if (tokenIsKeywordOrIdentifier(type)) {
          name = this.state.value;
        } else {
          this.unexpected();
        }
        const tokenIsKeyword2 = tokenKeywordOrIdentifierIsKeyword(type);
        if (liberal) {
          if (tokenIsKeyword2) {
            this.replaceToken(131);
          }
        } else {
          this.setLoc(this.state.startLoc);
          this.checkReservedWord(name, this.sourceToOffsetPos(start), tokenIsKeyword2, false);
        }
        this.next();
        return name;
      }
      checkReservedWord(word, startLoc, checkKeywords, isBinding) {
        if (word.length > 10) {
          return;
        }
        if (!canBeReservedWord(word)) {
          return;
        }
        if (checkKeywords && isKeyword(word)) {
          this.raise(Errors.UnexpectedKeyword, startLoc, {
            keyword: word
          });
          return;
        }
        const reservedTest = !this.state.strict ? isReservedWord : isBinding ? isStrictBindReservedWord : isStrictReservedWord;
        if (reservedTest(word, this.inModule)) {
          this.raise(Errors.UnexpectedReservedWord, startLoc, {
            reservedWord: word
          });
          return;
        } else if (word === "yield") {
          if (this.prodParam.hasYield) {
            this.raise(Errors.YieldBindingIdentifier, startLoc);
            return;
          }
        } else if (word === "await") {
          if (this.prodParam.hasAwait) {
            this.raise(Errors.AwaitBindingIdentifier, startLoc);
            return;
          }
          if (this.scope.inStaticBlock) {
            this.raise(Errors.AwaitBindingIdentifierInStaticBlock, startLoc);
            return;
          }
          this.expressionScope.recordAsyncArrowParametersError(startLoc);
        } else if (word === "arguments") {
          if (this.scope.inClassAndNotInNonArrowFunction) {
            this.raise(Errors.ArgumentsInClass, startLoc);
            return;
          }
        }
      }
      recordAwaitIfAllowed() {
        const isAwaitAllowed = this.prodParam.hasAwait;
        if (isAwaitAllowed && !this.scope.inFunction) {
          this.state.hasTopLevelAwait = true;
        }
        return isAwaitAllowed;
      }
      parseAwait(startLoc, soloAwait) {
        const startIndex = startLoc.index;
        const node = this.startNodeAt(startLoc);
        this.expressionScope.recordParameterInitializerError(Errors.AwaitExpressionFormalParameter, startIndex);
        if (this.eat(51)) {
          this.raise(Errors.ObsoleteAwaitStar, startLoc);
        }
        if (!this.scope.inFunction && !(this.optionFlags & 1)) {
          if (this.isAmbiguousPrefixOrIdentifier()) {
            this.ambiguousScriptDifferentAst = true;
          } else {
            this.sawUnambiguousESM = true;
          }
        }
        if (!soloAwait) {
          this.state.canStartArrow = false;
          node.argument = this.parseMaybeUnary(null, true);
        }
        return this.finishNode(node, "AwaitExpression");
      }
      isAmbiguousPrefixOrIdentifier() {
        if (this.hasPrecedingLineBreak()) return true;
        const {
          type
        } = this.state;
        return type === 49 || type === 6 || type === 0 || tokenIsTemplate(type) || type === 99 && !this.state.containsEsc || type === 136 || type === 52 || this.hasPlugin("v8intrinsic") && type === 50;
      }
      parseYield(startLoc) {
        const node = this.startNodeAt(startLoc);
        this.expressionScope.recordParameterInitializerError(Errors.YieldInParameter, startLoc.index);
        let delegating = false;
        let argument = null;
        if (!this.hasPrecedingLineBreak()) {
          delegating = this.eat(51);
          switch (this.state.type) {
            case 9:
            case 138:
            case 4:
            case 7:
            case 1:
            case 5:
            case 10:
            case 8:
              if (!delegating) break;
            case 54:
              if (this.options.annexB && !delegating) break;
            default:
              argument = this.parseMaybeAssign();
          }
        }
        if (!argument) {
          this.state.regExpAllowedAt = this.state.lastTokEndLoc.index;
        }
        node.delegate = delegating;
        node.argument = argument;
        return this.finishNode(node, "YieldExpression");
      }
      parseImportCall(node) {
        this.expect(6);
        const args = this.parseCallExpressionArguments();
        if (args.length === 0 || args.length > 2) {
          this.raise(Errors.ImportCallArity, node, node);
        } else {
          for (const arg of args) {
            if (arg.type === "SpreadElement") {
              this.raise(Errors.ImportCallSpreadArgument, arg, node);
            }
          }
        }
        node.source = args[0];
        node.options = args[1] ?? null;
        return this.finishNode(node, "ImportExpression");
      }
      withTopicBindingContext(callback) {
        const oldInHackPipelineBody = this.state.inHackPipelineBody;
        this.state.inHackPipelineBody = true;
        const oldSeenTopicReference = this.state.seenTopicReference;
        this.state.seenTopicReference = false;
        try {
          return callback();
        } finally {
          this.state.inHackPipelineBody = oldInHackPipelineBody;
          this.state.seenTopicReference = oldSeenTopicReference;
        }
      }
      enterAllowIn() {
        const flags = this.prodParam.currentFlags();
        const prodParamToSet = (8 | 16) & ~flags;
        if (prodParamToSet) {
          this.prodParam.enter(flags | 8 | 16);
          return true;
        }
        return false;
      }
      enterDisallowIn() {
        const flags = this.prodParam.currentFlags();
        const prodParamToClear = 8 & flags;
        const prodParamToSet = 16 & ~flags;
        if (prodParamToClear || prodParamToSet) {
          this.prodParam.enter(flags & -9 | 16);
          return true;
        }
        return false;
      }
      registerTopicReference() {
        this.state.seenTopicReference = true;
      }
      topicReferenceIsAllowedInCurrentContext() {
        return this.state.inHackPipelineBody;
      }
      topicReferenceWasUsedInCurrentContext() {
        return this.state.seenTopicReference;
      }
      parseFSharpPipelineBody(prec) {
        const startLoc = this.state.startLoc;
        this.prodParam.enter(this.prodParam.currentFlags() & -17);
        let ret;
        if (this.isContextual(93) && this.recordAwaitIfAllowed()) {
          this.next();
          ret = this.parseAwait(startLoc, true);
          const nextOp = this.state.type;
          if (nextOp !== 35 && this.isBinaryOperator(nextOp)) {
            this.raise(Errors.PipelineUnparenthesized, startLoc);
          }
        } else {
          this.state.canStartArrow = true;
          ret = this.parseExprOp(this.parseMaybeUnaryOrPrivate(), startLoc, prec);
        }
        this.prodParam.exit();
        return ret;
      }
      parseModuleExpression() {
        this.expectPlugin("moduleBlocks");
        const node = this.startNode();
        this.next();
        if (!this.match(2)) {
          this.unexpected(null, 2);
        }
        const program = this.startNodeAt(this.state.endLoc);
        this.next();
        const revertScopes = this.initializeScopes(true);
        this.enterInitialScopes();
        try {
          node.body = this.parseProgram(program, 4, "module");
        } finally {
          revertScopes();
        }
        return this.finishNode(node, "ModuleExpression");
      }
      parseVoidPattern(refExpressionErrors) {
        this.expectPlugin("discardBinding");
        const node = this.startNode();
        if (refExpressionErrors != null) {
          refExpressionErrors.voidPatternLoc = this.state.startLoc;
        }
        this.next();
        return this.finishNode(node, "VoidPattern");
      }
      parseMaybeAssignAllowInOrVoidPattern(close, refExpressionErrors, isParenItem) {
        if (refExpressionErrors != null && this.match(84)) {
          const nextCode = this.lookaheadCharCode();
          if (nextCode === 44 || nextCode === (close === 1 ? 93 : close === 4 ? 125 : 41) || nextCode === 61) {
            return this.parseMaybeDefault(this.state.startLoc, this.parseVoidPattern(refExpressionErrors));
          }
        }
        return this.parseMaybeAssignAllowIn(refExpressionErrors, isParenItem);
      }
      parsePropertyNamePrefixOperator(prop) {
      }
    };
    loopLabel = {
      kind: 1
    };
    switchLabel = {
      kind: 2
    };
    loneSurrogate = /[\uD800-\uDFFF]/u;
    keywordRelationalOperator = /in(?:stanceof)?/y;
    keywordLikeWord = /[a-z]{2,10}/y;
    StatementParser = class extends ExpressionParser {
      parseTopLevel(file, program) {
        file.program = this.parseProgram(program, 138, this.options.sourceType === "module" ? "module" : "script");
        file.comments = this.comments;
        if (this.optionFlags & 512) {
          file.tokens = createExportedTokens(this.tokens);
        }
        return this.finishNode(file, "File");
      }
      parseProgram(program, end, sourceType) {
        program.sourceType = sourceType;
        program.interpreter = this.parseInterpreterDirective();
        this.parseBlockBody(program, true, true, end);
        if (this.inModule) {
          if (!(this.optionFlags & 64) && this.scope.undefinedExports.size > 0) {
            for (const [localName, at] of Array.from(this.scope.undefinedExports)) {
              this.raise(Errors.ModuleExportUndefined, at, {
                localName
              });
            }
          }
          this.addExtra(program, "topLevelAwait", this.state.hasTopLevelAwait);
        }
        let finishedProgram;
        if (end === 138) {
          finishedProgram = this.finishNode(program, "Program");
        } else {
          finishedProgram = this.finishNodeAt(program, "Program", createPositionWithColumnOffset(this.state.startLoc, -1));
        }
        return finishedProgram;
      }
      stmtToDirective(stmt) {
        const directive = this.castNodeTo(stmt, "Directive");
        const directiveLiteral = this.castNodeTo(stmt.expression, "DirectiveLiteral");
        const expressionValue = directiveLiteral.value;
        const raw = this.input.slice(this.offsetToSourcePos(directiveLiteral.start), this.offsetToSourcePos(directiveLiteral.end));
        const val = directiveLiteral.value = raw.slice(1, -1);
        this.addExtra(directiveLiteral, "raw", raw);
        this.addExtra(directiveLiteral, "rawValue", val);
        this.addExtra(directiveLiteral, "expressionValue", expressionValue);
        directive.value = directiveLiteral;
        delete stmt.expression;
        return directive;
      }
      parseInterpreterDirective() {
        if (!this.match(24)) {
          return null;
        }
        const node = this.startNode();
        node.value = this.state.value;
        this.next();
        return this.finishNode(node, "InterpreterDirective");
      }
      isLet() {
        if (!this.isContextual(97)) {
          return false;
        }
        return this.hasFollowingBindingAtom();
      }
      isUsing() {
        if (!this.isContextual(106)) {
          return false;
        }
        return this.nextTokenIsIdentifierOnSameLine();
      }
      isForUsing() {
        if (!this.isContextual(106)) {
          return false;
        }
        const next = this.nextTokenInLineStart();
        const nextCh = this.codePointAtPos(next);
        if (this.isUnparsedContextual(next, "of")) {
          const nextCharAfterOf = this.lookaheadCharCodeSince(next + 2);
          if (nextCharAfterOf !== 61 && nextCharAfterOf !== 58 && nextCharAfterOf !== 59) {
            return false;
          }
        }
        if (this.chStartsBindingIdentifier(nextCh, next) || this.isUnparsedContextual(next, "void")) {
          return true;
        }
        return false;
      }
      nextTokenIsIdentifierOnSameLine() {
        const next = this.nextTokenInLineStart();
        const nextCh = this.codePointAtPos(next);
        return this.chStartsBindingIdentifier(nextCh, next);
      }
      isAwaitUsing() {
        if (!this.isContextual(93)) {
          return false;
        }
        let next = this.nextTokenInLineStart();
        if (this.isUnparsedContextual(next, "using")) {
          next = this.nextTokenInLineStartSince(next + 5);
          const nextCh = this.codePointAtPos(next);
          if (this.chStartsBindingIdentifier(nextCh, next)) {
            return true;
          }
        }
        return false;
      }
      chStartsBindingIdentifier(ch, pos) {
        if (isIdentifierStart(ch)) {
          keywordRelationalOperator.lastIndex = pos;
          if (keywordRelationalOperator.test(this.input)) {
            const endCh = this.codePointAtPos(keywordRelationalOperator.lastIndex);
            if (!isIdentifierChar(endCh) && endCh !== 92) {
              return false;
            }
          }
          return true;
        } else if (ch === 92) {
          return true;
        } else {
          return false;
        }
      }
      isReservedWordOnNewLineAfterLet(pos) {
        if (!hasNewLine(this.input, this.state.end, pos)) {
          return false;
        }
        keywordLikeWord.lastIndex = pos;
        if (!keywordLikeWord.test(this.input)) {
          return false;
        }
        const end = keywordLikeWord.lastIndex;
        const endCh = this.codePointAtPos(end);
        if (isIdentifierChar(endCh) || endCh === 92) {
          return false;
        }
        const word = this.input.slice(pos, end);
        return isKeyword(word) || isReservedWord(word, false);
      }
      chStartsBindingPattern(ch) {
        return ch === 91 || ch === 123;
      }
      hasFollowingBindingAtom() {
        const next = this.nextTokenStart();
        const nextCh = this.codePointAtPos(next);
        return this.chStartsBindingPattern(nextCh) || this.chStartsBindingIdentifier(nextCh, next);
      }
      hasInLineFollowingBindingIdentifierOrBrace() {
        const next = this.nextTokenInLineStart();
        const nextCh = this.codePointAtPos(next);
        return nextCh === 123 || this.chStartsBindingIdentifier(nextCh, next);
      }
      allowsUsing() {
        return (this.scope.inModule || !this.scope.inTopLevel) && !this.scope.inBareCaseStatement;
      }
      parseModuleItem() {
        return this.parseStatementLike(1 | 2 | 4 | 8);
      }
      parseStatementListItem() {
        return this.parseStatementLike(2 | 4 | (!this.options.annexB || this.state.strict ? 0 : 8));
      }
      parseStatementOrSloppyAnnexBFunctionDeclaration(allowLabeledFunction = false) {
        let flags = 0;
        if (this.options.annexB && !this.state.strict) {
          flags |= 4;
          if (allowLabeledFunction) {
            flags |= 8;
          }
        }
        return this.parseStatementLike(flags);
      }
      parseStatement() {
        return this.parseStatementLike(0);
      }
      parseStatementLike(flags) {
        let decorators = null;
        if (this.match(22)) {
          decorators = this.parseDecorators(true);
        }
        return this.parseStatementContent(flags, decorators);
      }
      parseStatementContent(flags, decorators) {
        const startType = this.state.type;
        const node = this.startNode();
        const allowDeclaration = !!(flags & 2);
        const allowFunctionDeclaration = !!(flags & 4);
        const topLevel = flags & 1;
        switch (startType) {
          case 56:
            return this.parseBreakContinueStatement(node, true);
          case 59:
            return this.parseBreakContinueStatement(node, false);
          case 60:
            return this.parseDebuggerStatement(node);
          case 86:
            return this.parseDoWhileStatement(node);
          case 87:
            return this.parseForStatement(node);
          case 64:
            if (this.lookaheadCharCode() === 46) break;
            if (!allowFunctionDeclaration) {
              this.raise(this.state.strict ? Errors.StrictFunction : this.options.annexB ? Errors.SloppyFunctionAnnexB : Errors.SloppyFunction, this.state.startLoc);
            }
            return this.parseFunctionStatement(node, false, flags);
          case 76:
            if (!allowDeclaration) this.unexpected();
            return this.parseClass(this.maybeTakeDecorators(decorators, node), true);
          case 104:
            if (!this.state.containsEsc && this.nextTokenIsIdentifierOnSameLine()) {
              this.expectPlugin("structs");
              if (!allowDeclaration) this.unexpected();
              return this.parseStructDeclaration(node, false);
            }
            break;
          case 65:
            return this.parseIfStatement(node);
          case 66:
            return this.parseReturnStatement(node);
          case 67:
            return this.parseSwitchStatement(node);
          case 68:
            return this.parseThrowStatement(node);
          case 69:
            return this.parseTryStatement(node);
          case 93:
            if (this.isAwaitUsing()) {
              if (!this.allowsUsing()) {
                this.raise(Errors.UnexpectedUsingDeclaration, node);
              } else if (!allowDeclaration) {
                this.raise(Errors.UnexpectedLexicalDeclaration, node);
              } else if (!this.recordAwaitIfAllowed()) {
                this.raise(Errors.AwaitUsingNotInAsyncContext, node);
              }
              this.next();
              return this.parseVarStatement(node, "await using");
            }
            break;
          case 106:
            if (this.state.containsEsc || !this.hasInLineFollowingBindingIdentifierOrBrace()) {
              break;
            }
            if (!this.allowsUsing()) {
              this.raise(Errors.UnexpectedUsingDeclaration, this.state.startLoc);
            } else if (!allowDeclaration) {
              this.raise(Errors.UnexpectedLexicalDeclaration, this.state.startLoc);
            }
            return this.parseVarStatement(node, "using");
          case 97: {
            if (this.state.containsEsc) {
              break;
            }
            const next = this.nextTokenStart();
            const nextCh = this.codePointAtPos(next);
            if (nextCh !== 91) {
              if (!allowDeclaration && this.hasFollowingLineBreak()) break;
              if (!this.chStartsBindingIdentifier(nextCh, next) && nextCh !== 123) {
                break;
              }
              if (this.isReservedWordOnNewLineAfterLet(next)) break;
            }
          }
          case 71: {
            if (!allowDeclaration) {
              this.raise(Errors.UnexpectedLexicalDeclaration, this.state.startLoc);
            }
          }
          case 70: {
            const kind = this.state.value;
            return this.parseVarStatement(node, kind);
          }
          case 88:
            return this.parseWhileStatement(node);
          case 72:
            return this.parseWithStatement(node);
          case 2:
            return this.parseBlock();
          case 9:
            return this.parseEmptyStatement(node);
          case 79: {
            const nextTokenCharCode = this.lookaheadCharCode();
            if (nextTokenCharCode === 40 || nextTokenCharCode === 46) {
              break;
            }
          }
          case 78: {
            if (!(this.optionFlags & 8) && !topLevel) {
              this.raise(Errors.UnexpectedImportExport, this.state.startLoc);
            }
            this.next();
            let result;
            if (startType === 79) {
              result = this.parseImport(node);
            } else {
              result = this.parseExport(node, decorators);
            }
            this.assertModuleNodeAllowed(result);
            return result;
          }
          default: {
            if (this.isAsyncFunction()) {
              if (!allowDeclaration) {
                this.raise(Errors.AsyncFunctionInSingleStatementContext, this.state.startLoc);
              }
              this.next();
              return this.parseFunctionStatement(node, true, flags);
            }
          }
        }
        const maybeName = this.state.value;
        if (startType === 89 && this.lookahead().type === 10) {
          const label = this.parseIdentifier(true);
          this.next();
          return this.parseLabeledStatement(node, maybeName, label, flags);
        }
        const expr = this.parseExpression();
        if (tokenIsIdentifier(startType) && expr.type === "Identifier" && this.eat(10)) {
          return this.parseLabeledStatement(node, maybeName, expr, flags);
        } else {
          return this.parseExpressionStatement(node, expr, flags);
        }
      }
      assertModuleNodeAllowed(node) {
        if (!(this.optionFlags & 8) && !this.inModule) {
          this.raise(Errors.ImportOutsideModule, node);
        }
      }
      maybeTakeDecorators(maybeDecorators, classNode, exportNode) {
        if (maybeDecorators) {
          if (classNode.decorators?.length) {
            this.raise(Errors.DecoratorsBeforeAfterExport, classNode.decorators[0]);
            classNode.decorators.unshift(...maybeDecorators);
          } else {
            classNode.decorators = maybeDecorators;
          }
          this.resetStartLocationFromNode(classNode, maybeDecorators[0]);
          if (exportNode) this.resetStartLocationFromNode(exportNode, classNode);
        }
        return classNode;
      }
      canHaveLeadingDecorator() {
        return this.match(76);
      }
      parseDecorators(allowExport) {
        const decorators = [];
        do {
          decorators.push(this.parseDecorator());
        } while (this.match(22));
        if (this.match(78)) {
          if (!allowExport) {
            this.unexpected();
          }
        } else if (!this.canHaveLeadingDecorator()) {
          throw this.raise(Errors.UnexpectedLeadingDecorator, this.state.startLoc);
        }
        return decorators;
      }
      parseDecorator() {
        this.expectOnePlugin(["decorators", "decorators-legacy"]);
        const node = this.startNode();
        this.next();
        if (this.hasPlugin("decorators")) {
          const startLoc = this.state.startLoc;
          let expr;
          if (this.match(6)) {
            const startLoc2 = this.state.startLoc;
            this.next();
            expr = this.parseExpression();
            this.expect(7);
            expr = this.wrapParenthesis(startLoc2, expr);
            const paramsStartLoc = this.state.startLoc;
            node.expression = this.parseMaybeDecoratorArguments(expr, startLoc2);
            if (node.expression !== expr) {
              this.raise(Errors.DecoratorArgumentsOutsideParentheses, paramsStartLoc);
            }
          } else {
            expr = this.parseIdentifier(false);
            while (this.eat(12)) {
              const node2 = this.startNodeAt(startLoc);
              node2.object = expr;
              if (this.match(137)) {
                this.classScope.usePrivateName(this.state.value, this.state.startLoc);
                node2.property = this.parsePrivateName();
              } else {
                node2.property = this.parseIdentifier(true);
              }
              node2.computed = false;
              expr = this.finishNode(node2, "MemberExpression");
            }
            node.expression = this.parseMaybeDecoratorArguments(expr, startLoc);
          }
        } else {
          this.state.canStartArrow = false;
          node.expression = this.parseExprSubscripts();
        }
        return this.finishNode(node, "Decorator");
      }
      parseMaybeDecoratorArguments(expr, startLoc) {
        if (this.eat(6)) {
          const node = this.startNodeAt(startLoc);
          node.callee = expr;
          node.arguments = this.parseCallExpressionArguments();
          this.toReferencedList(node.arguments);
          return this.finishNode(node, "CallExpression");
        }
        return expr;
      }
      parseBreakContinueStatement(node, isBreak) {
        this.next();
        if (this.isLineTerminator()) {
          node.label = null;
        } else {
          node.label = this.parseIdentifier(this.match(89));
          this.semicolon();
        }
        this.verifyBreakContinue(node, isBreak);
        return this.finishNode(node, isBreak ? "BreakStatement" : "ContinueStatement");
      }
      verifyBreakContinue(node, isBreak) {
        let i;
        for (i = 0; i < this.state.labels.length; ++i) {
          const lab = this.state.labels[i];
          if (node.label == null || lab.name === node.label.name) {
            if (lab.kind != null && (isBreak || lab.kind === 1)) {
              break;
            }
            if (node.label && isBreak) break;
          }
        }
        if (i === this.state.labels.length) {
          const type = isBreak ? "BreakStatement" : "ContinueStatement";
          this.raise(Errors.IllegalBreakContinue, node, {
            type
          });
        }
      }
      parseDebuggerStatement(node) {
        this.next();
        this.semicolon();
        return this.finishNode(node, "DebuggerStatement");
      }
      parseHeaderExpression() {
        this.expect(6);
        const val = this.parseExpression();
        this.expect(7);
        return val;
      }
      parseDoWhileStatement(node) {
        this.next();
        this.state.labels.push(loopLabel);
        node.body = this.parseStatement();
        this.state.labels.pop();
        this.expect(88);
        node.test = this.parseHeaderExpression();
        this.eat(9);
        return this.finishNode(node, "DoWhileStatement");
      }
      parseForStatement(node) {
        this.next();
        this.state.labels.push(loopLabel);
        let awaitAt = null;
        if (this.isContextual(93) && this.recordAwaitIfAllowed()) {
          awaitAt = this.state.startLoc;
          this.next();
        }
        this.scope.enter(0);
        this.expect(6);
        if (this.match(9)) {
          if (awaitAt !== null) {
            this.unexpected(awaitAt);
          }
          return this.parseFor(node, null);
        }
        const startsWithLet = this.isContextual(97);
        {
          const startsWithAwaitUsing = this.isAwaitUsing();
          const starsWithUsingDeclaration = startsWithAwaitUsing || this.isForUsing();
          const isLetOrUsing = startsWithLet && this.hasFollowingBindingAtom() || starsWithUsingDeclaration;
          if (this.match(70) || this.match(71) || isLetOrUsing) {
            const initNode = this.startNode();
            let kind;
            if (startsWithAwaitUsing) {
              kind = "await using";
              if (!this.recordAwaitIfAllowed()) {
                this.raise(Errors.AwaitUsingNotInAsyncContext, this.state.startLoc);
              }
              this.next();
            } else {
              kind = this.state.value;
            }
            this.next();
            this.parseVar(initNode, true, kind);
            const init2 = this.finishNode(initNode, "VariableDeclaration");
            const isForIn = this.match(54);
            if (isForIn && starsWithUsingDeclaration) {
              this.raise(Errors.ForInUsing, init2);
            }
            if ((isForIn || this.isContextual(99)) && init2.declarations.length === 1) {
              return this.parseForX(node, init2, awaitAt);
            }
            if (awaitAt !== null) {
              this.unexpected(awaitAt);
            }
            return this.parseFor(node, init2);
          }
        }
        const startsWithAsync = this.isContextual(92);
        const refExpressionErrors = new ExpressionErrors();
        const init = this.parseExpression(true, refExpressionErrors);
        const isForOf = this.isContextual(99);
        if (isForOf) {
          if (startsWithLet) {
            this.raise(Errors.ForOfLet, init);
          }
          if (awaitAt === null && startsWithAsync && init.type === "Identifier") {
            this.raise(Errors.ForOfAsync, init);
          }
        }
        if (isForOf || this.match(54)) {
          this.checkDestructuringPrivate(refExpressionErrors);
          this.toAssignable(init, true);
          const type = isForOf ? "ForOfStatement" : "ForInStatement";
          this.checkLVal(init, {
            type
          });
          return this.parseForX(node, init, awaitAt);
        } else {
          this.checkExpressionErrors(refExpressionErrors, true);
        }
        if (awaitAt !== null) {
          this.unexpected(awaitAt);
        }
        return this.parseFor(node, init);
      }
      parseFunctionStatement(node, isAsync, statementFlags) {
        this.next();
        let flags = 1 | (isAsync ? 8 : 0);
        if (!(statementFlags & 2) && statementFlags & 4) {
          flags |= 16;
          if (!(statementFlags & 8)) {
            flags |= 2;
          }
        }
        return this.parseFunction(node, flags);
      }
      parseIfStatement(node) {
        this.next();
        node.test = this.parseHeaderExpression();
        node.consequent = this.parseStatementOrSloppyAnnexBFunctionDeclaration();
        node.alternate = this.eat(62) ? this.parseStatementOrSloppyAnnexBFunctionDeclaration() : null;
        return this.finishNode(node, "IfStatement");
      }
      parseReturnStatement(node) {
        if (!this.prodParam.hasReturn) {
          this.raise(Errors.IllegalReturn, this.state.startLoc);
        }
        this.next();
        if (this.isLineTerminator()) {
          node.argument = null;
        } else {
          node.argument = this.parseExpression();
          this.semicolon();
        }
        return this.finishNode(node, "ReturnStatement");
      }
      parseSwitchStatement(node) {
        this.next();
        node.discriminant = this.parseHeaderExpression();
        const cases = node.cases = [];
        this.expect(2);
        this.state.labels.push(switchLabel);
        this.scope.enter(256);
        let cur;
        for (let sawDefault; !this.match(4); ) {
          if (this.match(57) || this.match(61)) {
            const isCase = this.match(57);
            if (cur) this.finishNode(cur, "SwitchCase");
            cases.push(cur = this.startNode());
            cur.consequent = [];
            this.next();
            if (isCase) {
              cur.test = this.parseExpression();
            } else {
              if (sawDefault) {
                this.raise(Errors.MultipleDefaultsInSwitch, this.state.lastTokStartLoc);
              }
              sawDefault = true;
              cur.test = null;
            }
            this.expect(10);
          } else {
            if (cur) {
              cur.consequent.push(this.parseStatementListItem());
            } else {
              this.unexpected();
            }
          }
        }
        this.scope.exit();
        if (cur) this.finishNode(cur, "SwitchCase");
        this.next();
        this.state.labels.pop();
        return this.finishNode(node, "SwitchStatement");
      }
      parseThrowStatement(node) {
        this.next();
        if (this.hasPrecedingLineBreak()) {
          this.raise(Errors.NewlineAfterThrow, this.state.lastTokEndLoc);
        }
        node.argument = this.parseExpression();
        this.semicolon();
        return this.finishNode(node, "ThrowStatement");
      }
      parseCatchClauseParam() {
        const param = this.parseBindingAtom();
        this.scope.enter(this.options.annexB && param.type === "Identifier" ? 8 : 0);
        this.checkLVal(param, {
          type: "CatchClause"
        }, 9);
        return param;
      }
      parseTryStatement(node) {
        this.next();
        node.block = this.parseBlock();
        node.handler = null;
        if (this.match(58)) {
          const clause = this.startNode();
          this.next();
          if (this.match(6)) {
            this.expect(6);
            clause.param = this.parseCatchClauseParam();
            this.expect(7);
          } else {
            clause.param = null;
            this.scope.enter(0);
          }
          clause.body = this.parseBlock(false, false);
          this.scope.exit();
          node.handler = this.finishNode(clause, "CatchClause");
        }
        node.finalizer = this.eat(63) ? this.parseBlock() : null;
        if (!node.handler && !node.finalizer) {
          this.raise(Errors.NoCatchOrFinally, node);
        }
        return this.finishNode(node, "TryStatement");
      }
      parseVarStatement(node, kind, allowMissingInitializer = false) {
        this.next();
        this.parseVar(node, false, kind, allowMissingInitializer);
        this.semicolon();
        return this.finishNode(node, "VariableDeclaration");
      }
      parseWhileStatement(node) {
        this.next();
        node.test = this.parseHeaderExpression();
        this.state.labels.push(loopLabel);
        node.body = this.parseStatement();
        this.state.labels.pop();
        return this.finishNode(node, "WhileStatement");
      }
      parseWithStatement(node) {
        if (this.state.strict) {
          this.raise(Errors.StrictWith, this.state.startLoc);
        }
        this.next();
        node.object = this.parseHeaderExpression();
        node.body = this.parseStatement();
        return this.finishNode(node, "WithStatement");
      }
      parseEmptyStatement(node) {
        this.next();
        return this.finishNode(node, "EmptyStatement");
      }
      parseLabeledStatement(node, maybeName, expr, flags) {
        for (const label of this.state.labels) {
          if (label.name === maybeName) {
            this.raise(Errors.LabelRedeclaration, expr, {
              labelName: maybeName
            });
          }
        }
        const kind = tokenIsLoop(this.state.type) ? 1 : this.match(67) ? 2 : null;
        for (let i = this.state.labels.length - 1; i >= 0; i--) {
          const label = this.state.labels[i];
          if (label.statementStart === node.start) {
            label.statementStart = this.sourceToOffsetPos(this.state.start);
            label.kind = kind;
          } else {
            break;
          }
        }
        this.state.labels.push({
          name: maybeName,
          kind,
          statementStart: this.sourceToOffsetPos(this.state.start)
        });
        node.body = flags & 8 ? this.parseStatementOrSloppyAnnexBFunctionDeclaration(true) : this.parseStatement();
        this.state.labels.pop();
        node.label = expr;
        return this.finishNode(node, "LabeledStatement");
      }
      parseExpressionStatement(node, expr, _flags) {
        node.expression = expr;
        this.semicolon();
        return this.finishNode(node, "ExpressionStatement");
      }
      parseBlock(allowDirectives = false, createNewLexicalScope = true, afterBlockParse) {
        const node = this.startNode();
        if (allowDirectives) {
          this.state.strictErrors.clear();
        }
        this.expect(2);
        if (createNewLexicalScope) {
          this.scope.enter(0);
        }
        this.parseBlockBody(node, allowDirectives, false, 4, afterBlockParse);
        if (createNewLexicalScope) {
          this.scope.exit();
        }
        return this.finishNode(node, "BlockStatement");
      }
      isValidDirective(stmt) {
        return stmt.type === "ExpressionStatement" && stmt.expression.type === "StringLiteral" && !stmt.expression.extra.parenthesized;
      }
      parseBlockBody(node, allowDirectives, topLevel, end, afterBlockParse) {
        const body = node.body = [];
        const directives = node.directives = [];
        this.parseBlockOrModuleBlockBody(body, allowDirectives ? directives : void 0, topLevel, end, afterBlockParse);
      }
      parseBlockOrModuleBlockBody(body, directives, topLevel, end, afterBlockParse) {
        const oldStrict = this.state.strict;
        let hasStrictModeDirective = false;
        let parsedNonDirective = false;
        while (!this.match(end)) {
          const stmt = topLevel ? this.parseModuleItem() : this.parseStatementListItem();
          if (directives && !parsedNonDirective) {
            if (this.isValidDirective(stmt)) {
              const directive = this.stmtToDirective(stmt);
              directives.push(directive);
              if (!hasStrictModeDirective && directive.value.value === "use strict") {
                hasStrictModeDirective = true;
                this.setStrict(true);
              }
              continue;
            }
            parsedNonDirective = true;
            this.state.strictErrors.clear();
          }
          body.push(stmt);
        }
        afterBlockParse?.call(this, hasStrictModeDirective);
        if (!oldStrict) {
          this.setStrict(false);
        }
        this.next();
      }
      parseFor(node, init) {
        node.init = init;
        this.semicolon(false);
        node.test = this.match(9) ? null : this.parseExpression();
        this.semicolon(false);
        node.update = this.match(7) ? null : this.parseExpression();
        this.expect(7);
        node.body = this.parseStatement();
        this.scope.exit();
        this.state.labels.pop();
        return this.finishNode(node, "ForStatement");
      }
      parseForX(node, init, awaitAt) {
        const isForIn = this.match(54);
        this.next();
        if (isForIn) {
          if (awaitAt !== null) this.unexpected(awaitAt);
        } else {
          node.await = awaitAt !== null;
        }
        if (init.type === "VariableDeclaration" && init.declarations[0].init != null && (!isForIn || !this.options.annexB || this.state.strict || init.kind !== "var" || init.declarations[0].id.type !== "Identifier")) {
          this.raise(Errors.ForInOfLoopInitializer, init, {
            type: isForIn ? "ForInStatement" : "ForOfStatement"
          });
        }
        if (init.type === "AssignmentPattern") {
          this.raise(Errors.InvalidLhs, init, {
            ancestor: {
              type: "ForStatement"
            }
          });
        }
        node.left = init;
        node.right = isForIn ? this.parseExpression() : this.parseMaybeAssignAllowIn();
        this.expect(7);
        node.body = this.parseStatement();
        this.scope.exit();
        this.state.labels.pop();
        return this.finishNode(node, isForIn ? "ForInStatement" : "ForOfStatement");
      }
      parseVar(node, isFor, kind, allowMissingInitializer = false) {
        const declarations = node.declarations = [];
        node.kind = kind;
        for (; ; ) {
          const decl = this.startNode();
          this.parseVarId(decl, kind);
          decl.init = !this.eat(25) ? null : isFor ? this.parseMaybeAssignDisallowIn() : this.parseMaybeAssignAllowIn();
          if (decl.init === null && !allowMissingInitializer && !(isFor && declarations.length === 0 && (this.match(54) || this.isContextual(99)))) {
            if (decl.id.type !== "Identifier") {
              this.raise(Errors.DeclarationMissingInitializer, this.state.lastTokEndLoc, {
                kind: "destructuring"
              });
            } else if (kind === "const" || kind === "using" || kind === "await using") {
              this.raise(Errors.DeclarationMissingInitializer, this.state.lastTokEndLoc, {
                kind
              });
            }
          }
          declarations.push(this.finishNode(decl, "VariableDeclarator"));
          if (!this.eat(8)) break;
        }
        return node;
      }
      parseVarId(decl, kind) {
        const id = this.parseBindingAtom();
        if (kind === "using" || kind === "await using") {
          if (id.type === "ArrayPattern" || id.type === "ObjectPattern") {
            this.raise(Errors.UsingDeclarationHasBindingPattern, id);
          }
        } else {
          if (id.type === "VoidPattern") {
            this.raise(Errors.UnexpectedVoidPattern, id);
          }
        }
        this.checkLVal(id, {
          type: "VariableDeclarator"
        }, kind === "var" ? 5 : 8201);
        decl.id = id;
      }
      parseAsyncFunctionExpression(node) {
        return this.parseFunction(node, 8);
      }
      parseFunction(node, flags = 0) {
        const isDeclaration = !!(flags & 1);
        const requireId = isDeclaration && !(flags & 4);
        const isAsync = !!(flags & 8);
        this.initFunction(node, isAsync);
        if (this.match(51)) {
          if (flags & 16) {
            this.raise(Errors.GeneratorInSingleStatementContext, this.state.startLoc);
          }
          this.next();
          node.generator = true;
        }
        if (isDeclaration) {
          node.id = this.parseFunctionId(requireId);
        }
        this.scope.enter(514);
        this.prodParam.enter(functionFlags(isAsync, node.generator));
        if (!isDeclaration && tokenIsIdentifier(this.state.type)) {
          this.expressionScope.enter(sharedExpressionScope);
          node.id = this.parseFunctionId();
          this.expressionScope.exit();
        }
        this.parseFunctionParams(node, false);
        this.parseFunctionBodyAndFinish(node, isDeclaration ? "FunctionDeclaration" : "FunctionExpression");
        this.prodParam.exit();
        this.scope.exit();
        if (isDeclaration && !(flags & 2)) {
          this.registerFunctionStatementId(node);
        }
        return node;
      }
      parseFunctionId(requireId) {
        return requireId || tokenIsIdentifier(this.state.type) ? this.parseIdentifier() : null;
      }
      parseFunctionParams(node, isConstructor) {
        this.expect(6);
        this.expressionScope.enter(parameterDeclarationScope);
        node.params = this.parseBindingList(7, 41, 2 | (isConstructor ? 4 : 0));
        this.expressionScope.exit();
      }
      registerFunctionStatementId(node) {
        if (!node.id) return;
        this.scope.declareName(node.id.name, !this.options.annexB || this.state.strict || node.generator || node.async ? this.scope.treatFunctionsAsVar ? 5 : 8201 : 17, node.id.start);
      }
      parseClass(node, isStatement, optionalId) {
        this.next();
        const oldStrict = this.state.strict;
        this.state.strict = true;
        this.parseClassId(node, isStatement, optionalId);
        this.parseClassSuper(node);
        node.body = this.parseClassBody(!!node.superClass, oldStrict);
        return this.finishNode(node, isStatement ? "ClassDeclaration" : "ClassExpression");
      }
      isClassProperty() {
        return this.match(25) || this.match(9) || this.match(4) || this.match(22) && this.hasPrecedingLineBreak();
      }
      isClassMethod() {
        return this.match(6);
      }
      nameIsConstructor(key) {
        return key.type === "Identifier" && key.name === "constructor" || key.type === "StringLiteral" && key.value === "constructor";
      }
      isNonstaticConstructor(method) {
        return !method.computed && !method.static && this.nameIsConstructor(method.key);
      }
      parseClassBody(hadSuperClass, oldStrict) {
        this.classScope.enter();
        const state = {
          hadConstructor: false,
          hadSuperClass
        };
        let decorators = [];
        const classBody = this.startNode();
        classBody.body = [];
        this.expect(2);
        while (!this.match(4)) {
          if (this.eat(9)) {
            if (decorators.length > 0) {
              throw this.raise(Errors.DecoratorSemicolon, this.state.lastTokEndLoc);
            }
            continue;
          }
          if (this.match(22)) {
            decorators.push(this.parseDecorator());
            continue;
          }
          const member = this.startNode();
          if (decorators.length) {
            member.decorators = decorators;
            this.resetStartLocationFromNode(member, decorators[0]);
            decorators = [];
          }
          this.parseClassMember(classBody, member, state);
        }
        this.state.strict = oldStrict;
        this.next();
        if (decorators.length) {
          throw this.raise(Errors.TrailingDecorator, this.state.startLoc);
        }
        this.classScope.exit();
        return this.finishNode(classBody, "ClassBody");
      }
      parseClassMemberFromModifier(classBody, member) {
        const key = this.parseIdentifier(true);
        if (this.isClassMethod()) {
          const method = member;
          method.kind = "method";
          method.computed = false;
          method.key = key;
          method.static = false;
          this.pushClassMethod(classBody, method, false, false, false, false);
          return true;
        } else if (this.isClassProperty()) {
          const prop = member;
          prop.computed = false;
          prop.key = key;
          prop.static = false;
          classBody.body.push(this.parseClassProperty(prop));
          return true;
        }
        this.resetPreviousNodeTrailingComments(key);
        return false;
      }
      parseClassMember(classBody, member, state) {
        const isStatic = this.isContextual(103);
        if (isStatic) {
          if (this.parseClassMemberFromModifier(classBody, member)) {
            return;
          }
          if (this.eat(2)) {
            this.parseClassStaticBlock(classBody, member);
            return;
          }
        }
        this.parseClassMemberWithIsStatic(classBody, member, state, isStatic);
      }
      parseClassMemberWithIsStatic(classBody, member, state, isStatic) {
        const publicMethod = member;
        const privateMethod = member;
        const publicProp = member;
        const privateProp = member;
        const accessorProp = member;
        const method = publicMethod;
        const publicMember = publicMethod;
        member.static = isStatic;
        this.parsePropertyNamePrefixOperator(member);
        if (this.eat(51)) {
          method.kind = "method";
          const isPrivateName = this.match(137);
          this.parseClassElementName(method);
          this.parsePostMemberNameModifiers(method);
          if (isPrivateName) {
            this.pushClassPrivateMethod(classBody, privateMethod, true, false);
            return;
          }
          if (this.isNonstaticConstructor(publicMethod)) {
            this.raise(Errors.ConstructorIsGenerator, publicMethod.key);
          }
          this.pushClassMethod(classBody, publicMethod, true, false, false, false);
          return;
        }
        const isContextual = !this.state.containsEsc && tokenIsIdentifier(this.state.type);
        const key = this.parseClassElementName(member);
        const maybeContextualKw = isContextual ? key.name : null;
        const isPrivate = this.isPrivateName(key);
        const maybeQuestionTokenStartLoc = this.state.startLoc;
        this.parsePostMemberNameModifiers(publicMember);
        if (this.isClassMethod()) {
          method.kind = "method";
          if (isPrivate) {
            this.pushClassPrivateMethod(classBody, privateMethod, false, false);
            return;
          }
          const isConstructor = this.isNonstaticConstructor(publicMethod);
          let allowsDirectSuper = false;
          if (isConstructor) {
            publicMethod.kind = "constructor";
            if (publicMethod.decorators && publicMethod.decorators.length > 0) {
              this.raise(Errors.DecoratorConstructor, member);
            }
            if (state.hadConstructor && !this.hasPlugin("typescript")) {
              this.raise(Errors.DuplicateConstructor, key);
            }
            if (isConstructor && this.hasPlugin("typescript") && member.override) {
              this.raise(Errors.OverrideOnConstructor, key);
            }
            state.hadConstructor = true;
            allowsDirectSuper = state.hadSuperClass;
          }
          this.pushClassMethod(classBody, publicMethod, false, false, isConstructor, allowsDirectSuper);
        } else if (this.isClassProperty()) {
          if (isPrivate) {
            this.pushClassPrivateProperty(classBody, privateProp);
          } else {
            this.pushClassProperty(classBody, publicProp);
          }
        } else if (maybeContextualKw === "async" && !this.isLineTerminator()) {
          this.resetPreviousNodeTrailingComments(key);
          const isGenerator = this.eat(51);
          if (publicMember.optional) {
            this.unexpected(maybeQuestionTokenStartLoc);
          }
          method.kind = "method";
          const isPrivate2 = this.match(137);
          this.parseClassElementName(method);
          this.parsePostMemberNameModifiers(publicMember);
          if (isPrivate2) {
            this.pushClassPrivateMethod(classBody, privateMethod, isGenerator, true);
          } else {
            if (this.isNonstaticConstructor(publicMethod)) {
              this.raise(Errors.ConstructorIsAsync, publicMethod.key);
            }
            this.pushClassMethod(classBody, publicMethod, isGenerator, true, false, false);
          }
        } else if ((maybeContextualKw === "get" || maybeContextualKw === "set") && !(this.match(51) && this.isLineTerminator())) {
          this.resetPreviousNodeTrailingComments(key);
          method.kind = maybeContextualKw;
          const isPrivate2 = this.match(137);
          this.parseClassElementName(publicMethod);
          if (isPrivate2) {
            this.pushClassPrivateMethod(classBody, privateMethod, false, false);
          } else {
            if (this.isNonstaticConstructor(publicMethod)) {
              this.raise(Errors.ConstructorIsAccessor, publicMethod.key);
            }
            this.pushClassMethod(classBody, publicMethod, false, false, false, false);
          }
          this.checkGetterSetterParams(publicMethod);
        } else if (maybeContextualKw === "accessor" && !this.isLineTerminator()) {
          this.expectPlugin("decoratorAutoAccessors");
          this.resetPreviousNodeTrailingComments(key);
          const isPrivate2 = this.match(137);
          this.parseClassElementName(publicProp);
          this.pushClassAccessorProperty(classBody, accessorProp, isPrivate2);
        } else if (this.isLineTerminator()) {
          if (isPrivate) {
            this.pushClassPrivateProperty(classBody, privateProp);
          } else {
            this.pushClassProperty(classBody, publicProp);
          }
        } else {
          this.unexpected();
        }
      }
      parseClassElementName(member) {
        const {
          type,
          value: value2
        } = this.state;
        if ((type === 131 || type === 133) && member.static && value2 === "prototype") {
          this.raise(Errors.StaticPrototype, this.state.startLoc);
        }
        if (type === 137) {
          if (value2 === "constructor") {
            this.raise(Errors.ConstructorClassPrivateField, this.state.startLoc);
          }
          const key = this.parsePrivateName();
          member.key = key;
          return key;
        }
        this.parsePropertyName(member);
        return member.key;
      }
      parseClassStaticBlock(classBody, member) {
        this.scope.enter(576 | 128 | 16);
        const oldLabels = this.state.labels;
        this.state.labels = [];
        this.prodParam.enter(0);
        const body = member.body = [];
        this.parseBlockOrModuleBlockBody(body, void 0, false, 4);
        this.prodParam.exit();
        this.scope.exit();
        this.state.labels = oldLabels;
        classBody.body.push(this.finishNode(member, "StaticBlock"));
        if (member.decorators?.length) {
          this.raise(Errors.DecoratorStaticBlock, member);
        }
      }
      pushClassProperty(classBody, prop) {
        if (!prop.computed && this.nameIsConstructor(prop.key)) {
          this.raise(Errors.ConstructorClassField, prop.key);
        }
        classBody.body.push(this.parseClassProperty(prop));
      }
      pushClassPrivateProperty(classBody, prop) {
        const node = this.parseClassPrivateProperty(prop);
        classBody.body.push(node);
        this.classScope.declarePrivateName(this.getPrivateNameSV(node.key), 0, node.key.start);
      }
      pushClassAccessorProperty(classBody, prop, isPrivate) {
        if (!isPrivate && !prop.computed && this.nameIsConstructor(prop.key)) {
          this.raise(Errors.ConstructorClassField, prop.key);
        }
        const node = this.parseClassAccessorProperty(prop);
        classBody.body.push(node);
        if (isPrivate) {
          this.classScope.declarePrivateName(this.getPrivateNameSV(node.key), 0, node.key.start);
        }
      }
      pushClassMethod(classBody, method, isGenerator, isAsync, isConstructor, allowsDirectSuper) {
        classBody.body.push(this.parseMethod(method, isGenerator, isAsync, isConstructor, allowsDirectSuper, "ClassMethod", true));
      }
      pushClassPrivateMethod(classBody, method, isGenerator, isAsync) {
        const node = this.parseMethod(method, isGenerator, isAsync, false, false, "ClassPrivateMethod", true);
        classBody.body.push(node);
        const kind = node.kind === "get" ? node.static ? 6 : 2 : node.kind === "set" ? node.static ? 5 : 1 : 0;
        this.declareClassPrivateMethodInScope(node, kind);
      }
      declareClassPrivateMethodInScope(node, kind) {
        this.classScope.declarePrivateName(this.getPrivateNameSV(node.key), kind, node.key.start);
      }
      parsePostMemberNameModifiers(methodOrProp) {
      }
      parseClassPrivateProperty(node) {
        this.parseInitializer(node);
        this.semicolon();
        return this.finishNode(node, "ClassPrivateProperty");
      }
      parseClassProperty(node) {
        this.parseInitializer(node);
        this.semicolon();
        return this.finishNode(node, "ClassProperty");
      }
      parseClassAccessorProperty(node) {
        this.parseInitializer(node);
        this.semicolon();
        return this.finishNode(node, "ClassAccessorProperty");
      }
      parseInitializer(node) {
        this.scope.enter(576 | 16);
        this.expressionScope.enter(sharedExpressionScope);
        this.prodParam.enter(0);
        node.value = this.eat(25) ? this.parseMaybeAssignAllowIn() : null;
        this.expressionScope.exit();
        this.prodParam.exit();
        this.scope.exit();
      }
      parseClassId(node, isStatement, optionalId, bindingType = 8331) {
        if (tokenIsIdentifier(this.state.type)) {
          node.id = this.parseIdentifier();
          this.checkStrictBindReservedWord(node.id, bindingType);
          if (isStatement) {
            this.declareNameFromIdentifier(node.id, bindingType);
          }
        } else {
          if (optionalId || !isStatement) {
            node.id = null;
          } else {
            throw this.raise(Errors.MissingClassName, this.state.startLoc);
          }
        }
      }
      parseClassSuper(node) {
        if (this.eat(77)) {
          this.state.canStartArrow = false;
          node.superClass = this.parseExprSubscripts();
        } else {
          node.superClass = null;
        }
      }
      parseStructDeclaration(node, optionalId) {
        this.next();
        const oldStrict = this.state.strict;
        this.state.strict = true;
        this.parseClassId(node, true, optionalId);
        this.parseClassSuper(node);
        node.body = this.parseStructBody(!!node.superClass, oldStrict);
        return this.finishNode(node, "StructDeclaration");
      }
      parseStructBody(hadSuperClass, oldStrict) {
        this.classScope.enter();
        const state = {
          hadConstructor: false,
          hadSuperClass
        };
        const structBody = this.startNode();
        structBody.body = [];
        this.expect(2);
        while (!this.match(4)) {
          if (this.eat(9)) {
            continue;
          }
          const member = this.startNode();
          this.parseClassMember(structBody, member, state);
        }
        this.state.strict = oldStrict;
        this.next();
        this.classScope.exit();
        return this.finishNode(structBody, "StructBody");
      }
      parseExport(node, decorators) {
        const maybeDefaultIdentifier = this.parseMaybeImportPhase(node, true);
        const hasDefault = this.maybeParseExportDefaultSpecifier(node, maybeDefaultIdentifier);
        const parseAfterDefault = !hasDefault || this.eat(8);
        const hasStar = parseAfterDefault && this.eatExportStar(node);
        const hasNamespace = hasStar && this.maybeParseExportNamespaceSpecifier(node);
        const parseAfterNamespace = parseAfterDefault && !hasNamespace;
        if (hasStar && !hasNamespace) {
          if (hasDefault) this.unexpected();
          if (decorators) {
            throw this.raise(Errors.UnsupportedDecoratorExport, node);
          }
          if (node.phase === "defer") {
            this.raise(Errors.DeferExportInvalidAll, node);
          }
          this.parseExportFrom(node, true);
          this.sawUnambiguousESM = true;
          return this.finishNode(node, "ExportAllDeclaration");
        }
        const hasSpecifiers = parseAfterNamespace && this.maybeParseExportNamedSpecifiers(node);
        const isFromRequired = hasDefault || hasStar || node.phase === "defer" || hasSpecifiers && node.specifiers[0]?.type === "ExportNamespaceSpecifier";
        if (hasDefault && parseAfterDefault && !hasStar && !hasSpecifiers) {
          this.unexpected(null, 2);
        }
        let hasDeclaration;
        if (isFromRequired || hasSpecifiers) {
          hasDeclaration = false;
          if (decorators) {
            throw this.raise(Errors.UnsupportedDecoratorExport, node);
          }
          this.parseExportFrom(node, isFromRequired);
        } else {
          hasDeclaration = this.maybeParseExportDeclaration(node);
        }
        if (isFromRequired || hasSpecifiers || hasDeclaration) {
          const node2 = node;
          this.checkNamedExport(node2, !!node2.source);
          if (node2.declaration?.type === "ClassDeclaration") {
            this.maybeTakeDecorators(decorators, node2.declaration, node2);
          } else if (decorators) {
            throw this.raise(Errors.UnsupportedDecoratorExport, node);
          }
          if (this.hasPlugin("deferredReexports")) node2.phase ??= null;
          this.sawUnambiguousESM = true;
          return this.finishNode(node2, "ExportNamedDeclaration");
        }
        if (this.eat(61)) {
          const node2 = node;
          const decl = this.parseExportDefaultExpression();
          node2.declaration = decl;
          if (decl.type === "ClassDeclaration") {
            this.maybeTakeDecorators(decorators, decl, node2);
          } else if (decorators) {
            throw this.raise(Errors.UnsupportedDecoratorExport, node);
          }
          this.checkDuplicateExports(node, "default");
          if (this.hasPlugin("exportDefaultFrom")) {
            if (decl.type === "Identifier" && decl.name === "from" && decl.end - decl.start === 4 && !decl.extra?.parenthesized) {
              this.raise(Errors.ExportDefaultFromAsIdentifier, decl);
            }
          }
          this.sawUnambiguousESM = true;
          return this.finishNode(node2, "ExportDefaultDeclaration");
        }
        throw this.unexpected(null, 2);
      }
      eatExportStar(_) {
        return this.eat(51);
      }
      maybeParseExportDefaultSpecifier(node, maybeDefaultIdentifier) {
        if (maybeDefaultIdentifier || this.isExportDefaultSpecifier()) {
          this.expectPlugin("exportDefaultFrom", maybeDefaultIdentifier?.start);
          const id = maybeDefaultIdentifier || this.parseIdentifier(true);
          const specifier = this.startNodeAtNode(id);
          specifier.exported = id;
          node.specifiers = [this.finishNode(specifier, "ExportDefaultSpecifier")];
          return true;
        }
        return false;
      }
      maybeParseExportNamespaceSpecifier(node) {
        if (this.isContextual(90)) {
          node.specifiers ??= [];
          const specifier = this.startNodeAt(this.state.lastTokStartLoc);
          this.next();
          specifier.exported = this.parseModuleExportName();
          node.specifiers.push(this.finishNode(specifier, "ExportNamespaceSpecifier"));
          return true;
        }
        return false;
      }
      maybeParseExportNamedSpecifiers(node) {
        if (this.match(2)) {
          const node2 = node;
          if (!node2.specifiers) node2.specifiers = [];
          const isTypeExport = node2.exportKind === "type";
          const startLoc = this.state.startLoc;
          this.setLoc(startLoc);
          const specifiers = this.parseExportSpecifiers(isTypeExport);
          if (this.isContextual(90) && !this.hasPrecedingLineBreak()) {
            this.expectPlugin("namespaceImportFilter");
            const specifier = this.startNodeAt(startLoc);
            specifier.exportsFilter = this.toNamespaceExportsFilter(specifiers);
            this.next();
            specifier.exported = this.parseModuleExportName();
            node2.specifiers.push(this.finishNode(specifier, "ExportNamespaceSpecifier"));
          } else {
            node2.specifiers.push(...specifiers);
          }
          node2.source = null;
          node2.attributes = [];
          node2.declaration = null;
          return true;
        }
        return false;
      }
      maybeParseExportDeclaration(node) {
        if (this.shouldParseExportDeclaration()) {
          node.specifiers = [];
          node.source = null;
          node.attributes = [];
          node.declaration = this.parseExportDeclaration(node);
          return true;
        }
        return false;
      }
      isAsyncFunction() {
        if (!this.isContextual(92)) return false;
        const next = this.nextTokenInLineStart();
        return this.isUnparsedContextual(next, "function");
      }
      parseExportDefaultExpression() {
        const expr = this.startNode();
        if (this.match(64)) {
          this.next();
          return this.parseFunction(expr, 1 | 4);
        } else if (this.isAsyncFunction()) {
          this.next();
          this.next();
          return this.parseFunction(expr, 1 | 4 | 8);
        }
        if (this.match(76)) {
          return this.parseClass(expr, true, true);
        }
        if (this.isContextual(104)) {
          const next = this.nextTokenInLineStart();
          const nextCh = this.codePointAtPos(next);
          if (nextCh === 123 || this.chStartsBindingIdentifier(nextCh, next)) {
            this.expectPlugin("structs");
            return this.parseStructDeclaration(expr, true);
          }
        }
        if (this.match(22)) {
          return this.parseClass(this.maybeTakeDecorators(this.parseDecorators(false), this.startNode()), true, true);
        }
        if (this.match(71) || this.match(70) || this.isLet() && !this.isReservedWordOnNewLineAfterLet(this.nextTokenStart()) || this.isUsing() || this.isAwaitUsing()) {
          throw this.raise(Errors.UnsupportedDefaultExport, this.state.startLoc);
        }
        const res = this.parseMaybeAssignAllowIn();
        this.semicolon();
        return res;
      }
      parseExportDeclaration(node) {
        if (this.match(76)) {
          const node2 = this.parseClass(this.startNode(), true, false);
          return node2;
        }
        if (this.isContextual(104) && this.nextTokenIsIdentifierOnSameLine()) {
          this.expectPlugin("structs");
          const node2 = this.parseStructDeclaration(this.startNode(), false);
          return node2;
        }
        if (this.isContextual(97)) {
          return this.parseVarStatement(this.startNode(), "let");
        }
        return this.parseStatementListItem();
      }
      isExportDefaultSpecifier() {
        const {
          type
        } = this.state;
        if (tokenIsIdentifier(type)) {
          if (type === 92 && !this.state.containsEsc || type === 97) {
            return false;
          }
          if ((type === 129 || type === 128 || type === 104) && !this.state.containsEsc) {
            const next2 = this.nextTokenStart();
            const nextChar = this.input.charCodeAt(next2);
            if (nextChar === 123 || this.chStartsBindingIdentifier(nextChar, next2) && !this.isUnparsedContextual(next2, "from")) {
              if (type !== 104) {
                this.expectOnePlugin(["flow", "typescript"]);
              }
              return false;
            }
          }
        } else if (!this.match(61)) {
          return false;
        }
        const next = this.nextTokenStart();
        const hasFrom = this.isUnparsedContextual(next, "from");
        if (this.input.charCodeAt(next) === 44 || tokenIsIdentifier(this.state.type) && hasFrom) {
          return true;
        }
        if (this.match(61) && hasFrom) {
          const nextAfterFrom = this.input.charCodeAt(this.hasPlugin("exportDefaultFrom") ? this.nextTokenStartSince(next + 4) : this.nextTokenInLineStartSince(next + 4));
          return nextAfterFrom === 34 || nextAfterFrom === 39;
        }
        return false;
      }
      parseExportFrom(node, expect) {
        if (this.eatContextual(95)) {
          node.source = this.parseImportSource();
          this.maybeParseImportAttributes(node);
        } else if (expect) {
          this.unexpected(null, 95);
        }
        this.semicolon();
      }
      shouldParseExportDeclaration() {
        const {
          type
        } = this.state;
        if (type === 22) {
          this.expectOnePlugin(["decorators", "decorators-legacy"]);
          if (this.hasPlugin("decorators")) {
            return true;
          }
        }
        if (this.isUsing()) {
          this.raise(Errors.UsingDeclarationExport, this.state.startLoc);
          return true;
        }
        if (this.isAwaitUsing()) {
          this.raise(Errors.UsingDeclarationExport, this.state.startLoc);
          return true;
        }
        return type === 70 || type === 71 || type === 64 || type === 76 || this.isLet() || this.isAsyncFunction() || this.isContextual(104) && this.nextTokenIsIdentifierOnSameLine();
      }
      checkNamedExport(node, isFrom) {
        if (node.specifiers?.length) {
          for (const specifier of node.specifiers) {
            const {
              exported
            } = specifier;
            const exportName = exported.type === "Identifier" ? exported.name : exported.value;
            this.checkDuplicateExports(specifier, exportName);
            if (!isFrom && specifier.type === "ExportSpecifier") {
              const {
                local
              } = specifier;
              if (local.type !== "Identifier") {
                this.raise(Errors.ExportBindingIsString, specifier, {
                  localName: local.value,
                  exportName,
                  typeModifierIn: node.exportKind === "type" ? "declaration" : specifier.exportKind === "type" ? "specifier" : void 0
                });
              } else {
                this.checkReservedWord(local.name, local.start, true, false);
                this.scope.checkLocalExport(local);
              }
            }
          }
        } else if (node.declaration) {
          const decl = node.declaration;
          if (decl.type === "FunctionDeclaration" || decl.type === "ClassDeclaration" || decl.type === "StructDeclaration") {
            const {
              id
            } = decl;
            if (!id) throw new Error("Assertion failure");
            this.checkDuplicateExports(node, id.name);
          } else if (decl.type === "VariableDeclaration") {
            for (const declaration of decl.declarations) {
              this.checkDeclaration(declaration.id);
            }
          }
        }
      }
      checkDeclaration(node) {
        if (node.type === "Identifier") {
          this.checkDuplicateExports(node, node.name);
        } else if (node.type === "ObjectPattern") {
          for (const prop of node.properties) {
            this.checkDeclaration(prop);
          }
        } else if (node.type === "ArrayPattern") {
          for (const elem of node.elements) {
            if (elem) {
              this.checkDeclaration(elem);
            }
          }
        } else if (node.type === "ObjectProperty") {
          this.checkDeclaration(node.value);
        } else if (node.type === "RestElement") {
          this.checkDeclaration(node.argument);
        } else if (node.type === "AssignmentPattern") {
          this.checkDeclaration(node.left);
        }
      }
      checkDuplicateExports(node, exportName) {
        if (this.exportedIdentifiers.has(exportName)) {
          if (exportName === "default") {
            this.raise(Errors.DuplicateDefaultExport, node);
          } else {
            this.raise(Errors.DuplicateExport, node, {
              exportName
            });
          }
        }
        this.exportedIdentifiers.add(exportName);
      }
      parseExportSpecifiers(isInTypeExport) {
        const nodes = [];
        let first = true;
        this.expect(2);
        while (!this.eat(4)) {
          if (first) {
            first = false;
          } else {
            this.expect(8);
            if (this.eat(4)) break;
          }
          const isMaybeTypeOnly = this.isContextual(129);
          const isString = this.match(133);
          const node = this.startNode();
          node.local = this.parseModuleExportName();
          nodes.push(this.parseExportSpecifier(node, isString, isInTypeExport, isMaybeTypeOnly));
        }
        return nodes;
      }
      parseExportSpecifier(node, isString, isInTypeExport, isMaybeTypeOnly) {
        if (this.eatContextual(90)) {
          node.exported = this.parseModuleExportName();
        } else if (isString) {
          node.exported = this.cloneStringLiteral(node.local);
        } else if (!node.exported) {
          node.exported = this.cloneIdentifier(node.local);
        }
        return this.finishNode(node, "ExportSpecifier");
      }
      parseModuleExportName() {
        if (this.match(133)) {
          const result = this.parseStringLiteral(this.state.value);
          const surrogate = loneSurrogate.exec(result.value);
          if (surrogate) {
            this.raise(Errors.ModuleExportNameHasLoneSurrogate, result, {
              surrogateCharCode: surrogate[0].charCodeAt(0)
            });
          }
          return result;
        }
        return this.parseIdentifier(true);
      }
      toNamespaceExportsFilter(specifiers) {
        const seen = /* @__PURE__ */ new Set();
        return specifiers.map((specifier) => {
          let name, alias, kind;
          if (specifier.type === "ImportSpecifier") {
            ({
              imported: name,
              local: alias,
              importKind: kind
            } = specifier);
          } else {
            ({
              local: name,
              exported: alias,
              exportKind: kind
            } = specifier);
          }
          const nameString = name.type === "Identifier" ? name.name : this.isStringModuleExportName(name) ? name.value : null;
          if (nameString !== null) {
            if (seen.has(nameString)) {
              this.raise(Errors.FilteredNamespaceDuplicateName, name, {
                name: nameString
              });
            }
            seen.add(nameString);
          }
          let invalid = false;
          if (alias.start !== name.start) {
            this.raise(Errors.FilteredNamespaceRename, alias);
            invalid = true;
          }
          if (kind === "type" || kind === "typeof") {
            this.raise(Errors.FilteredNamespaceTypeModifier, specifier);
            invalid = true;
          }
          if (invalid) {
            return specifier;
          }
          this.replaceNodeInPendingComments(specifier, name);
          return name;
        });
      }
      checkImportPhase(node) {
        if (node.phase == null) {
          return;
        }
        const {
          specifiers
        } = node;
        const singleBindingType = specifiers.length === 1 ? specifiers[0].type : null;
        if (node.phase === "source") {
          if (singleBindingType !== "ImportDefaultSpecifier") {
            this.raise(Errors.SourcePhaseImportRequiresDefault, node);
          }
        } else if (node.phase === "defer") {
          if (singleBindingType !== "ImportNamespaceSpecifier") {
            this.raise(Errors.DeferImportRequiresNamespace, node);
          }
        }
      }
      isPotentialImportPhase(isExport) {
        if (isExport) {
          if (!this.isContextual(94)) return false;
          const ch = this.lookaheadCharCode();
          return ch === 123 || ch === 42;
        }
        return this.isContextual(102) || this.isContextual(94);
      }
      applyImportPhase(node, isExport, phase, loc) {
        if (isExport) {
          if (phase === "defer") {
            this.expectPlugin("deferredReexports", loc);
            node.phase = "defer";
          }
          return;
        }
        if (phase === "source") {
          this.expectPlugin("sourcePhaseImports", loc);
          node.phase = "source";
        } else if (phase === "defer") {
          this.expectPlugin("deferredImportEvaluation", loc);
          node.phase = "defer";
        } else if (this.hasPlugin("sourcePhaseImports") || this.hasPlugin("deferredImportEvaluation")) {
          node.phase = null;
        }
      }
      parseMaybeImportPhase(node, isExport) {
        if (!this.isPotentialImportPhase(isExport)) {
          this.applyImportPhase(node, isExport, null);
          return null;
        }
        const phaseIdentifier = this.startNode();
        const phaseIdentifierName = this.parseIdentifierName(true);
        const {
          type
        } = this.state;
        const isImportPhase = tokenIsKeywordOrIdentifier(type) ? type !== 95 || this.lookaheadCharCode() === 102 : type !== 8;
        if (isImportPhase) {
          this.applyImportPhase(node, isExport, phaseIdentifierName, phaseIdentifier.start);
          return null;
        } else {
          this.applyImportPhase(node, isExport, null);
          return this.createIdentifier(phaseIdentifier, phaseIdentifierName);
        }
      }
      isPrecedingIdImportPhase(phase) {
        const {
          type
        } = this.state;
        return tokenIsIdentifier(type) ? type !== 95 || this.lookaheadCharCode() === 102 : type !== 8;
      }
      parseImport(node) {
        if (this.match(133)) {
          return this.parseImportSourceAndAttributes(node);
        }
        return this.parseImportSpecifiersAndAfter(node, this.parseMaybeImportPhase(node, false));
      }
      parseImportSpecifiersAndAfter(node, maybeDefaultIdentifier) {
        node.specifiers = [];
        const hasDefault = this.maybeParseDefaultImportSpecifier(node, maybeDefaultIdentifier);
        const parseNext = !hasDefault || this.eat(8);
        const hasStar = parseNext && this.maybeParseStarImportSpecifier(node);
        if (parseNext && !hasStar) this.parseNamedOrFilteredImportSpecifiers(node);
        this.expectContextual(95);
        return this.parseImportSourceAndAttributes(node);
      }
      parseImportSourceAndAttributes(node) {
        node.specifiers ??= [];
        node.source = this.parseImportSource();
        this.maybeParseImportAttributes(node);
        this.checkImportPhase(node);
        this.semicolon();
        this.sawUnambiguousESM = true;
        return this.finishNode(node, "ImportDeclaration");
      }
      parseImportSource() {
        if (!this.match(133)) this.unexpected();
        return this.parseExprAtom();
      }
      parseImportSpecifierLocal(node, specifier, type) {
        specifier.local = this.parseIdentifier();
        node.specifiers.push(this.finishImportSpecifier(specifier, type));
      }
      finishImportSpecifier(specifier, type) {
        this.checkLVal(specifier.local, {
          type
        }, 8201);
        return this.finishNode(specifier, type);
      }
      parseImportAttributes() {
        this.expect(2);
        const attrs = [];
        const attrNames = /* @__PURE__ */ new Set();
        do {
          if (this.match(4)) {
            break;
          }
          const node = this.startNode();
          const keyName = this.state.value;
          if (attrNames.has(keyName)) {
            this.raise(Errors.ModuleAttributesWithDuplicateKeys, this.state.startLoc, {
              key: keyName
            });
          }
          attrNames.add(keyName);
          if (this.match(133)) {
            node.key = this.parseStringLiteral(keyName);
          } else {
            node.key = this.parseIdentifier(true);
          }
          this.expect(10);
          if (!this.match(133)) {
            throw this.raise(Errors.ModuleAttributeInvalidValue, this.state.startLoc);
          }
          node.value = this.parseStringLiteral(this.state.value);
          attrs.push(this.finishNode(node, "ImportAttribute"));
        } while (this.eat(8));
        this.expect(4);
        return attrs;
      }
      maybeParseImportAttributes(node) {
        let attributes;
        if (this.match(72)) {
          if (this.hasPrecedingLineBreak() && this.lookaheadCharCode() === 40) {
            return;
          }
          this.next();
          attributes = this.parseImportAttributes();
        } else {
          attributes = [];
        }
        node.attributes = attributes;
      }
      maybeParseDefaultImportSpecifier(node, maybeDefaultIdentifier) {
        if (maybeDefaultIdentifier) {
          const specifier = this.startNodeAtNode(maybeDefaultIdentifier);
          specifier.local = maybeDefaultIdentifier;
          node.specifiers.push(this.finishImportSpecifier(specifier, "ImportDefaultSpecifier"));
          return true;
        } else if (tokenIsKeywordOrIdentifier(this.state.type)) {
          this.parseImportSpecifierLocal(node, this.startNode(), "ImportDefaultSpecifier");
          return true;
        }
        return false;
      }
      maybeParseStarImportSpecifier(node) {
        if (this.match(51)) {
          const specifier = this.startNode();
          this.next();
          this.expectContextual(90);
          this.parseImportSpecifierLocal(node, specifier, "ImportNamespaceSpecifier");
          return true;
        }
        return false;
      }
      parseNamedOrFilteredImportSpecifiers(node) {
        const startLoc = this.state.startLoc;
        this.setLoc(startLoc);
        const specifiersStart = node.specifiers.length;
        this.parseNamedImportSpecifiers(node);
        if (this.isContextual(90)) {
          this.expectPlugin("namespaceImportFilter");
          const specifier = this.startNodeAt(startLoc);
          specifier.exportsFilter = this.toNamespaceExportsFilter(node.specifiers.splice(specifiersStart));
          this.next();
          this.parseImportSpecifierLocal(node, specifier, "ImportNamespaceSpecifier");
          return;
        }
        const isInTypeOnlyImport = node.importKind === "type" || node.importKind === "typeof";
        for (let i = specifiersStart; i < node.specifiers.length; i++) {
          this.checkImportSpecifier(node.specifiers[i], isInTypeOnlyImport);
        }
      }
      parseNamedImportSpecifiers(node) {
        let first = true;
        this.expect(2);
        while (!this.eat(4)) {
          if (first) {
            first = false;
          } else {
            if (this.eat(10)) {
              throw this.raise(Errors.DestructureNamedImport, this.state.startLoc);
            }
            this.expect(8);
            if (this.eat(4)) break;
          }
          const specifier = this.startNode();
          const importedIsString = this.match(133);
          const isMaybeTypeOnly = this.isContextual(129);
          specifier.imported = this.parseModuleExportName();
          const importSpecifier = this.parseImportSpecifier(specifier, importedIsString, node.importKind === "type" || node.importKind === "typeof", isMaybeTypeOnly);
          node.specifiers.push(importSpecifier);
        }
      }
      parseImportSpecifier(specifier, importedIsString, isInTypeOnlyImport, isMaybeTypeOnly) {
        if (this.eatContextual(90)) {
          specifier.local = this.parseIdentifier();
        } else {
          specifier.local ??= this.cloneIdentifier(specifier.imported);
        }
        return this.finishNode(specifier, "ImportSpecifier");
      }
      checkImportSpecifier(specifier, isInTypeOnlyImport, bindingType = 8201, checkReservedWord = true) {
        const {
          imported,
          local
        } = specifier;
        if (this.isStringModuleExportName(local)) {
          throw this.raise(Errors.ImportBindingIsString, specifier, {
            importName: imported.value
          });
        }
        if (checkReservedWord && local.start === imported.start) {
          this.checkReservedWord(local.name, local.start, true, true);
        }
        this.checkLVal(local, {
          type: "ImportSpecifier"
        }, bindingType);
      }
      isStringModuleExportName(node) {
        return node.type === "StringLiteral" || node.type === "Literal";
      }
      isThisParam(param) {
        return param.type === "Identifier" && param.name === "this";
      }
    };
    keywordAndTSRelationalOperator = /in(?:stanceof)?|as|satisfies/y;
    TSErrorTemplates = {
      AbstractMethodHasImplementation: ({
        methodName
      }) => `Method '${methodName}' cannot have an implementation because it is marked abstract.`,
      AbstractPropertyHasInitializer: ({
        propertyName
      }) => `Property '${propertyName}' cannot have an initializer because it is marked abstract.`,
      AccessorCannotBeOptional: "An 'accessor' property cannot be declared optional.",
      AccessorCannotDeclareThisParameter: "'get' and 'set' accessors cannot declare 'this' parameters.",
      AccessorCannotHaveTypeParameters: "An accessor cannot have type parameters.",
      ClassMethodHasDeclare: "Class methods cannot have the 'declare' modifier.",
      ClassMethodHasReadonly: "Class methods cannot have the 'readonly' modifier.",
      ConstInitializerMustBeStringOrNumericLiteralOrLiteralEnumReference: "A 'const' initializer in an ambient context must be a string or numeric literal or literal enum reference.",
      ConstructorHasTypeParameters: "Type parameters cannot appear on a constructor declaration.",
      DeclaratorDefiniteAssertionRequiresTypeAnnotation: "Declarations with definite assignment assertions must also have type annotations.",
      DeclaratorDefiniteAssertionWithInitializer: "Declarations with initializers cannot also have definite assignment assertions.",
      DeclareAccessor: ({
        kind
      }) => `'declare' is not allowed in ${kind}ters.`,
      DeclareClassFieldHasInitializer: "Initializers are not allowed in ambient contexts.",
      DeclareFunctionHasImplementation: "An implementation cannot be declared in ambient contexts.",
      DecoratorAbstractMethod: ({
        kind
      }) => `Decorators can't be used with ${kind.startsWith("a") ? "an" : "a"} ${kind}.`,
      DuplicateAccessibilityModifier: ({
        modifier
      }) => `Accessibility modifier already seen: '${modifier}'.`,
      DuplicateModifier: ({
        modifier
      }) => `Duplicate modifier: '${modifier}'.`,
      EmptyHeritageClauseType: ({
        token
      }) => `'${token}' list cannot be empty.`,
      EmptyNamespaceName: "Namespace must be given a name.",
      EmptyTypeArguments: "Type argument list cannot be empty.",
      EmptyTypeParameters: "Type parameter list cannot be empty.",
      ExpectedAmbientAfterExportDeclare: "'export declare' must be followed by an ambient declaration.",
      ExportAssignmentInTSNamespace: "An export assignment cannot be used in a namespace.",
      ExportInTSNamespace: "Export declarations are not permitted in a namespace.",
      ImportAliasHasImportType: "An import alias can not use 'import type'.",
      ImportInTSNamespace: "Import declarations in a namespace cannot reference a module.",
      IncompatibleModifiers: ({
        modifiers
      }) => `'${modifiers[0]}' modifier cannot be used with '${modifiers[1]}' modifier.`,
      IndexSignatureHasAbstract: "Index signatures cannot have the 'abstract' modifier.",
      IndexSignatureHasAccessibility: ({
        modifier
      }) => `Index signatures cannot have an accessibility modifier ('${modifier}').`,
      IndexSignatureHasDeclare: "Index signatures cannot have the 'declare' modifier.",
      IndexSignatureHasOverride: "'override' modifier cannot appear on an index signature.",
      IndexSignatureHasStatic: "Index signatures cannot have the 'static' modifier.",
      InitializerNotAllowedInAmbientContext: "Initializers are not allowed in ambient contexts.",
      InlineModuleDeclarationMustUseString: "`module ... {}` declarations must have a string name. Use `namespace ... {}` instead.",
      InvalidHeritageClauseType: ({
        token
      }) => `'${token}' list can only include identifiers or qualified-names with optional type arguments.`,
      InvalidModifierOnAwaitUsingDeclaration: (modifier) => `'${modifier}' modifier cannot appear on an await using declaration.`,
      InvalidModifierOnTypeMember: ({
        modifier
      }) => `'${modifier}' modifier cannot appear on a type member.`,
      InvalidModifierOnTypeParameter: ({
        modifier
      }) => `'${modifier}' modifier cannot appear on a type parameter.`,
      InvalidModifierOnTypeParameterPositions: ({
        modifier
      }) => `'${modifier}' modifier can only appear on a type parameter of a class, interface or type alias.`,
      InvalidModifierOnUsingDeclaration: (modifier) => `'${modifier}' modifier cannot appear on a using declaration.`,
      InvalidModifiersOrder: ({
        orderedModifiers
      }) => `'${orderedModifiers[0]}' modifier must precede '${orderedModifiers[1]}' modifier.`,
      InvalidNamespaceName: (value2) => `Namespace name cannot be '${value2}'.`,
      InvalidPropertyAccessAfterInstantiationExpression: "Invalid property access after an instantiation expression. You can either wrap the instantiation expression in parentheses, or delete the type arguments.",
      InvalidTupleMemberLabel: "Tuple members must be labeled with a simple identifier.",
      MissingInterfaceName: "'interface' declarations must be followed by an identifier.",
      NamespaceExportInTSNamespace: "Global module exports may only appear at top level.",
      NonAbstractClassHasAbstractMethod: "Abstract methods can only appear within an abstract class.",
      NonClassMethodPropertyHasAbstractModifier: "'abstract' modifier can only appear on a class, method, or property declaration.",
      OptionalTypeBeforeRequired: "A required element cannot follow an optional element.",
      OverrideNotInSubClass: "This member cannot have an 'override' modifier because its containing class does not extend another class.",
      PatternIsOptional: "A binding pattern parameter cannot be optional in an implementation signature.",
      PrivateElementHasAbstract: "Private elements cannot have the 'abstract' modifier.",
      PrivateElementHasAccessibility: ({
        modifier
      }) => `Private elements cannot have an accessibility modifier ('${modifier}').`,
      ReadonlyForMethodSignature: "'readonly' modifier can only appear on a property declaration or index signature.",
      ReservedArrowTypeParam: "This syntax is reserved in files with the .mts or .cts extension. Add a trailing comma, as in `<T,>() => ...`.",
      ReservedTypeAssertion: "This syntax is reserved in files with the .mts or .cts extension. Use an `as` expression instead.",
      SetAccessorCannotHaveOptionalParameter: "A 'set' accessor cannot have an optional parameter.",
      SetAccessorCannotHaveRestParameter: "A 'set' accessor cannot have rest parameter.",
      SetAccessorCannotHaveReturnType: "A 'set' accessor cannot have a return type annotation.",
      SingleTypeParameterWithoutTrailingComma: ({
        typeParameterName
      }) => `Single type parameter ${typeParameterName} should have a trailing comma. Example usage: <${typeParameterName},>.`,
      StaticBlockCannotHaveModifier: "Static class blocks cannot have any modifier.",
      TupleOptionalAfterType: "A labeled tuple optional element must be declared using a question mark after the name and before the colon (`name?: type`), rather than after the type (`name: type?`).",
      TypeAnnotationAfterAssign: "Type annotations must come before default assignments, e.g. instead of `age = 25: number` use `age: number = 25`.",
      TypeImportCannotSpecifyDefaultAndNamed: "A type-only import can specify a default import or named bindings, but not both.",
      TypeModifierIsUsedInTypeExports: "The 'type' modifier cannot be used on a named export when 'export type' is used on its export statement.",
      TypeModifierIsUsedInTypeImports: "The 'type' modifier cannot be used on a named import when 'import type' is used on its import statement.",
      UnexpectedParameterInitializer: "A parameter initializer is only allowed in a function or constructor implementation.",
      UnexpectedParameterModifier: "A parameter property is only allowed in a constructor implementation.",
      UnexpectedReadonly: "'readonly' type modifier is only permitted on array and tuple literal types.",
      UnexpectedTypeAnnotation: "Did not expect a type annotation here.",
      UnexpectedTypeCastInParameter: "Unexpected type cast in parameter position.",
      UnexpectedTypeDeclaration: (type) => `'${type}' declarations can only be declared inside a block.`,
      UnsupportedImportTypeArgument: "Argument in a type import must be a string literal.",
      UnsupportedParameterPropertyKind: "A parameter property may not be declared using a binding pattern.",
      UnsupportedSignatureParameterKind: ({
        type
      }) => `Name in a signature must be an Identifier, ObjectPattern or ArrayPattern, instead got ${type}.`,
      UsingDeclarationInAmbientContext: (kind) => `'${kind}' declarations are not allowed in ambient contexts.`
    };
    TSErrors = ParseErrorEnum`typescript`(TSErrorTemplates);
    ClassMemberModifiers = buildModifiersMap(["declare", "private", "public", "protected", "override", "abstract", "readonly", "static"], ["in", "out"]);
    IndexSignatureModifiers = buildModifiersMap(["readonly"], ["declare", "abstract", "private", "protected", "public", "static", "override"]);
    BindingElementModifiers = buildModifiersMap(["public", "private", "protected", "override", "readonly"]);
    AccessModifiers = buildModifiersMap(["private", "public", "protected"]);
    typescript = (superClass) => class TypeScriptParserMixin extends superClass {
      getScopeHandler() {
        return TypeScriptScopeHandler;
      }
      tsIsIdentifier() {
        return tokenIsIdentifier(this.state.type);
      }
      tsTokenCanFollowModifier() {
        return this.match(0) || this.match(2) || this.match(51) || this.match(17) || this.match(137) || this.isLiteralPropertyName();
      }
      tsNextTokenOnSameLineAndCanFollowModifier() {
        this.next();
        if (this.hasPrecedingLineBreak()) {
          return false;
        }
        return this.tsTokenCanFollowModifier();
      }
      tsNextTokenCanFollowModifier() {
        if (this.match(103)) {
          this.next();
          return this.tsTokenCanFollowModifier();
        }
        return this.tsNextTokenOnSameLineAndCanFollowModifier();
      }
      tsParseModifier(modifiers, stopOnStartOfClassStaticBlock, hasSeenStaticModifier) {
        if (!tokenIsIdentifier(this.state.type) && this.state.type !== 54 && this.state.type !== 71) {
          return void 0;
        }
        const modifier = this.state.value;
        if (modifiers.has(modifier)) {
          if (hasSeenStaticModifier && this.match(103)) {
            return void 0;
          }
          if (stopOnStartOfClassStaticBlock && this.tsIsStartOfStaticBlocks()) {
            return void 0;
          }
          const escapedKeywordLoc = this.state.containsEsc && !tokenIsIdentifier(this.state.type) ? this.state.startLoc : null;
          if (escapedKeywordLoc) this.state.containsEsc = false;
          if (this.tsTryParse(this.tsNextTokenCanFollowModifier.bind(this))) {
            if (escapedKeywordLoc) {
              this.raise(Errors.InvalidEscapedReservedWord, escapedKeywordLoc, {
                reservedWord: modifier
              });
            }
            return modifier;
          }
          if (escapedKeywordLoc) this.state.containsEsc = true;
        }
        return void 0;
      }
      tsParseModifiers(modifiers, errorTemplate = TSErrors.InvalidModifierOnTypeMember, modified, stopOnStartOfClassStaticBlock = false) {
        const enforceOrder = (loc, modifier, before, after) => {
          if (modifier === before && modified[after]) {
            this.raise(TSErrors.InvalidModifiersOrder, loc, {
              orderedModifiers: [before, after]
            });
          }
        };
        const incompatible = (loc, modifier, mod1, mod2) => {
          if (modified[mod1] && modifier === mod2 || modified[mod2] && modifier === mod1) {
            this.raise(TSErrors.IncompatibleModifiers, loc, {
              modifiers: [mod1, mod2]
            });
          }
        };
        for (; ; ) {
          const {
            startLoc
          } = this.state;
          const modifier = this.tsParseModifier(modifiers, stopOnStartOfClassStaticBlock, modified.static);
          if (!modifier) break;
          if (tsIsAccessModifier(modifier)) {
            if (modified.accessibility) {
              this.raise(TSErrors.DuplicateAccessibilityModifier, startLoc, {
                modifier
              });
            } else {
              enforceOrder(startLoc, modifier, modifier, "override");
              enforceOrder(startLoc, modifier, modifier, "static");
              enforceOrder(startLoc, modifier, modifier, "readonly");
              modified.accessibility = modifier;
            }
          } else if (tsIsVarianceAnnotations(modifier)) {
            if (modified[modifier]) {
              this.raise(TSErrors.DuplicateModifier, startLoc, {
                modifier
              });
            }
            modified[modifier] = true;
            enforceOrder(startLoc, modifier, "in", "out");
          } else {
            if (Object.hasOwn(modified, modifier)) {
              this.raise(TSErrors.DuplicateModifier, startLoc, {
                modifier
              });
            } else {
              enforceOrder(startLoc, modifier, "static", "readonly");
              enforceOrder(startLoc, modifier, "static", "override");
              enforceOrder(startLoc, modifier, "override", "readonly");
              enforceOrder(startLoc, modifier, "abstract", "override");
              incompatible(startLoc, modifier, "declare", "override");
              incompatible(startLoc, modifier, "static", "abstract");
            }
            modified[modifier] = true;
          }
          if (!modifiers.get(modifier)) {
            this.raise(errorTemplate, startLoc, {
              modifier
            });
          }
        }
      }
      tsIsListTerminator(kind) {
        switch (kind) {
          case "EnumMembers":
          case "TypeMembers":
            return this.match(4);
          case "HeritageClauseElement":
            return this.match(2);
          case "TupleElementTypes":
            return this.match(1);
          case "TypeParametersOrArguments":
            return this.match(44);
        }
      }
      tsParseList(kind, parseElement) {
        const result = [];
        while (!this.tsIsListTerminator(kind)) {
          result.push(parseElement());
        }
        return result;
      }
      tsParseDelimitedList(kind, parseElement, refTrailingCommaPos) {
        return nonNull(this.tsParseDelimitedListWorker(kind, parseElement, true, refTrailingCommaPos));
      }
      tsParseDelimitedListWorker(kind, parseElement, expectSuccess, refTrailingCommaPos) {
        const result = [];
        let trailingCommaPos = -1;
        for (; ; ) {
          if (this.tsIsListTerminator(kind)) {
            break;
          }
          trailingCommaPos = -1;
          const element = parseElement();
          if (element == null) {
            return void 0;
          }
          result.push(element);
          if (this.eat(8)) {
            trailingCommaPos = this.state.lastTokStartLoc.index;
            continue;
          }
          if (this.tsIsListTerminator(kind)) {
            break;
          }
          if (expectSuccess) {
            this.expect(8);
          }
          return void 0;
        }
        if (refTrailingCommaPos) {
          refTrailingCommaPos.value = trailingCommaPos;
        }
        return result;
      }
      tsParseBracketedList(kind, parseElement, bracket, skipFirstToken, refTrailingCommaPos) {
        if (!skipFirstToken) {
          if (bracket) {
            this.expect(0);
          } else {
            this.expect(43);
          }
        }
        const result = this.tsParseDelimitedList(kind, parseElement, refTrailingCommaPos);
        if (bracket) {
          this.expect(1);
        } else {
          this.expect(44);
        }
        return result;
      }
      tsParseImportType() {
        const node = this.startNode();
        this.expect(79);
        this.expect(6);
        if (!this.match(133)) {
          this.raise(TSErrors.UnsupportedImportTypeArgument, this.state.startLoc);
          node.source = this.tsParseNonConditionalType();
        } else {
          node.source = this.parseStringLiteral(this.state.value);
        }
        if (this.eat(8)) {
          node.options = this.tsParseImportTypeOptions();
        } else {
          node.options = null;
        }
        this.expect(7);
        if (this.eat(12)) {
          node.qualifier = this.tsParseEntityName(1 | 2);
        }
        if (this.match(43)) {
          node.typeArguments = this.tsParseTypeArguments();
        }
        return this.finishNode(node, "TSImportType");
      }
      tsParseImportTypeOptions() {
        const node = this.startNode();
        this.expect(2);
        const withProperty = this.startNode();
        if (this.isContextual(72)) {
          withProperty.method = false;
          withProperty.key = this.parseIdentifier(true);
          withProperty.computed = false;
          withProperty.shorthand = false;
        } else {
          this.unexpected(null, 72);
        }
        this.expect(10);
        withProperty.value = this.tsParseImportTypeWithPropertyValue();
        node.properties = [this.finishObjectProperty(withProperty)];
        this.eat(8);
        this.expect(4);
        return this.finishNode(node, "ObjectExpression");
      }
      tsParseImportTypeWithPropertyValue() {
        const node = this.startNode();
        const properties = [];
        this.expect(2);
        while (!this.match(4)) {
          const type = this.state.type;
          if (tokenIsIdentifier(type) || type === 133) {
            properties.push(super.parsePropertyDefinition(null));
          } else {
            this.unexpected();
          }
          this.eat(8);
        }
        node.properties = properties;
        this.next();
        return this.finishNode(node, "ObjectExpression");
      }
      tsParseEntityName(flags) {
        let entity;
        if (flags & 1 && this.match(74)) {
          if (flags & 2) {
            entity = this.parseIdentifier(true);
          } else {
            const node = this.startNode();
            this.next();
            entity = this.finishNode(node, "ThisExpression");
          }
        } else {
          entity = this.parseIdentifier(!!(flags & 1));
        }
        while (this.eat(12)) {
          const node = this.startNodeAtNode(entity);
          node.left = entity;
          node.right = this.parseIdentifier(!!(flags & 1));
          entity = this.finishNode(node, "TSQualifiedName");
        }
        return entity;
      }
      tsParseTypeReference() {
        const node = this.startNode();
        node.typeName = this.tsParseEntityName(1);
        if (!this.hasPrecedingLineBreak() && this.match(43)) {
          node.typeArguments = this.tsParseTypeArguments();
        }
        return this.finishNode(node, "TSTypeReference");
      }
      tsParseThisTypePredicate(lhs) {
        this.next();
        const node = this.startNodeAtNode(lhs);
        node.parameterName = lhs;
        node.typeAnnotation = this.tsParseTypeAnnotation(false);
        node.asserts = false;
        return this.finishNode(node, "TSTypePredicate");
      }
      tsParseThisTypeNode() {
        const node = this.startNode();
        this.next();
        return this.finishNode(node, "TSThisType");
      }
      tsParseTypeQuery() {
        const node = this.startNode();
        this.expect(83);
        if (this.match(79)) {
          node.exprName = this.tsParseImportType();
        } else {
          node.exprName = this.tsParseEntityName(1);
        }
        if (!this.hasPrecedingLineBreak() && this.match(43)) {
          node.typeArguments = this.tsParseTypeArguments();
        }
        return this.finishNode(node, "TSTypeQuery");
      }
      tsParseInOutModifiers = this.tsParseModifiers.bind(this, buildModifiersMap(["in", "out"], ["const", "public", "private", "protected", "readonly", "declare", "abstract", "override"]), TSErrors.InvalidModifierOnTypeParameter);
      tsParseConstModifier = this.tsParseModifiers.bind(this, buildModifiersMap(["const"], ["in", "out"]), TSErrors.InvalidModifierOnTypeParameterPositions);
      tsParseInOutConstModifiers = this.tsParseModifiers.bind(this, buildModifiersMap(["in", "out", "const"], ["public", "private", "protected", "readonly", "declare", "abstract", "override"]), TSErrors.InvalidModifierOnTypeParameter);
      tsParseTypeParameter(parseModifiers) {
        const node = this.startNode();
        parseModifiers(node);
        node.name = this.tsParseTypeParameterName();
        node.constraint = this.tsEatThenParseType(77);
        node.default = this.tsEatThenParseType(25);
        return this.finishNode(node, "TSTypeParameter");
      }
      tsTryParseTypeParameters(parseModifiers) {
        if (this.match(43)) {
          return this.tsParseTypeParameters(parseModifiers);
        }
      }
      tsParseTypeParameters(parseModifiers) {
        const node = this.startNode();
        if (this.match(43) || this.match(141)) {
          this.next();
        } else {
          this.unexpected();
        }
        const refTrailingCommaPos = {
          value: -1
        };
        node.params = this.tsParseBracketedList("TypeParametersOrArguments", this.tsParseTypeParameter.bind(this, parseModifiers), false, true, refTrailingCommaPos);
        if (node.params.length === 0) {
          this.raise(TSErrors.EmptyTypeParameters, node);
        }
        if (refTrailingCommaPos.value !== -1) {
          this.addExtra(node, "trailingComma", refTrailingCommaPos.value);
        }
        return this.finishNode(node, "TSTypeParameterDeclaration");
      }
      tsFillSignature(returnToken, signature) {
        const returnTokenRequired = returnToken === 15;
        const paramsKey = "params";
        const returnTypeKey = "returnType";
        signature.typeParameters = this.tsTryParseTypeParameters(this.tsParseConstModifier);
        this.expect(6);
        signature[paramsKey] = this.tsParseBindingListForSignature();
        if (returnTokenRequired) {
          signature[returnTypeKey] = this.tsParseTypeOrTypePredicateAnnotation(returnToken);
        } else if (this.match(returnToken)) {
          signature[returnTypeKey] = this.tsParseTypeOrTypePredicateAnnotation(returnToken);
        }
      }
      tsParseBindingListForSignature() {
        const list = super.parseBindingList(7, 41, 2);
        for (const pattern of list) {
          const {
            type
          } = pattern;
          if (type === "AssignmentPattern" || type === "TSParameterProperty") {
            this.raise(TSErrors.UnsupportedSignatureParameterKind, pattern, {
              type
            });
          }
        }
        return list;
      }
      tsParseTypeMemberSemicolon() {
        if (!this.eat(8) && !this.isLineTerminator()) {
          this.expect(9);
        }
      }
      tsParseSignatureMember(kind, node) {
        this.tsFillSignature(10, node);
        this.tsParseTypeMemberSemicolon();
        return this.finishNode(node, kind);
      }
      tsIsUnambiguouslyIndexSignature() {
        this.next();
        if (tokenIsIdentifier(this.state.type)) {
          this.next();
          return this.match(10);
        }
        return false;
      }
      tsTryParseIndexSignature(node) {
        if (!(this.match(0) && this.tsLookAhead(this.tsIsUnambiguouslyIndexSignature.bind(this)))) {
          return;
        }
        this.expect(0);
        const id = this.parseIdentifier();
        id.typeAnnotation = this.tsParseTypeAnnotation();
        this.resetEndLocation(id);
        this.expect(1);
        node.parameters = [id];
        const type = this.tsTryParseTypeAnnotation();
        if (type) node.typeAnnotation = type;
        this.tsParseTypeMemberSemicolon();
        return this.finishNode(node, "TSIndexSignature");
      }
      tsParsePropertyOrMethodSignature(node, readonly) {
        if (this.eat(13)) node.optional = true;
        if (this.match(6) || this.match(43)) {
          if (readonly) {
            this.raise(TSErrors.ReadonlyForMethodSignature, node);
          }
          const method = node;
          if (method.kind && this.match(43)) {
            this.raise(TSErrors.AccessorCannotHaveTypeParameters, this.state.curPosition());
          }
          this.tsFillSignature(10, method);
          this.tsParseTypeMemberSemicolon();
          if (method.kind === "get") {
            if (method.params.length > 0) {
              this.raise(Errors.BadGetterArity, this.state.curPosition());
              if (this.isThisParam(method.params[0])) {
                this.raise(TSErrors.AccessorCannotDeclareThisParameter, this.state.curPosition());
              }
            }
          } else if (method.kind === "set") {
            if (method.params.length !== 1) {
              this.raise(Errors.BadSetterArity, this.state.curPosition());
            } else {
              const firstParameter = method.params[0];
              if (this.isThisParam(firstParameter)) {
                this.raise(TSErrors.AccessorCannotDeclareThisParameter, this.state.curPosition());
              }
              if (firstParameter.type === "Identifier" && firstParameter.optional) {
                this.raise(TSErrors.SetAccessorCannotHaveOptionalParameter, this.state.curPosition());
              }
              if (firstParameter.type === "RestElement") {
                this.raise(TSErrors.SetAccessorCannotHaveRestParameter, this.state.curPosition());
              }
            }
            if (method.returnType) {
              this.raise(TSErrors.SetAccessorCannotHaveReturnType, method.returnType);
            }
          } else {
            method.kind = "method";
          }
          return this.finishNode(method, "TSMethodSignature");
        } else {
          const property = node;
          if (readonly) property.readonly = true;
          const type = this.tsTryParseTypeAnnotation();
          if (type) property.typeAnnotation = type;
          this.tsParseTypeMemberSemicolon();
          return this.finishNode(property, "TSPropertySignature");
        }
      }
      tsParseTypeMember() {
        const node = this.startNode();
        if (this.match(6) || this.match(43)) {
          return this.tsParseSignatureMember("TSCallSignatureDeclaration", node);
        }
        if (this.match(73)) {
          const id = this.startNode();
          this.next();
          if (this.match(6) || this.match(43)) {
            return this.tsParseSignatureMember("TSConstructSignatureDeclaration", node);
          } else {
            node.key = this.createIdentifier(id, "new");
            return this.tsParsePropertyOrMethodSignature(node, false);
          }
        }
        this.tsParseModifiers(IndexSignatureModifiers, void 0, node);
        const idx = this.tsTryParseIndexSignature(node);
        if (idx) {
          return idx;
        }
        super.parsePropertyName(node);
        if (!node.computed && node.key.type === "Identifier" && (node.key.name === "get" || node.key.name === "set") && this.tsTokenCanFollowModifier()) {
          node.kind = node.key.name;
          super.parsePropertyName(node);
          if (!this.match(6) && !this.match(43)) {
            this.unexpected(null, 6);
          }
        }
        return this.tsParsePropertyOrMethodSignature(node, !!node.readonly);
      }
      tsParseTypeLiteral() {
        const node = this.startNode();
        node.members = this.tsParseObjectTypeMembers();
        return this.finishNode(node, "TSTypeLiteral");
      }
      tsParseObjectTypeMembers() {
        this.expect(2);
        const members = this.tsParseList("TypeMembers", this.tsParseTypeMember.bind(this));
        this.expect(4);
        return members;
      }
      tsIsStartOfMappedType() {
        this.next();
        if (this.eat(49)) {
          return this.isContextual(121);
        }
        if (this.isContextual(121)) {
          this.next();
        }
        if (!this.match(0)) {
          return false;
        }
        this.next();
        if (!this.tsIsIdentifier()) {
          return false;
        }
        this.next();
        return this.match(54);
      }
      tsParseMappedType() {
        const node = this.startNode();
        this.expect(2);
        if (this.match(49)) {
          node.readonly = this.state.value;
          this.next();
          this.expectContextual(121);
        } else if (this.eatContextual(121)) {
          node.readonly = true;
        }
        this.expect(0);
        node.key = this.tsParseTypeParameterName();
        node.constraint = this.tsExpectThenParseType(54);
        node.nameType = this.eatContextual(90) ? this.tsParseType() : null;
        this.expect(1);
        if (this.match(49)) {
          node.optional = this.state.value;
          this.next();
          this.expect(13);
        } else if (this.eat(13)) {
          node.optional = true;
        }
        node.typeAnnotation = this.tsTryParseType();
        this.semicolon();
        this.expect(4);
        return this.finishNode(node, "TSMappedType");
      }
      tsParseTupleType() {
        const node = this.startNode();
        node.elementTypes = this.tsParseBracketedList("TupleElementTypes", this.tsParseTupleElementType.bind(this), true, false);
        let seenOptionalElement = false;
        node.elementTypes.forEach((elementNode) => {
          const {
            type
          } = elementNode;
          if (seenOptionalElement && type !== "TSRestType" && type !== "TSOptionalType" && !(type === "TSNamedTupleMember" && elementNode.optional)) {
            this.raise(TSErrors.OptionalTypeBeforeRequired, elementNode);
          }
          seenOptionalElement ||= type === "TSNamedTupleMember" && elementNode.optional || type === "TSOptionalType";
        });
        return this.finishNode(node, "TSTupleType");
      }
      tsParseTupleElementType() {
        const restStartLoc = this.state.startLoc;
        const rest = this.eat(17);
        const {
          startLoc
        } = this.state;
        let labeled;
        let label;
        let optional;
        let type;
        const isWord = tokenIsKeywordOrIdentifier(this.state.type);
        const chAfterWord = isWord ? this.lookaheadCharCode() : null;
        if (chAfterWord === 58) {
          labeled = true;
          optional = false;
          label = this.parseIdentifier(true);
          this.expect(10);
          type = this.tsParseType();
        } else if (chAfterWord === 63) {
          optional = true;
          const wordName = this.state.value;
          const typeOrLabel = this.tsParseNonArrayType();
          if (this.lookaheadCharCode() === 58) {
            labeled = true;
            label = this.createIdentifier(this.startNodeAt(startLoc), wordName);
            this.expect(13);
            this.expect(10);
            type = this.tsParseType();
          } else {
            labeled = false;
            type = typeOrLabel;
            this.expect(13);
          }
        } else {
          type = this.tsParseType();
          optional = this.eat(13);
          labeled = this.eat(10);
        }
        if (labeled) {
          let labeledNode;
          if (label) {
            labeledNode = this.startNodeAt(startLoc);
            labeledNode.optional = optional;
            labeledNode.label = label;
            labeledNode.elementType = type;
            if (this.eat(13)) {
              labeledNode.optional = true;
              this.raise(TSErrors.TupleOptionalAfterType, this.state.lastTokStartLoc);
            }
          } else {
            labeledNode = this.startNodeAt(startLoc);
            labeledNode.optional = optional;
            this.raise(TSErrors.InvalidTupleMemberLabel, type);
            labeledNode.label = type;
            labeledNode.elementType = this.tsParseType();
          }
          type = this.finishNode(labeledNode, "TSNamedTupleMember");
        } else if (optional) {
          const optionalTypeNode = this.startNodeAt(startLoc);
          optionalTypeNode.typeAnnotation = type;
          type = this.finishNode(optionalTypeNode, "TSOptionalType");
        }
        if (rest) {
          const restNode = this.startNodeAt(restStartLoc);
          restNode.typeAnnotation = type;
          type = this.finishNode(restNode, "TSRestType");
        }
        return type;
      }
      tsParseParenthesizedType() {
        const node = this.startNode();
        this.expect(6);
        node.typeAnnotation = this.tsParseType();
        this.expect(7);
        return this.finishNode(node, "TSParenthesizedType");
      }
      tsParseFunctionOrConstructorType(type, abstract) {
        const node = this.startNode();
        if (type === "TSConstructorType") {
          node.abstract = !!abstract;
          if (abstract) this.next();
          this.next();
        }
        this.tsInAllowConditionalTypesContext(() => this.tsFillSignature(15, node));
        return this.finishNode(node, type);
      }
      tsParseLiteralTypeNode() {
        const node = this.startNode();
        switch (this.state.type) {
          case 134:
          case 135:
          case 133:
          case 81:
          case 82:
            node.literal = super.parseExprAtom();
            break;
          default:
            this.unexpected();
        }
        return this.finishNode(node, "TSLiteralType");
      }
      tsParseTemplateLiteralType() {
        const startLoc = this.state.startLoc;
        let curElt = this.parseTemplateElement(false);
        const quasis = [curElt];
        if (curElt.tail) {
          const node = this.startNodeAt(startLoc);
          const literal2 = this.startNodeAt(startLoc);
          literal2.expressions = [];
          literal2.quasis = quasis;
          node.literal = this.finishNode(literal2, "TemplateLiteral");
          return this.finishNode(node, "TSLiteralType");
        } else {
          const substitutions = [];
          while (!curElt.tail) {
            substitutions.push(this.tsParseType());
            this.readTemplateContinuation();
            quasis.push(curElt = this.parseTemplateElement(false));
          }
          const node = this.startNodeAt(startLoc);
          node.types = substitutions;
          node.quasis = quasis;
          return this.finishNode(node, "TSTemplateLiteralType");
        }
      }
      parseTemplateSubstitution() {
        if (this.state.inType) return this.tsParseType();
        return super.parseTemplateSubstitution();
      }
      tsParseThisTypeOrThisTypePredicate() {
        const thisKeyword = this.tsParseThisTypeNode();
        if (this.isContextual(115) && !this.hasPrecedingLineBreak()) {
          return this.tsParseThisTypePredicate(thisKeyword);
        } else {
          return thisKeyword;
        }
      }
      tsParseNonArrayType() {
        switch (this.state.type) {
          case 133:
          case 134:
          case 135:
          case 81:
          case 82:
            return this.tsParseLiteralTypeNode();
          case 49:
            if (this.state.value === "-") {
              const node = this.startNode();
              const nextToken = this.lookahead();
              if (nextToken.type !== 134 && nextToken.type !== 135) {
                this.unexpected();
              }
              node.literal = this.parseMaybeUnary();
              return this.finishNode(node, "TSLiteralType");
            }
            break;
          case 74:
            return this.tsParseThisTypeOrThisTypePredicate();
          case 83:
            return this.tsParseTypeQuery();
          case 79:
            return this.tsParseImportType();
          case 2:
            return this.tsLookAhead(this.tsIsStartOfMappedType.bind(this)) ? this.tsParseMappedType() : this.tsParseTypeLiteral();
          case 0:
            return this.tsParseTupleType();
          case 6:
            if (!(this.optionFlags & 2048)) {
              const startLoc = this.state.startLoc;
              this.next();
              const type = this.tsParseType();
              this.expect(7);
              this.addExtra(type, "parenthesized", true);
              this.addExtra(type, "parenStart", startLoc.index);
              return type;
            }
            return this.tsParseParenthesizedType();
          case 21:
          case 20:
            return this.tsParseTemplateLiteralType();
          default: {
            const {
              type
            } = this.state;
            if (tokenIsIdentifier(type) || type === 84 || type === 80) {
              const nodeType = type === 84 ? "TSVoidKeyword" : type === 80 ? "TSNullKeyword" : keywordTypeFromName(this.state.value);
              if (nodeType !== void 0 && this.lookaheadCharCode() !== 46) {
                const node = this.startNode();
                this.next();
                return this.finishNode(node, nodeType);
              }
              return this.tsParseTypeReference();
            }
          }
        }
        throw this.unexpected();
      }
      tsParseArrayTypeOrHigher() {
        const {
          startLoc
        } = this.state;
        let type = this.tsParseNonArrayType();
        while (!this.hasPrecedingLineBreak() && this.eat(0)) {
          if (this.match(1)) {
            const node = this.startNodeAt(startLoc);
            node.elementType = type;
            this.expect(1);
            type = this.finishNode(node, "TSArrayType");
          } else {
            const node = this.startNodeAt(startLoc);
            node.objectType = type;
            node.indexType = this.tsParseType();
            this.expect(1);
            type = this.finishNode(node, "TSIndexedAccessType");
          }
        }
        return type;
      }
      tsParseTypeOperator() {
        const node = this.startNode();
        const operator = this.state.value;
        this.next();
        node.operator = operator;
        node.typeAnnotation = this.tsParseTypeOperatorOrHigher();
        if (operator === "readonly") {
          this.tsCheckTypeAnnotationForReadOnly(node);
        }
        return this.finishNode(node, "TSTypeOperator");
      }
      tsCheckTypeAnnotationForReadOnly(node) {
        switch (node.typeAnnotation.type) {
          case "TSTupleType":
          case "TSArrayType":
            return;
          default:
            this.raise(TSErrors.UnexpectedReadonly, node);
        }
      }
      tsParseInferType() {
        const node = this.startNode();
        this.expectContextual(114);
        const typeParameter = this.startNode();
        typeParameter.name = this.tsParseTypeParameterName();
        typeParameter.constraint = this.tsTryParse(() => this.tsParseConstraintForInferType());
        node.typeParameter = this.finishNode(typeParameter, "TSTypeParameter");
        return this.finishNode(node, "TSInferType");
      }
      tsParseConstraintForInferType() {
        if (this.eat(77)) {
          const constraint = this.tsInDisallowConditionalTypesContext(() => this.tsParseType());
          if (this.state.inDisallowConditionalTypesContext || !this.match(13)) {
            return constraint;
          }
        }
      }
      tsParseTypeOperatorOrHigher() {
        const isTypeOperator = tokenIsTSTypeOperator(this.state.type) && !this.state.containsEsc;
        return isTypeOperator ? this.tsParseTypeOperator() : this.isContextual(114) ? this.tsParseInferType() : this.tsInAllowConditionalTypesContext(() => this.tsParseArrayTypeOrHigher());
      }
      tsParseUnionOrIntersectionType(kind, parseConstituentType, operator) {
        const startLoc = this.state.startLoc;
        const hasLeadingOperator = this.eat(operator);
        const first = parseConstituentType();
        if (!hasLeadingOperator && !this.match(operator)) {
          return first;
        }
        const node = this.startNodeAt(startLoc);
        const types2 = [first];
        while (this.eat(operator)) types2.push(parseConstituentType());
        node.types = types2;
        return this.finishNode(node, kind);
      }
      tsParseIntersectionTypeOrHigher() {
        return this.tsParseUnionOrIntersectionType("TSIntersectionType", this.tsParseTypeOperatorOrHigher.bind(this), 41);
      }
      tsParseUnionTypeOrHigher() {
        return this.tsParseUnionOrIntersectionType("TSUnionType", this.tsParseIntersectionTypeOrHigher.bind(this), 39);
      }
      tsIsStartOfFunctionType() {
        if (this.match(43)) {
          return true;
        }
        return this.match(6) && this.tsLookAhead(this.tsIsUnambiguouslyStartOfFunctionType.bind(this));
      }
      tsSkipParameterStart() {
        if (tokenIsIdentifier(this.state.type) || this.match(74)) {
          this.next();
          return true;
        }
        const isObjectPattern = this.match(2);
        if (isObjectPattern || this.match(0)) {
          if (!isObjectPattern) this.next();
          const {
            errors
          } = this.state;
          const previousErrorCount = errors.length;
          const scopeStacksSnapshot = this.snapshotScopeStacks();
          try {
            if (isObjectPattern) {
              this.parseObjectLike(4, true);
            } else {
              super.parseBindingList(1, 93, 1);
            }
            return errors.length === previousErrorCount;
          } catch {
            this.restoreScopeStacks(scopeStacksSnapshot);
            return false;
          }
        }
        return false;
      }
      tsIsUnambiguouslyStartOfFunctionType() {
        this.next();
        if (this.match(7) || this.match(17)) {
          return true;
        }
        if (this.tsSkipParameterStart()) {
          if (this.match(10) || this.match(8) || this.match(13) || this.match(25)) {
            return true;
          }
          if (this.match(7)) {
            this.next();
            if (this.match(15)) {
              return true;
            }
          }
        }
        return false;
      }
      tsParseTypeOrTypePredicateAnnotation(returnToken) {
        return this.tsInType(() => {
          const t = this.startNode();
          this.expect(returnToken);
          const startLoc = this.state.startLoc;
          const asserts = this.match(108) && !!this.tsTryParse(this.tsParseTypePredicateAsserts.bind(this));
          if (asserts && this.match(74)) {
            const node2 = this.startNodeAt(startLoc);
            let thisTypePredicate = this.tsParseThisTypeOrThisTypePredicate();
            if (thisTypePredicate.type === "TSThisType") {
              node2.parameterName = thisTypePredicate;
              node2.asserts = true;
              node2.typeAnnotation = null;
              thisTypePredicate = this.finishNode(node2, "TSTypePredicate");
            } else {
              this.resetStartLocationFromNode(thisTypePredicate, node2);
              thisTypePredicate.asserts = true;
            }
            t.typeAnnotation = thisTypePredicate;
            return this.finishNode(t, "TSTypeAnnotation");
          }
          const typePredicateVariable = this.tsIsIdentifier() && this.tsTryParse(this.tsParseTypePredicatePrefix.bind(this));
          if (!typePredicateVariable) {
            if (!asserts) {
              return this.tsParseTypeAnnotation(false, t);
            }
            const node2 = this.startNodeAt(startLoc);
            node2.parameterName = this.parseIdentifier();
            node2.asserts = asserts;
            node2.typeAnnotation = null;
            t.typeAnnotation = this.finishNode(node2, "TSTypePredicate");
            return this.finishNode(t, "TSTypeAnnotation");
          }
          const node = this.startNodeAt(startLoc);
          const type = this.tsParseTypeAnnotation(false);
          node.parameterName = typePredicateVariable;
          node.typeAnnotation = type;
          node.asserts = asserts;
          t.typeAnnotation = this.finishNode(node, "TSTypePredicate");
          return this.finishNode(t, "TSTypeAnnotation");
        });
      }
      tsTryParseTypeOrTypePredicateAnnotation() {
        if (this.match(10)) {
          return this.tsParseTypeOrTypePredicateAnnotation(10);
        }
      }
      tsTryParseTypeAnnotation() {
        if (this.match(10)) {
          return this.tsParseTypeAnnotation();
        }
      }
      tsTryParseType() {
        return this.tsEatThenParseType(10);
      }
      tsParseTypePredicatePrefix() {
        const id = this.parseIdentifier();
        if (this.isContextual(115) && !this.hasPrecedingLineBreak()) {
          this.next();
          return id;
        }
      }
      tsParseTypePredicateAsserts() {
        if (this.state.type !== 108) {
          return false;
        }
        const containsEsc = this.state.containsEsc;
        this.next();
        if (!tokenIsIdentifier(this.state.type) && !this.match(74)) {
          return false;
        }
        if (containsEsc) {
          this.raise(Errors.InvalidEscapedReservedWord, this.state.lastTokStartLoc, {
            reservedWord: "asserts"
          });
        }
        return true;
      }
      tsParseTypeAnnotation(eatColon = true, t = this.startNode()) {
        this.tsInType(() => {
          if (eatColon) this.expect(10);
          t.typeAnnotation = this.tsParseType();
        });
        return this.finishNode(t, "TSTypeAnnotation");
      }
      tsParseType() {
        assert(this.state.inType);
        const type = this.tsParseNonConditionalType();
        if (this.state.inDisallowConditionalTypesContext || this.hasPrecedingLineBreak() || !this.eat(77)) {
          return type;
        }
        const node = this.startNodeAtNode(type);
        node.checkType = type;
        node.extendsType = this.tsInDisallowConditionalTypesContext(() => this.tsParseNonConditionalType());
        this.expect(13);
        node.trueType = this.tsInAllowConditionalTypesContext(() => this.tsParseType());
        this.expect(10);
        node.falseType = this.tsInAllowConditionalTypesContext(() => this.tsParseType());
        return this.finishNode(node, "TSConditionalType");
      }
      isAbstractConstructorSignature() {
        return this.isContextual(123) && this.isLookaheadContextual("new");
      }
      tsParseNonConditionalType() {
        if (this.tsIsStartOfFunctionType()) {
          return this.tsParseFunctionOrConstructorType("TSFunctionType");
        }
        if (this.match(73)) {
          return this.tsParseFunctionOrConstructorType("TSConstructorType");
        } else if (this.isAbstractConstructorSignature()) {
          return this.tsParseFunctionOrConstructorType("TSConstructorType", true);
        }
        return this.tsParseUnionTypeOrHigher();
      }
      tsParseTypeAssertion() {
        if (this.getPluginOption("typescript", "disallowAmbiguousJSXLike")) {
          this.raise(TSErrors.ReservedTypeAssertion, this.state.startLoc);
        }
        const node = this.startNode();
        node.typeAnnotation = this.tsInType(() => {
          this.next();
          return this.match(71) ? this.tsParseTypeReference() : this.tsParseType();
        });
        this.expect(44);
        this.state.canStartArrow = false;
        node.expression = this.parseMaybeUnary();
        return this.finishNode(node, "TSTypeAssertion");
      }
      tsParseHeritageClause(token) {
        const originalStartLoc = this.state.startLoc;
        const delimitedList = this.tsParseDelimitedList("HeritageClauseElement", () => {
          const expression = (this.state.canStartArrow = false, super.parseExprSubscripts());
          if (!tsIsEntityName(expression)) {
            this.raise(TSErrors.InvalidHeritageClauseType, expression.start, {
              token
            });
          }
          const nodeType = token === "extends" ? "TSInterfaceHeritage" : "TSClassImplements";
          if (expression.type === "TSInstantiationExpression") {
            expression.type = nodeType;
            return expression;
          }
          const node = this.startNodeAtNode(expression);
          node.expression = expression;
          if (this.match(43) || this.match(47)) {
            node.typeArguments = this.tsParseTypeArgumentsInExpression();
          }
          return this.finishNode(node, nodeType);
        });
        if (!delimitedList.length) {
          this.raise(TSErrors.EmptyHeritageClauseType, originalStartLoc, {
            token
          });
        }
        return delimitedList;
      }
      tsParseInterfaceDeclaration(node, properties = {}) {
        if (this.hasFollowingLineBreak()) return null;
        this.expectContextual(128);
        if (properties.declare) node.declare = true;
        if (tokenIsIdentifier(this.state.type)) {
          node.id = this.parseIdentifier();
          this.checkIdentifier(node.id, 130);
        } else {
          node.id = null;
          this.raise(TSErrors.MissingInterfaceName, this.state.startLoc);
        }
        node.typeParameters = this.tsTryParseTypeParameters(this.tsParseInOutConstModifiers);
        if (this.eat(77)) {
          node.extends = this.tsParseHeritageClause("extends");
        }
        const body = this.startNode();
        body.body = this.tsInType(this.tsParseObjectTypeMembers.bind(this));
        node.body = this.finishNode(body, "TSInterfaceBody");
        return this.finishNode(node, "TSInterfaceDeclaration");
      }
      tsParseTypeAliasDeclaration(node) {
        node.id = this.parseIdentifier();
        this.checkIdentifier(node.id, 2);
        node.typeAnnotation = this.tsInType(() => {
          node.typeParameters = this.tsTryParseTypeParameters(this.tsParseInOutModifiers);
          this.expect(25);
          if (this.isContextual(113) && this.lookaheadCharCode() !== 46) {
            const node2 = this.startNode();
            this.next();
            return this.finishNode(node2, "TSIntrinsicKeyword");
          }
          return this.tsParseType();
        });
        this.semicolon();
        return this.finishNode(node, "TSTypeAliasDeclaration");
      }
      tsInTopLevelContext(cb) {
        if (this.curContext() !== types.brace) {
          const oldContext = this.state.context;
          this.state.context = [oldContext[0]];
          try {
            return cb();
          } finally {
            this.state.context = oldContext;
          }
        } else {
          return cb();
        }
      }
      tsInType(cb) {
        const oldInType = this.state.inType;
        this.state.inType = true;
        try {
          return cb();
        } finally {
          this.state.inType = oldInType;
        }
      }
      tsInDisallowConditionalTypesContext(cb) {
        const oldInDisallowConditionalTypesContext = this.state.inDisallowConditionalTypesContext;
        this.state.inDisallowConditionalTypesContext = true;
        try {
          return cb();
        } finally {
          this.state.inDisallowConditionalTypesContext = oldInDisallowConditionalTypesContext;
        }
      }
      tsInAllowConditionalTypesContext(cb) {
        const oldInDisallowConditionalTypesContext = this.state.inDisallowConditionalTypesContext;
        this.state.inDisallowConditionalTypesContext = false;
        try {
          return cb();
        } finally {
          this.state.inDisallowConditionalTypesContext = oldInDisallowConditionalTypesContext;
        }
      }
      tsEatThenParseType(token) {
        if (this.match(token)) {
          return this.tsNextThenParseType();
        }
      }
      tsExpectThenParseType(token) {
        return this.tsInType(() => {
          this.expect(token);
          return this.tsParseType();
        });
      }
      tsNextThenParseType() {
        return this.tsInType(() => {
          this.next();
          return this.tsParseType();
        });
      }
      tsParseEnumMember() {
        const node = this.startNode();
        node.id = this.match(133) ? super.parseStringLiteral(this.state.value) : this.parseIdentifier(true);
        if (this.eat(25)) {
          node.initializer = super.parseMaybeAssignAllowIn();
        }
        return this.finishNode(node, "TSEnumMember");
      }
      tsParseEnumDeclaration(node, properties = {}) {
        if (properties.const) node.const = true;
        if (properties.declare) node.declare = true;
        this.expectContextual(125);
        node.id = this.parseIdentifier();
        this.checkIdentifier(node.id, node.const ? 8971 : 8459);
        node.body = this.tsParseEnumBody();
        return this.finishNode(node, "TSEnumDeclaration");
      }
      tsParseEnumBody() {
        const node = this.startNode();
        this.expect(2);
        node.members = this.tsParseDelimitedList("EnumMembers", this.tsParseEnumMember.bind(this));
        this.expect(4);
        return this.finishNode(node, "TSEnumBody");
      }
      tsParseModuleBlock(isGlobal) {
        const node = this.startNode();
        if (!isGlobal) {
          this.scope.enter(0);
        }
        this.expect(2);
        super.parseBlockOrModuleBlockBody(node.body = [], void 0, true, 4);
        if (!isGlobal) {
          this.scope.exit();
        }
        return this.finishNode(node, "TSModuleBlock");
      }
      tsParseNamespaceDeclaration(node) {
        node.id = this.tsParseEntityName(0);
        if (node.id.type === "Identifier") {
          this.checkIdentifier(node.id, 1024);
        }
        this.scope.enter(2048);
        this.prodParam.enter(0);
        node.body = this.tsParseModuleBlock(false);
        this.prodParam.exit();
        this.scope.exit();
        return this.finishNode(node, "TSModuleDeclaration");
      }
      tsParseAmbientExternalModuleDeclaration(node) {
        const isGlobal = this.isContextual(111);
        if (isGlobal) {
          node.kind = "global";
          node.id = this.parseIdentifier();
        } else {
          node.kind = "module";
          const {
            type,
            value: value2
          } = this.state;
          if (type === 133) {
            node.id = super.parseStringLiteral(value2);
          } else if (tokenIsIdentifier(type)) {
            this.raise(TSErrors.InlineModuleDeclarationMustUseString, this.state.startLoc);
            node.id = this.tsParseEntityName(0);
          } else if (type === 2) {
            this.raise(TSErrors.EmptyNamespaceName, this.state.startLoc);
          } else {
            this.raise(TSErrors.InvalidNamespaceName, this.state.startLoc, value2);
            node.id = super.parseExprAtom();
          }
        }
        if (this.match(2)) {
          if (!isGlobal) {
            this.scope.enter(1024);
          }
          this.prodParam.enter(0);
          node.body = this.tsParseModuleBlock(isGlobal);
          this.prodParam.exit();
          if (!isGlobal) {
            this.scope.exit();
          }
        } else {
          this.semicolon();
        }
        return this.finishNode(node, "TSModuleDeclaration");
      }
      tsParseImportEqualsDeclaration(node, maybeDefaultIdentifier) {
        node.id = maybeDefaultIdentifier || this.parseIdentifier();
        this.checkIdentifier(node.id, 4096);
        this.expect(25);
        const moduleReference = this.tsParseModuleReference();
        if (node.importKind === "type" && moduleReference.type !== "TSExternalModuleReference") {
          this.raise(TSErrors.ImportAliasHasImportType, moduleReference);
        }
        node.moduleReference = moduleReference;
        this.semicolon();
        return this.finishNode(node, "TSImportEqualsDeclaration");
      }
      tsIsExternalModuleReference() {
        return this.isContextual(118) && this.lookaheadCharCode() === 40;
      }
      tsParseModuleReference() {
        return this.tsIsExternalModuleReference() ? this.tsParseExternalModuleReference() : this.tsParseEntityName(0);
      }
      tsParseExternalModuleReference() {
        const node = this.startNode();
        this.expectContextual(118);
        this.expect(6);
        if (!this.match(133)) {
          this.unexpected();
        }
        node.expression = super.parseExprAtom();
        this.expect(7);
        this.sawUnambiguousESM = true;
        return this.finishNode(node, "TSExternalModuleReference");
      }
      tsLookAhead(f) {
        const state = this.state.clone();
        const res = f();
        this.state = state;
        return res;
      }
      tsTryParseAndCatch(f) {
        const result = this.tryParse((abort) => f() || abort());
        if (result.aborted || !result.node) return;
        if (result.error) this.state = result.failState;
        return result.node;
      }
      tsTryParse(f) {
        const state = this.state.clone();
        const result = f();
        if (result !== void 0 && result !== false) {
          return result;
        }
        this.state = state;
      }
      tsTryParseDeclare(node) {
        if (this.isLineTerminator()) {
          return;
        }
        const startType = this.state.type;
        return this.tsInAmbientContext(() => {
          switch (startType) {
            case 64:
              node.declare = true;
              return super.parseFunctionStatement(node, false, 2);
            case 76:
              node.declare = true;
              return this.parseClass(node, true, false);
            case 125:
              return this.tsParseEnumDeclaration(node, {
                declare: true
              });
            case 111:
              return this.tsParseAmbientExternalModuleDeclaration(node);
            case 97:
              if (this.state.containsEsc) {
                return;
              }
            case 71:
            case 70:
              if (!this.match(71) || !this.isLookaheadContextual("enum")) {
                node.declare = true;
                return this.parseVarStatement(node, this.state.value, true);
              }
              this.expect(71);
              return this.tsParseEnumDeclaration(node, {
                const: true,
                declare: true
              });
            case 106:
              if (this.isUsing()) {
                this.raise(TSErrors.InvalidModifierOnUsingDeclaration, this.state.startLoc, "declare");
                node.declare = true;
                return this.parseVarStatement(node, "using", true);
              }
              break;
            case 93:
              if (this.isAwaitUsing()) {
                this.raise(TSErrors.InvalidModifierOnAwaitUsingDeclaration, this.state.startLoc, "declare");
                node.declare = true;
                this.next();
                return this.parseVarStatement(node, "await using", true);
              }
              break;
            case 128: {
              const result = this.tsParseInterfaceDeclaration(node, {
                declare: true
              });
              if (result) return result;
            }
            default:
              if (tokenIsIdentifier(startType)) {
                return this.tsParseDeclaration(node, this.state.type, true, null);
              }
          }
        });
      }
      tsTryParseExportDeclaration() {
        return this.tsParseDeclaration(this.startNode(), this.state.type, true, null);
      }
      tsParseDeclaration(node, type, next, decorators) {
        switch (type) {
          case 123:
            if (this.tsCheckLineTerminator(next) && (this.match(76) || tokenIsIdentifier(this.state.type))) {
              return this.tsParseAbstractDeclaration(node, decorators);
            }
            break;
          case 126:
            if (this.tsCheckLineTerminator(next)) {
              return this.tsParseAmbientExternalModuleDeclaration(node);
            }
            break;
          case 127:
            if (this.tsCheckLineTerminator(next) && tokenIsIdentifier(this.state.type)) {
              node.kind = "namespace";
              return this.tsParseNamespaceDeclaration(node);
            }
            break;
          case 129:
            if (this.tsCheckLineTerminator(next) && tokenIsIdentifier(this.state.type)) {
              return this.tsParseTypeAliasDeclaration(node);
            }
            break;
        }
      }
      tsCheckLineTerminator(next) {
        if (next) {
          if (this.hasFollowingLineBreak()) return false;
          this.next();
          return true;
        }
        return !this.isLineTerminator();
      }
      tsTryParseGenericAsyncArrowFunction(startLoc) {
        if (!this.match(43)) return;
        const res = this.tsTryParseAndCatch(() => {
          const node = this.startNodeAt(startLoc);
          node.typeParameters = this.tsParseTypeParameters(this.tsParseConstModifier);
          super.parseFunctionParams(node);
          node.returnType = this.tsTryParseTypeOrTypePredicateAnnotation();
          const arrowStartPos = this.offsetToSourcePos(startLoc.index);
          if (node.returnType && this.match(15) && this.tsIsArrowReturnTypeRestrictedAt(arrowStartPos)) {
            this.tsArrowReturnTypeAt.set(arrowStartPos, node.returnType.start);
          }
          this.expect(15);
          return node;
        });
        if (!res) return;
        const startPos = this.offsetToSourcePos(startLoc.index);
        const parse2 = () => res.returnType && this.tsIsArrowReturnTypeRestrictedAt(startPos) ? this.tsParseWithDeferredArrowErrors(() => super.parseArrowExpression(res, null, true)) : super.parseArrowExpression(res, null, true);
        return this.tsIsArrowReturnTypeRestrictedAt(startPos) ? this.tsParseWithRestrictedArrowReturnType(parse2, this.hasPlugin("jsx") || this.state.tsArrowReturnTypeAllowed) : parse2();
      }
      tsParseTypeArgumentsInExpression() {
        if (this.reScan_lt() !== 43) return;
        return this.tsParseTypeArguments();
      }
      tsParseTypeArguments() {
        const node = this.startNode();
        node.params = this.tsInType(() => this.tsInTopLevelContext(() => {
          this.expect(43);
          return this.tsParseDelimitedList("TypeParametersOrArguments", this.tsParseType.bind(this));
        }));
        if (node.params.length === 0) {
          this.raise(TSErrors.EmptyTypeArguments, node);
        } else if (!this.state.inType && this.curContext() === types.brace) {
          this.reScan_lt_gt();
        }
        this.expect(44);
        return this.finishNode(node, "TSTypeParameterInstantiation");
      }
      tsIsDeclarationStart() {
        return tokenIsTSDeclarationStart(this.state.type);
      }
      isExportDefaultSpecifier() {
        if (this.tsIsDeclarationStart()) return false;
        return super.isExportDefaultSpecifier();
      }
      parseBindingElement(flags, decorators) {
        const startLoc = decorators.length ? null : this.state.startLoc;
        const modified = {};
        this.tsParseModifiers(BindingElementModifiers, void 0, modified);
        const accessibility = modified.accessibility;
        const override = modified.override;
        const readonly = modified.readonly;
        if (!(flags & 4) && (accessibility || readonly || override)) {
          this.raise(TSErrors.UnexpectedParameterModifier, startLoc || decorators[0]);
        }
        const startLoc2 = this.state.startLoc;
        const left = this.parseMaybeDefault(startLoc2);
        if (flags & 2) {
          this.parseFunctionParamType(left);
        }
        const elt = this.parseMaybeDefault(startLoc2, left);
        if (accessibility || readonly || override) {
          const pp = startLoc ? this.startNodeAt(startLoc) : this.startNodeAtNode(decorators[0]);
          if (decorators.length) {
            pp.decorators = decorators;
          }
          if (accessibility) pp.accessibility = accessibility;
          if (readonly) pp.readonly = readonly;
          if (override) pp.override = override;
          if (elt.type !== "Identifier" && elt.type !== "AssignmentPattern") {
            this.raise(TSErrors.UnsupportedParameterPropertyKind, startLoc || decorators[0]);
          }
          pp.parameter = elt;
          return this.finishNode(pp, "TSParameterProperty");
        }
        if (decorators.length) {
          left.decorators = decorators;
        }
        return elt;
      }
      isSimpleParameter(node) {
        return node.type === "TSParameterProperty" && super.isSimpleParameter(node.parameter) || super.isSimpleParameter(node);
      }
      tsDisallowOptionalPattern(node) {
        for (const param of node.params) {
          if (param.type !== "Identifier" && param.optional && !this.state.isAmbientContext) {
            this.raise(TSErrors.PatternIsOptional, param);
          }
        }
      }
      setArrowFunctionParameters(node, params, trailingCommaLoc) {
        super.setArrowFunctionParameters(node, params, trailingCommaLoc);
        this.tsDisallowOptionalPattern(node);
      }
      parseFunctionBodyAndFinish(node, type, isMethod = false) {
        if (this.match(10)) {
          node.returnType = this.tsParseTypeOrTypePredicateAnnotation(10);
        }
        const bodilessType = type === "FunctionDeclaration" ? "TSDeclareFunction" : type === "ClassMethod" || type === "ClassPrivateMethod" ? "TSDeclareMethod" : void 0;
        if (bodilessType && !this.match(2) && this.isLineTerminator()) {
          if (bodilessType === "TSDeclareMethod" && node.kind === "constructor") {
            for (const param of node.params) {
              if (param.type === "TSParameterProperty") {
                this.raise(TSErrors.UnexpectedParameterModifier, param);
              } else if (param.type === "AssignmentPattern") {
                this.raise(TSErrors.UnexpectedParameterInitializer, param);
              }
            }
          } else {
            for (const param of node.params) {
              if (param.type === "AssignmentPattern") {
                this.raise(TSErrors.UnexpectedParameterInitializer, param);
              }
            }
          }
          return this.finishNode(node, bodilessType);
        }
        if (bodilessType && this.state.isAmbientContext) {
          this.raise(TSErrors.DeclareFunctionHasImplementation, this.state.startLoc);
          if (bodilessType === "TSDeclareFunction" && node.declare) {
            return super.parseFunctionBodyAndFinish(node, bodilessType, isMethod);
          }
        }
        this.tsDisallowOptionalPattern(node);
        return super.parseFunctionBodyAndFinish(node, type, isMethod);
      }
      registerFunctionStatementId(node) {
        if (!node.body && node.id) {
          this.checkIdentifier(node.id, 1024);
        } else {
          super.registerFunctionStatementId(node);
        }
      }
      tsCheckForInvalidTypeCasts(items) {
        items.forEach((node) => {
          if (node?.type === "TSTypeCastExpression") {
            this.raise(TSErrors.UnexpectedTypeAnnotation, node.typeAnnotation);
          }
        });
      }
      toReferencedList(exprList, isInParens) {
        this.tsCheckForInvalidTypeCasts(exprList);
        return exprList;
      }
      parseArrayLike(close, refExpressionErrors) {
        const node = super.parseArrayLike(close, refExpressionErrors);
        if (node.type === "ArrayExpression") {
          this.tsCheckForInvalidTypeCasts(node.elements);
        }
        return node;
      }
      parseSubscript(base2, startLoc, noCalls, state) {
        if (!this.hasPrecedingLineBreak() && this.match(31)) {
          this.state.canStartJSXElement = false;
          this.next();
          const nonNullExpression = this.startNodeAt(startLoc);
          nonNullExpression.expression = base2;
          return this.finishNode(nonNullExpression, "TSNonNullExpression");
        }
        let isOptionalCall = false;
        if (this.match(14) && this.lookaheadCharCode() === 60) {
          if (noCalls) {
            state.stop = true;
            return base2;
          }
          state.optionalChainMember = isOptionalCall = true;
          this.next();
        }
        if (this.match(43) || this.match(47)) {
          let missingParenErrorLoc;
          let parsingAsyncArrow = true;
          const parseAttempt = () => {
            if (!noCalls && this.atPossibleAsyncArrow(base2)) {
              const asyncArrowFn = this.tsTryParseGenericAsyncArrowFunction(startLoc);
              if (asyncArrowFn) {
                state.stop = true;
                return asyncArrowFn;
              }
            }
            parsingAsyncArrow = false;
            const typeArguments = this.tsParseTypeArgumentsInExpression();
            if (!typeArguments) return;
            if (isOptionalCall && !this.match(6)) {
              missingParenErrorLoc = this.state.curPosition();
              return;
            }
            if (tokenIsTemplate(this.state.type)) {
              const result2 = super.parseTaggedTemplateExpression(base2, startLoc, state);
              result2.typeArguments = typeArguments;
              return result2;
            }
            if (!noCalls && this.eat(6)) {
              const node2 = this.startNodeAt(startLoc);
              node2.callee = base2;
              node2.arguments = this.parseCallExpressionArguments();
              this.tsCheckForInvalidTypeCasts(node2.arguments);
              node2.typeArguments = typeArguments;
              if (state.optionalChainMember) {
                node2.optional = isOptionalCall;
              }
              return this.finishCallExpression(node2, state.optionalChainMember);
            }
            const tokenType = this.state.type;
            if (tokenType === 44 || tokenType === 48 || tokenType !== 6 && tokenType !== 90 && tokenType !== 119 && tokenCanStartExpression(tokenType) && !this.hasPrecedingLineBreak()) {
              return;
            }
            const node = this.startNodeAt(startLoc);
            node.expression = base2;
            node.typeArguments = typeArguments;
            return this.finishNode(node, "TSInstantiationExpression");
          };
          const attempt = this.tryParse((abort) => parseAttempt() || abort());
          if (attempt.thrown && parsingAsyncArrow && this.tsShouldKeepArrowErrorAt(attempt.error, this.offsetToSourcePos(startLoc.index))) {
            throw attempt.error;
          }
          const result = attempt.node;
          if (result && attempt.error) this.state = attempt.failState;
          if (missingParenErrorLoc) {
            this.unexpected(missingParenErrorLoc, 6);
          }
          if (result) {
            if (result.type === "TSInstantiationExpression") {
              if (this.match(12) || this.match(14) && this.lookaheadCharCode() !== 40) {
                this.raise(TSErrors.InvalidPropertyAccessAfterInstantiationExpression, this.state.startLoc);
              }
              if (!this.match(12) && !this.match(14)) {
                result.expression = super.stopParseSubscript(base2, state);
              }
            }
            return result;
          }
        }
        return super.parseSubscript(base2, startLoc, noCalls, state);
      }
      parseNewCallee(node) {
        super.parseNewCallee(node);
        const {
          callee
        } = node;
        if (callee.type === "TSInstantiationExpression" && !callee.extra?.parenthesized) {
          node.typeArguments = callee.typeArguments;
          node.callee = callee.expression;
        }
      }
      parseExprOp(left, leftStartLoc, minPrec) {
        let isSatisfies;
        if (tokenOperatorPrecedence(54) > minPrec && !this.hasPrecedingLineBreak() && (this.isContextual(90) || (isSatisfies = this.isContextual(119)))) {
          const node = this.startNodeAt(leftStartLoc);
          node.expression = left;
          node.typeAnnotation = this.tsInType(() => {
            this.next();
            if (this.match(71)) {
              if (isSatisfies) {
                this.raise(Errors.UnexpectedKeyword, this.state.startLoc, {
                  keyword: "const"
                });
              }
              return this.tsParseTypeReference();
            }
            return this.tsParseType();
          });
          const result = this.finishNode(node, isSatisfies ? "TSSatisfiesExpression" : "TSAsExpression");
          this.reScan_lt_gt();
          return this.parseExprOp(result, leftStartLoc, minPrec);
        }
        return super.parseExprOp(left, leftStartLoc, minPrec);
      }
      checkReservedWord(word, startLoc, checkKeywords, isBinding) {
        if (!this.state.isAmbientContext) {
          super.checkReservedWord(word, startLoc, checkKeywords, isBinding);
        }
      }
      checkDuplicateExports() {
      }
      isPotentialImportPhase(isExport) {
        if (super.isPotentialImportPhase(isExport)) return true;
        if (this.isContextual(129)) {
          const ch = this.lookaheadCharCode();
          return isExport ? ch === 123 || ch === 42 : ch !== 61;
        }
        return !isExport && this.isContextual(83);
      }
      applyImportPhase(node, isExport, phase, loc) {
        super.applyImportPhase(node, isExport, phase, loc);
        if (isExport) {
          node.exportKind = phase === "type" ? "type" : "value";
        } else {
          node.importKind = phase === "type" || phase === "typeof" ? phase : "value";
        }
      }
      parseImport(node) {
        if (this.match(133)) {
          node.importKind = "value";
          if (this.scope.inTSNamespace) {
            this.raise(TSErrors.ImportInTSNamespace, node);
          }
          return super.parseImport(node);
        }
        let importNode;
        if (tokenIsIdentifier(this.state.type) && this.lookaheadCharCode() === 61) {
          node.importKind = "value";
          const result = this.tsParseImportEqualsDeclaration(node);
          if (this.scope.inTSNamespace && result.moduleReference.type === "TSExternalModuleReference") {
            this.raise(TSErrors.ImportInTSNamespace, node);
          }
          return result;
        } else if (this.isContextual(129)) {
          const maybeDefaultIdentifier = this.parseMaybeImportPhase(node, false);
          if (this.lookaheadCharCode() === 61) {
            if (this.scope.inTSNamespace) {
              this.raise(TSErrors.ImportInTSNamespace, node);
            }
            return this.tsParseImportEqualsDeclaration(node, maybeDefaultIdentifier);
          } else {
            importNode = super.parseImportSpecifiersAndAfter(node, maybeDefaultIdentifier);
          }
        } else {
          importNode = super.parseImport(node);
        }
        if (importNode.importKind === "type" && importNode.specifiers.length > 1 && importNode.specifiers[0].type === "ImportDefaultSpecifier") {
          this.raise(TSErrors.TypeImportCannotSpecifyDefaultAndNamed, importNode);
        } else if (this.scope.inTSNamespace) {
          this.raise(TSErrors.ImportInTSNamespace, importNode);
        }
        return importNode;
      }
      parseExport(node, decorators) {
        if (this.match(79)) {
          const nodeImportEquals = this.startNode();
          this.next();
          let maybeDefaultIdentifier = null;
          if (this.isContextual(129) && this.isPotentialImportPhase(false)) {
            maybeDefaultIdentifier = this.parseMaybeImportPhase(nodeImportEquals, false);
          } else {
            nodeImportEquals.importKind = "value";
          }
          const declaration = this.tsParseImportEqualsDeclaration(nodeImportEquals, maybeDefaultIdentifier);
          node.attributes = [];
          node.declaration = declaration;
          node.exportKind = "value";
          node.source = null;
          node.specifiers = [];
          return this.finishNode(node, "ExportNamedDeclaration");
        } else if (this.eat(25)) {
          const assign = node;
          assign.expression = super.parseExpression();
          this.semicolon();
          this.sawUnambiguousESM = true;
          if (this.scope.inTSNamespace) {
            this.raise(TSErrors.ExportAssignmentInTSNamespace, assign);
          }
          return this.finishNode(assign, "TSExportAssignment");
        } else if (this.eatContextual(90)) {
          const decl = node;
          this.expectContextual(127);
          decl.id = this.parseIdentifier();
          this.checkIdentifier(decl.id, 8201);
          this.semicolon();
          if (this.scope.inTSNamespace) {
            this.raise(TSErrors.NamespaceExportInTSNamespace, decl);
          }
          return this.finishNode(decl, "TSNamespaceExportDeclaration");
        } else {
          const result = super.parseExport(node, decorators);
          if (this.scope.inTSNamespace && (result.type !== "ExportNamedDeclaration" || result.source || !result.declaration && !this.state.isAmbientContext)) {
            this.raise(TSErrors.ExportInTSNamespace, result);
          }
          return result;
        }
      }
      isAbstractClass() {
        return this.isContextual(123) && this.isLookaheadContextual("class");
      }
      parseExportDefaultExpression() {
        if (this.isAbstractClass()) {
          const cls = this.startNode();
          this.next();
          cls.abstract = true;
          return this.parseClass(cls, true, true);
        }
        if (this.match(128)) {
          const result = this.tsParseInterfaceDeclaration(this.startNode());
          if (result) return result;
        }
        return super.parseExportDefaultExpression();
      }
      parseVarStatement(node, kind, allowMissingInitializer = false) {
        const {
          isAmbientContext
        } = this.state;
        const declaration = super.parseVarStatement(node, kind, allowMissingInitializer || isAmbientContext);
        if (isAmbientContext && !node.declare && (kind === "using" || kind === "await using")) {
          this.raiseOverwrite(TSErrors.UsingDeclarationInAmbientContext, node, kind);
          return declaration;
        }
        for (const declarator of declaration.declarations) {
          const {
            id,
            init,
            definite
          } = declarator;
          if (definite) {
            if (init) {
              this.raise(TSErrors.DeclaratorDefiniteAssertionWithInitializer, id);
            } else if (!id.typeAnnotation) {
              this.raise(TSErrors.DeclaratorDefiniteAssertionRequiresTypeAnnotation, id);
            }
          }
          if (isAmbientContext && init) {
            if (kind === "var" || kind === "let" || !!id.typeAnnotation) {
              this.raise(TSErrors.InitializerNotAllowedInAmbientContext, init);
            } else if (!isValidAmbientConstInitializer(init, this.hasPlugin("estree"))) {
              this.raise(TSErrors.ConstInitializerMustBeStringOrNumericLiteralOrLiteralEnumReference, init);
            }
          }
        }
        return declaration;
      }
      parseStatementContent(flags, decorators) {
        const allowDeclaration = !!(flags & 2);
        if (!this.state.containsEsc) {
          switch (this.state.type) {
            case 71: {
              if (this.isLookaheadContextual("enum")) {
                const node = this.startNode();
                this.next();
                return this.tsParseEnumDeclaration(node, {
                  const: true
                });
              }
              break;
            }
            case 123:
            case 124: {
              if (this.nextTokenIsIdentifierAndNotTSRelationalOperatorOnSameLine()) {
                const token = this.state.type;
                const node = this.startNode();
                this.next();
                const declaration = token === 124 ? this.tsTryParseDeclare(node) : this.tsParseAbstractDeclaration(node, decorators);
                if (declaration) {
                  if (token === 124) {
                    declaration.declare = true;
                  }
                  return declaration;
                } else {
                  node.expression = this.createIdentifier(this.startNodeAtNode(node), token === 124 ? "declare" : "abstract");
                  this.semicolon(false);
                  return this.finishNode(node, "ExpressionStatement");
                }
              }
              break;
            }
            case 125:
              return this.tsParseEnumDeclaration(this.startNode());
            case 111: {
              const nextCh = this.lookaheadCharCode();
              if (nextCh === 123) {
                const node = this.startNode();
                return this.tsParseAmbientExternalModuleDeclaration(node);
              }
              break;
            }
            case 128: {
              const result = this.tsParseInterfaceDeclaration(this.startNode());
              if (result) {
                if (!allowDeclaration) {
                  this.raise(TSErrors.UnexpectedTypeDeclaration, result, "interface");
                }
                return result;
              }
              break;
            }
            case 126: {
              if (this.nextTokenIsStringLiteralOnSameLine()) {
                const node = this.startNode();
                this.next();
                return this.tsParseDeclaration(node, 126, false, decorators);
              } else if (this.nextTokenIsIdentifierOnSameLine()) {
                this.raise(TSErrors.InlineModuleDeclarationMustUseString, this.state.startLoc);
                const node = this.startNode();
                this.next();
                return this.tsParseDeclaration(node, 127, false, decorators);
              }
              break;
            }
            case 127: {
              if (this.nextTokenIsIdentifierOnSameLine()) {
                const node = this.startNode();
                this.next();
                return this.tsParseDeclaration(node, 127, false, decorators);
              }
              break;
            }
            case 129: {
              if (this.nextTokenIsIdentifierOnSameLine()) {
                const node = this.startNode();
                if (!allowDeclaration) {
                  this.raise(TSErrors.UnexpectedTypeDeclaration, node, "type");
                }
                this.next();
                return this.tsParseTypeAliasDeclaration(node);
              }
              break;
            }
          }
        }
        return super.parseStatementContent(flags, decorators);
      }
      parseAccessModifier() {
        return this.tsParseModifier(AccessModifiers);
      }
      tsHasSomeModifiers(member, modifiers) {
        return modifiers.some((modifier) => {
          if (tsIsAccessModifier(modifier)) {
            return member.accessibility === modifier;
          }
          return !!member[modifier];
        });
      }
      tsIsStartOfStaticBlocks() {
        return this.isContextual(103) && this.lookaheadCharCode() === 123;
      }
      parseClassMember(classBody, member, state) {
        this.tsParseModifiers(ClassMemberModifiers, TSErrors.InvalidModifierOnTypeParameterPositions, member, true);
        const callParseClassMemberWithIsStatic = () => {
          if (this.tsIsStartOfStaticBlocks()) {
            this.next();
            this.next();
            if (this.tsHasSomeModifiers(member, ["declare", "private", "public", "protected", "override", "abstract", "readonly", "static"])) {
              this.raise(TSErrors.StaticBlockCannotHaveModifier, this.state.curPosition());
            }
            super.parseClassStaticBlock(classBody, member);
          } else {
            this.parseClassMemberWithIsStatic(classBody, member, state, !!member.static);
          }
        };
        if (member.declare) {
          this.tsInAmbientContext(callParseClassMemberWithIsStatic);
        } else {
          callParseClassMemberWithIsStatic();
        }
        if (member.decorators && member.decorators.length > 0 && !this.hasPlugin("decorators-legacy")) {
          if (member.type === "TSAbstractMethodDefinition" || member.type === "TSDeclareMethod") {
            this.raise(TSErrors.DecoratorAbstractMethod, member, {
              kind: "abstract method"
            });
          } else if (member.type === "ClassProperty" && member.abstract || member.type === "ClassProperty" && member.declare || member.type === "TSAbstractPropertyDefinition" || member.type === "PropertyDefinition" && member.declare) {
            this.raise(TSErrors.DecoratorAbstractMethod, member, {
              kind: member.declare ? "declare field" : "abstract field"
            });
          }
        }
      }
      parseClassMemberWithIsStatic(classBody, member, state, isStatic) {
        const idx = this.tsTryParseIndexSignature(member);
        if (idx) {
          classBody.body.push(idx);
          if (member.abstract) {
            this.raise(TSErrors.IndexSignatureHasAbstract, member);
          }
          if (member.accessibility) {
            this.raise(TSErrors.IndexSignatureHasAccessibility, member, {
              modifier: member.accessibility
            });
          }
          if (member.declare) {
            this.raise(TSErrors.IndexSignatureHasDeclare, member);
          }
          if (member.override) {
            this.raise(TSErrors.IndexSignatureHasOverride, member);
          }
          return;
        }
        if (!this.state.inAbstractClass && member.abstract) {
          this.raise(TSErrors.NonAbstractClassHasAbstractMethod, member);
        }
        if (member.override) {
          if (!state.hadSuperClass) {
            this.raise(TSErrors.OverrideNotInSubClass, member);
          }
        }
        super.parseClassMemberWithIsStatic(classBody, member, state, isStatic);
      }
      parsePostMemberNameModifiers(methodOrProp) {
        const optional = this.eat(13);
        if (optional) methodOrProp.optional = true;
        if (methodOrProp.readonly && this.match(6)) {
          this.raise(TSErrors.ClassMethodHasReadonly, methodOrProp);
        }
        if (methodOrProp.declare && this.match(6)) {
          this.raise(TSErrors.ClassMethodHasDeclare, methodOrProp);
        }
      }
      shouldParseExportDeclaration() {
        if (this.tsIsDeclarationStart()) return true;
        return super.shouldParseExportDeclaration();
      }
      parseConditional(expr, startLoc, refExpressionErrors) {
        if (!this.match(13)) return expr;
        if (refExpressionErrors != null) {
          const nextCh = this.lookaheadCharCode();
          if (nextCh === 44 || nextCh === 61 || nextCh === 58 || nextCh === 41) {
            this.setOptionalParametersError(refExpressionErrors);
            return expr;
          }
        }
        const startPos = this.offsetToSourcePos(startLoc.index);
        const isRestricted = this.tsIsArrowReturnTypeRestrictedAt(startPos);
        const allowsReturnType = isRestricted && this.state.tsArrowReturnTypeAllowed;
        this.next();
        const node = this.startNodeAt(startLoc);
        node.test = expr;
        node.consequent = this.tsParseWithRestrictedArrowReturnType(() => this.parseMaybeAssignAllowIn());
        this.expect(10);
        node.alternate = isRestricted ? this.tsParseWithRestrictedArrowReturnType(() => this.parseMaybeAssign(), allowsReturnType) : this.parseMaybeAssign();
        return this.finishNode(node, "ConditionalExpression");
      }
      tsIsArrowReturnTypeRestrictedAt(sourcePos) {
        return this.state.tsArrowReturnTypeRestrictionAt === sourcePos;
      }
      tsRestrictArrowReturnTypeAt(sourcePos, allowsReturnType, genericParams = false) {
        this.state.tsArrowReturnTypeRestrictionAt = sourcePos;
        this.state.tsArrowReturnTypeAllowed = allowsReturnType;
        this.state.tsGenericArrowParams = genericParams;
      }
      tsParseWithRestrictedArrowReturnType(parse2, allowsReturnType = false, genericParams = false) {
        const oldAllowed = this.state.tsArrowReturnTypeAllowed;
        const oldGeneric = this.state.tsGenericArrowParams;
        const oldStart = this.state.tsArrowReturnTypeRestrictionAt;
        this.tsRestrictArrowReturnTypeAt(this.state.start, allowsReturnType, genericParams);
        const result = parse2();
        this.state.tsArrowReturnTypeRestrictionAt = oldStart;
        this.state.tsArrowReturnTypeAllowed = oldAllowed;
        this.state.tsGenericArrowParams = oldGeneric;
        return result;
      }
      parseParenItem(node, startLoc) {
        const newNode = super.parseParenItem(node, startLoc);
        if (this.eat(13)) {
          newNode.optional = true;
          this.resetEndLocation(node);
        }
        if (this.match(10)) {
          const typeCastNode = this.startNodeAt(startLoc);
          typeCastNode.expression = node;
          typeCastNode.typeAnnotation = this.tsParseTypeAnnotation();
          return this.finishNode(typeCastNode, "TSTypeCastExpression");
        }
        return node;
      }
      parseExportDeclaration(node) {
        if (!this.state.isAmbientContext && this.isContextual(124)) {
          return this.tsInAmbientContext(() => this.parseExportDeclaration(node));
        }
        const startLoc = this.state.startLoc;
        const isDeclare = this.eatContextual(124);
        if (isDeclare && (this.isContextual(124) || !this.shouldParseExportDeclaration())) {
          throw this.raise(TSErrors.ExpectedAmbientAfterExportDeclare, this.state.startLoc);
        }
        const isIdentifier = tokenIsIdentifier(this.state.type);
        const declaration = isIdentifier && this.tsTryParseExportDeclaration() || super.parseExportDeclaration(node);
        if (!declaration) return null;
        if (declaration.type === "TSInterfaceDeclaration" || declaration.type === "TSTypeAliasDeclaration" || isDeclare) {
          node.exportKind = "type";
        }
        if (isDeclare && declaration.type !== "TSImportEqualsDeclaration") {
          this.resetStartLocation(declaration, startLoc);
          declaration.declare = true;
        }
        return declaration;
      }
      parseClassId(node, isStatement, optionalId, bindingType) {
        if ((!isStatement || optionalId) && this.isContextual(112)) {
          node.id = null;
          return;
        }
        super.parseClassId(node, isStatement, optionalId, node.declare ? 1024 : 8331);
        const typeParameters = this.tsTryParseTypeParameters(this.tsParseInOutConstModifiers);
        if (typeParameters) node.typeParameters = typeParameters;
      }
      parseClassPropertyAnnotation(node) {
        if (!node.optional) {
          if (this.eat(31)) {
            node.definite = true;
          } else if (this.eat(13)) {
            node.optional = true;
          }
        }
        const type = this.tsTryParseTypeAnnotation();
        if (type) node.typeAnnotation = type;
        if (node.definite) {
          if (this.match(25)) {
            this.raise(TSErrors.DeclaratorDefiniteAssertionWithInitializer, node);
          } else if (!type) {
            this.raise(TSErrors.DeclaratorDefiniteAssertionRequiresTypeAnnotation, node);
          }
        }
      }
      parseClassProperty(node) {
        this.parseClassPropertyAnnotation(node);
        if (this.state.isAmbientContext && !(node.readonly && !node.typeAnnotation) && this.match(25)) {
          this.raise(TSErrors.DeclareClassFieldHasInitializer, this.state.startLoc);
        }
        if (node.abstract && this.match(25)) {
          const {
            key
          } = node;
          this.raise(TSErrors.AbstractPropertyHasInitializer, this.state.startLoc, {
            propertyName: key.type === "Identifier" && !node.computed ? key.name : `[${this.input.slice(this.offsetToSourcePos(key.start), this.offsetToSourcePos(key.end))}]`
          });
        }
        return super.parseClassProperty(node);
      }
      parseClassPrivateProperty(node) {
        if (node.abstract) {
          this.raise(TSErrors.PrivateElementHasAbstract, node);
        }
        if (node.accessibility) {
          this.raise(TSErrors.PrivateElementHasAccessibility, node, {
            modifier: node.accessibility
          });
        }
        this.parseClassPropertyAnnotation(node);
        return super.parseClassPrivateProperty(node);
      }
      parseClassAccessorProperty(node) {
        this.parseClassPropertyAnnotation(node);
        if (node.optional) {
          this.raise(TSErrors.AccessorCannotBeOptional, node);
        }
        return super.parseClassAccessorProperty(node);
      }
      pushClassMethod(classBody, method, isGenerator, isAsync, isConstructor, allowsDirectSuper) {
        const typeParameters = this.tsTryParseTypeParameters(this.tsParseConstModifier);
        if (typeParameters && isConstructor) {
          this.raise(TSErrors.ConstructorHasTypeParameters, typeParameters);
        }
        const {
          declare = false,
          kind
        } = method;
        if (declare && (kind === "get" || kind === "set")) {
          this.raise(TSErrors.DeclareAccessor, method, {
            kind
          });
        }
        if (typeParameters) method.typeParameters = typeParameters;
        super.pushClassMethod(classBody, method, isGenerator, isAsync, isConstructor, allowsDirectSuper);
      }
      pushClassPrivateMethod(classBody, method, isGenerator, isAsync) {
        const typeParameters = this.tsTryParseTypeParameters(this.tsParseConstModifier);
        if (typeParameters) method.typeParameters = typeParameters;
        super.pushClassPrivateMethod(classBody, method, isGenerator, isAsync);
      }
      declareClassPrivateMethodInScope(node, kind) {
        if (node.type === "TSDeclareMethod") return;
        if (node.type === "MethodDefinition" && node.value.body == null) {
          return;
        }
        super.declareClassPrivateMethodInScope(node, kind);
      }
      parseClassSuper(node) {
        super.parseClassSuper(node);
        if (node.superClass) {
          if (node.superClass.type === "TSInstantiationExpression") {
            const tsInstantiationExpression = node.superClass;
            const superClass2 = tsInstantiationExpression.expression;
            this.takeSurroundingComments(superClass2, superClass2.start, superClass2.end);
            const superTypeArguments = tsInstantiationExpression.typeArguments;
            this.takeSurroundingComments(superTypeArguments, superTypeArguments.start, superTypeArguments.end);
            node.superClass = superClass2;
            node.superTypeArguments = superTypeArguments;
          } else if (this.match(43) || this.match(47)) {
            node.superTypeArguments = this.tsParseTypeArgumentsInExpression();
          }
        }
        if (this.eatContextual(112)) {
          node.implements = this.tsParseHeritageClause("implements");
        }
      }
      parseObjPropValue(prop, startLoc, isGenerator, isAsync, isPattern, isAccessor, refExpressionErrors) {
        const typeParameters = this.tsTryParseTypeParameters(this.tsParseConstModifier);
        if (typeParameters) prop.typeParameters = typeParameters;
        return super.parseObjPropValue(prop, startLoc, isGenerator, isAsync, isPattern, isAccessor, refExpressionErrors);
      }
      parseFunctionParams(node, isConstructor) {
        const typeParameters = this.tsTryParseTypeParameters(this.tsParseConstModifier);
        if (typeParameters) node.typeParameters = typeParameters;
        super.parseFunctionParams(node, isConstructor);
      }
      parseVarId(decl, kind) {
        super.parseVarId(decl, kind);
        if (decl.id.type === "Identifier" && !this.hasPrecedingLineBreak() && this.eat(31)) {
          decl.definite = true;
        }
        const type = this.tsTryParseTypeAnnotation();
        if (type) {
          decl.id.typeAnnotation = type;
          this.resetEndLocation(decl.id);
        }
      }
      parseMaybeAssign(refExpressionErrors, isParenItem) {
        const startPos = this.state.start;
        if (!this.tsIsArrowReturnTypeRestrictedAt(startPos)) {
          return this.tsParseMaybeAssign(refExpressionErrors, isParenItem);
        }
        const oldStart = this.state.tsArrowReturnTypeRestrictionAt;
        const oldAllowed = this.state.tsArrowReturnTypeAllowed;
        const oldGeneric = this.state.tsGenericArrowParams;
        const node = this.match(6) || this.match(43) || this.isContextual(92) ? this.tsParseMaybeArrowWithRestrictedReturnType(startPos, refExpressionErrors, isParenItem) : this.tsParseMaybeAssign(refExpressionErrors, isParenItem);
        this.state.tsArrowReturnTypeRestrictionAt = oldStart;
        this.state.tsArrowReturnTypeAllowed = oldAllowed;
        this.state.tsGenericArrowParams = oldGeneric;
        return node;
      }
      tsParseWithDeferredArrowErrors(parse2) {
        if (this.optionFlags & 4096) return parse2();
        this.optionFlags |= 4096;
        try {
          return parse2();
        } finally {
          this.optionFlags &= -4097;
        }
      }
      tsShouldKeepArrowErrorAt(error, startPos) {
        if (!this.tsIsArrowReturnTypeRestrictedAt(startPos)) return false;
        const returnTypeStart = this.tsArrowReturnTypeAt.get(startPos);
        return returnTypeStart !== void 0 && !tsIsInvalidArrowParamsError(error, returnTypeStart);
      }
      tsArrowReturnTypeAt = /* @__PURE__ */ new Map();
      tsParseMaybeArrowWithRestrictedReturnType(startPos, refExpressionErrors, isParenItem) {
        if (!this.noArrowAt.has(startPos)) {
          const allowsReturnType = this.state.tsArrowReturnTypeAllowed;
          const parse2 = () => this.tsParseMaybeAssign(refExpressionErrors, isParenItem);
          let state = this.state.clone();
          const {
            tokensLength
          } = state;
          this.tsArrowReturnTypeAt.delete(startPos);
          let result = this.tryParse(parse2, state);
          const returnTypeStart = this.tsArrowReturnTypeAt.get(startPos);
          if (result.thrown && returnTypeStart !== void 0 && !tsIsInvalidArrowParamsError(result.error, returnTypeStart) && !(this.optionFlags & 4096)) {
            state = this.state.clone();
            this.optionFlags |= 4096;
            try {
              result = this.tryParse(parse2, state);
            } finally {
              this.optionFlags &= -4097;
            }
          }
          if (result.thrown) {
            if (!this.tsArrowReturnTypeAt.has(startPos)) throw result.error;
          } else {
            if (result.error) this.state = result.failState;
            const node = result.node;
            if (node.type !== "ArrowFunctionExpression" || !node.returnType || node.extra?.parenthesized) {
              return node;
            }
            const {
              start
            } = node.returnType;
            const hasInvalidParams = result.error != null && this.state.errors.slice(state.errors.length).some((error) => tsIsInvalidArrowParamsError(error, start));
            const isUnambiguous = node.typeParameters ? this.hasPlugin("jsx") : tsHasUnambiguousArrowParams(node.params);
            if (!hasInvalidParams && (allowsReturnType || this.match(10)) || isUnambiguous && !(hasInvalidParams && node.async)) {
              if (result.error && !(this.optionFlags & 4096)) {
                throw result.error;
              }
              return node;
            }
          }
          this.noArrowAt.add(startPos);
          this.state = state;
          this.state.tokensLength = tokensLength;
        }
        return this.tsParseMaybeAssign(refExpressionErrors, isParenItem);
      }
      tsParseMaybeAssign(refExpressionErrors, isParenItem) {
        let state;
        let jsx2;
        let typeCast;
        if (this.hasPlugin("jsx") && (this.match(141) || this.match(43))) {
          state = this.state.clone();
          jsx2 = this.tryParse(() => super.parseMaybeAssign(refExpressionErrors, isParenItem), state);
          if (!jsx2.error) return jsx2.node;
          const {
            context
          } = this.state;
          const currentContext = context[context.length - 1];
          if (currentContext === types.j_oTag || currentContext === types.j_expr) {
            context.pop();
          }
        }
        if (!jsx2?.error && !this.match(43)) {
          return super.parseMaybeAssign(refExpressionErrors, isParenItem);
        }
        if (!state || state === this.state) state = this.state.clone();
        let typeParameters;
        const arrow = this.tryParse((abort) => {
          const startPos = this.state.start;
          if (this.noArrowAt.has(startPos)) abort();
          const allowsReturnType = !this.match(43) || this.state.tsArrowReturnTypeAllowed;
          const isRestricted = this.tsIsArrowReturnTypeRestrictedAt(startPos);
          typeParameters = this.tsParseTypeParameters(this.tsParseConstModifier);
          let expr;
          if (isRestricted) {
            const paramsStartPos = this.state.start;
            this.tsArrowReturnTypeAt.delete(paramsStartPos);
            try {
              expr = this.tsParseWithRestrictedArrowReturnType(() => super.parseMaybeAssign(refExpressionErrors, isParenItem), allowsReturnType, true);
            } finally {
              const returnTypeStart = this.tsArrowReturnTypeAt.get(paramsStartPos);
              if (returnTypeStart !== void 0) {
                this.tsArrowReturnTypeAt.set(startPos, returnTypeStart);
              }
            }
          } else {
            expr = super.parseMaybeAssign(refExpressionErrors, isParenItem);
          }
          if (expr.type !== "ArrowFunctionExpression" || expr.extra?.parenthesized) {
            abort();
          }
          if (typeParameters?.params.length !== 0) {
            this.resetStartLocationFromNode(expr, typeParameters);
          }
          expr.typeParameters = typeParameters;
          if (this.hasPlugin("jsx") && expr.typeParameters.params.length === 1 && !expr.typeParameters.extra?.trailingComma) {
            const parameter = expr.typeParameters.params[0];
            if (!parameter.constraint) {
              this.raise(TSErrors.SingleTypeParameterWithoutTrailingComma, this.optionFlags & 256 ? createPositionWithColumnOffset(parameter.loc.end, 1) : parameter, {
                typeParameterName: parameter.name.name
              });
            }
          }
          return expr;
        }, state);
        if (jsx2 && arrow.node && arrow.error && !(this.optionFlags & 4096)) {
          throw arrow.error;
        }
        if (arrow.error && this.tsShouldKeepArrowErrorAt(arrow.error, state.start)) {
          if (!arrow.node) throw arrow.error;
          this.state = arrow.failState;
          if (typeParameters) this.reportReservedArrowTypeParam(typeParameters);
          return arrow.node;
        }
        if (!arrow.error && !arrow.aborted) {
          if (typeParameters) this.reportReservedArrowTypeParam(typeParameters);
          return arrow.node;
        }
        if (!jsx2) {
          assert(!this.hasPlugin("jsx"));
          typeCast = this.tryParse(() => super.parseMaybeAssign(refExpressionErrors, isParenItem), state);
          if (!typeCast.error) return typeCast.node;
        }
        if (jsx2?.node) {
          this.state = jsx2.failState;
          return jsx2.node;
        }
        if (arrow.node) {
          this.state = arrow.failState;
          if (typeParameters) this.reportReservedArrowTypeParam(typeParameters);
          return arrow.node;
        }
        if (typeCast?.node) {
          this.state = typeCast.failState;
          return typeCast.node;
        }
        throw jsx2?.error || arrow.error || typeCast?.error;
      }
      reportReservedArrowTypeParam(node) {
        if (node.params.length === 1 && !node.params[0].constraint && !node.extra?.trailingComma && this.getPluginOption("typescript", "disallowAmbiguousJSXLike")) {
          this.raise(TSErrors.ReservedArrowTypeParam, node);
        }
      }
      parseMaybeUnary(refExpressionErrors, sawUnary) {
        if (!this.hasPlugin("jsx") && this.match(43)) {
          return this.tsParseTypeAssertion();
        }
        return super.parseMaybeUnary(refExpressionErrors, sawUnary);
      }
      parseArrow(node) {
        if (this.match(10)) {
          const startPos = this.offsetToSourcePos(node.start);
          if (this.noArrowAt.has(startPos)) return;
          const returnTypeStart = this.sourceToOffsetPos(this.state.start);
          const result = this.tryParse((abort) => {
            const returnType = this.tsParseTypeOrTypePredicateAnnotation(10);
            if (this.canInsertSemicolon() || !this.match(15)) abort();
            return returnType;
          });
          if (result.aborted) return;
          if (!result.thrown) {
            if (result.error) this.state = result.failState;
            node.returnType = result.node;
            if (this.tsIsArrowReturnTypeRestrictedAt(startPos)) {
              this.tsArrowReturnTypeAt.set(startPos, returnTypeStart);
            }
          }
        }
        return super.parseArrow(node);
      }
      parseFunctionParamType(param) {
        if (this.eat(13)) {
          param.optional = true;
        }
        const type = this.tsTryParseTypeAnnotation();
        if (type) param.typeAnnotation = type;
        this.resetEndLocation(param);
        return param;
      }
      isAssignable(node, isBinding) {
        switch (node.type) {
          case "TSTypeCastExpression":
            return this.isAssignable(node.expression, isBinding);
          case "TSParameterProperty":
            return true;
          default:
            return super.isAssignable(node, isBinding);
        }
      }
      toAssignable(node, isLHS = false) {
        if (tsIsTypeCast(node)) {
          if (isLHS) {
            this.expressionScope.recordArrowParameterBindingError(TSErrors.UnexpectedTypeCastInParameter, node);
          } else {
            this.raiseOnce(TSErrors.UnexpectedTypeCastInParameter, node);
          }
          this.toAssignable(node.expression, isLHS);
          return;
        }
        switch (node.type) {
          case "ParenthesizedExpression":
            this.toAssignableParenthesizedExpression(node, isLHS);
            break;
          case "AssignmentExpression":
            if (!isLHS && node.left.type === "TSTypeCastExpression") {
              node.left = this.typeCastToParameter(node.left);
            }
          default:
            super.toAssignable(node, isLHS);
        }
      }
      toAssignableParenthesizedExpression(node, isLHS) {
        if (tsIsTypeCast(node.expression) || node.expression.type === "ParenthesizedExpression") {
          this.toAssignable(node.expression, isLHS);
        } else {
          super.toAssignable(node, isLHS);
        }
      }
      checkToRestConversion(node, allowPattern) {
        if (tsIsTypeCast(node)) {
          this.checkToRestConversion(node.expression, false);
        } else {
          super.checkToRestConversion(node, allowPattern);
        }
      }
      isValidLVal(type, disallowCallExpression, isUnparenthesizedInAssign, binding) {
        switch (type) {
          case "TSTypeCastExpression":
            return true;
          case "TSParameterProperty":
            return "parameter";
          case "TSNonNullExpression":
            return "expression";
          case "TSAsExpression":
          case "TSSatisfiesExpression":
          case "TSTypeAssertion":
            return (binding !== 64 || !isUnparenthesizedInAssign) && ["expression", true];
          default:
            return super.isValidLVal(type, disallowCallExpression, isUnparenthesizedInAssign, binding);
        }
      }
      parseBindingAtom() {
        if (this.state.type === 74) {
          return this.parseIdentifier(true);
        }
        return super.parseBindingAtom();
      }
      parseMaybeDecoratorArguments(expr, startLoc) {
        if (this.match(43) || this.match(47)) {
          const typeArguments = this.tsParseTypeArgumentsInExpression();
          if (this.match(6)) {
            const call = super.parseMaybeDecoratorArguments(expr, startLoc);
            call.typeArguments = typeArguments;
            return call;
          }
          this.unexpected(null, 6);
        }
        return super.parseMaybeDecoratorArguments(expr, startLoc);
      }
      checkCommaAfterRest(close) {
        if (this.state.isAmbientContext && this.match(8) && this.lookaheadCharCode() === close) {
          this.next();
          return false;
        }
        return super.checkCommaAfterRest(close);
      }
      isClassMethod() {
        return this.match(43) || super.isClassMethod();
      }
      isClassProperty() {
        return this.match(31) || this.match(10) || super.isClassProperty();
      }
      parseMaybeDefault(startLoc, left) {
        const node = super.parseMaybeDefault(startLoc, left);
        if (node.type === "AssignmentPattern" && node.typeAnnotation && node.right.start < node.typeAnnotation.start) {
          this.raise(TSErrors.TypeAnnotationAfterAssign, node.typeAnnotation);
        }
        return node;
      }
      getTokenFromCode(code2) {
        if (this.state.inType) {
          if (code2 === 62) {
            this.finishOp(44, 1);
            return;
          }
          if (code2 === 60) {
            this.finishOp(43, 1);
            return;
          }
        }
        super.getTokenFromCode(code2);
      }
      reScan_lt_gt() {
        const {
          type
        } = this.state;
        if (type === 43) {
          this.state.pos -= 1;
          this.readToken_lt();
        } else if (type === 44) {
          this.state.pos -= 1;
          this.readToken_gt();
        }
      }
      reScan_lt() {
        const {
          type
        } = this.state;
        if (type === 47) {
          this.state.pos -= 2;
          this.finishOp(43, 1);
          return 43;
        }
        return type;
      }
      toAssignableListItem(exprList, index, isLHS) {
        const node = exprList[index];
        if (node.type === "TSTypeCastExpression") {
          exprList[index] = this.typeCastToParameter(node);
        }
        super.toAssignableListItem(exprList, index, isLHS);
      }
      typeCastToParameter(node) {
        node.expression.typeAnnotation = node.typeAnnotation;
        this.resetEndLocationFromNode(node.expression, node.typeAnnotation);
        return node.expression;
      }
      shouldParseArrow(params) {
        if (this.match(10)) {
          return params.every((expr) => this.isAssignable(expr, true));
        }
        return super.shouldParseArrow(params);
      }
      parseAsyncArrowHead(startLoc) {
        if (!this.match(10)) return super.parseAsyncArrowHead(startLoc);
        const returnTypeStart = this.sourceToOffsetPos(this.state.start);
        const result = this.tryParse((abort) => {
          const returnType = this.tsParseTypeAnnotation();
          if (!this.match(15)) abort();
          return returnType;
        });
        if (result.aborted || result.thrown) return void 0;
        if (result.error) this.state = result.failState;
        const startPos = this.offsetToSourcePos(startLoc.index);
        if (this.tsIsArrowReturnTypeRestrictedAt(startPos)) {
          this.tsArrowReturnTypeAt.set(startPos, returnTypeStart);
        }
        const node = this.startNodeAt(startLoc);
        node.returnType = result.node;
        return node;
      }
      atPossibleAsyncArrow(base2) {
        return super.atPossibleAsyncArrow(base2) && !this.noArrowAt.has(this.offsetToSourcePos(base2.start));
      }
      parseMaybeConditional(refExpressionErrors) {
        if (!this.tsIsArrowReturnTypeRestrictedAt(this.state.start)) {
          return super.parseMaybeConditional(refExpressionErrors);
        }
        const allowsReturnType = this.state.tsArrowReturnTypeAllowed;
        const expr = super.parseMaybeConditional(refExpressionErrors);
        if (tokenIsAssignment(this.state.type)) {
          this.tsRestrictArrowReturnTypeAt(this.nextTokenStart(), allowsReturnType);
        }
        return expr;
      }
      parseArrowExpression(node, params, isAsync, trailingCommaLoc) {
        const startPos = this.offsetToSourcePos(node.start);
        if (this.tsIsArrowReturnTypeRestrictedAt(startPos)) {
          const genericParams = this.state.tsGenericArrowParams;
          const parse2 = () => super.parseArrowExpression(node, params, isAsync, trailingCommaLoc);
          return this.tsParseWithRestrictedArrowReturnType(genericParams && node.returnType ? () => this.tsParseWithDeferredArrowErrors(parse2) : parse2, this.state.tsArrowReturnTypeAllowed || !genericParams && tsHasUnambiguousArrowParams(params));
        }
        return super.parseArrowExpression(node, params, isAsync, trailingCommaLoc);
      }
      canHaveLeadingDecorator() {
        return super.canHaveLeadingDecorator() || this.isAbstractClass();
      }
      jsxParseOpeningElementAfterName(node) {
        if (this.match(43) || this.match(47)) {
          const typeArguments = this.tsTryParseAndCatch(() => this.tsParseTypeArgumentsInExpression());
          if (typeArguments) {
            node.typeArguments = typeArguments;
          }
        }
        return super.jsxParseOpeningElementAfterName(node);
      }
      getGetterSetterExpectedParamCount(method) {
        const baseCount = super.getGetterSetterExpectedParamCount(method);
        const params = this.getObjectOrClassMethodParams(method);
        const firstParam = params[0];
        const hasContextParam = firstParam && this.isThisParam(firstParam);
        return hasContextParam ? baseCount + 1 : baseCount;
      }
      parseCatchClauseParam() {
        const param = super.parseCatchClauseParam();
        const type = this.tsTryParseTypeAnnotation();
        if (type) {
          param.typeAnnotation = type;
          this.resetEndLocation(param);
        }
        return param;
      }
      tsInAmbientContext(cb) {
        const {
          isAmbientContext: oldIsAmbientContext,
          strict: oldStrict
        } = this.state;
        this.state.isAmbientContext = true;
        this.state.strict = false;
        try {
          return cb();
        } finally {
          this.state.isAmbientContext = oldIsAmbientContext;
          this.state.strict = oldStrict;
        }
      }
      parseClass(node, isStatement, optionalId) {
        const oldInAbstractClass = this.state.inAbstractClass;
        this.state.inAbstractClass = !!node.abstract;
        try {
          return super.parseClass(node, isStatement, optionalId);
        } finally {
          this.state.inAbstractClass = oldInAbstractClass;
        }
      }
      tsParseAbstractDeclaration(node, decorators) {
        if (this.match(76)) {
          node.abstract = true;
          return this.maybeTakeDecorators(decorators, this.parseClass(node, true, false));
        } else if (this.isContextual(128)) {
          if (!this.hasFollowingLineBreak()) {
            node.abstract = true;
            this.raise(TSErrors.NonClassMethodPropertyHasAbstractModifier, node);
            return this.tsParseInterfaceDeclaration(node);
          } else {
            return null;
          }
        }
        throw this.unexpected(null, 76);
      }
      parseMethod(node, isGenerator, isAsync, isConstructor, allowDirectSuper, type, inClassScope) {
        const method = super.parseMethod(node, isGenerator, isAsync, isConstructor, allowDirectSuper, type, inClassScope);
        if (method.abstract || method.type === "TSAbstractMethodDefinition") {
          const hasEstreePlugin = this.hasPlugin("estree");
          const methodFn = hasEstreePlugin ? method.value : method;
          if (methodFn.body) {
            const {
              key
            } = method;
            this.raise(TSErrors.AbstractMethodHasImplementation, method, {
              methodName: key.type === "Identifier" && !method.computed ? key.name : `[${this.input.slice(this.offsetToSourcePos(key.start), this.offsetToSourcePos(key.end))}]`
            });
          }
        }
        return method;
      }
      tsParseTypeParameterName() {
        return this.parseIdentifier();
      }
      shouldParseAsAmbientContext() {
        return !!this.getPluginOption("typescript", "dts");
      }
      parse() {
        if (this.shouldParseAsAmbientContext()) {
          this.state.isAmbientContext = true;
        }
        return super.parse();
      }
      getExpression() {
        if (this.shouldParseAsAmbientContext()) {
          this.state.isAmbientContext = true;
        }
        return super.getExpression();
      }
      parseExportSpecifier(node, isString, isInTypeExport, isMaybeTypeOnly) {
        if (!isString && isMaybeTypeOnly) {
          this.parseTypeOnlyExportSpecifier(node, isInTypeExport);
          return this.finishNode(node, "ExportSpecifier");
        }
        node.exportKind = "value";
        return super.parseExportSpecifier(node, isString, isInTypeExport, isMaybeTypeOnly);
      }
      parseImportSpecifier(specifier, importedIsString, isInTypeOnlyImport, isMaybeTypeOnly) {
        if (!importedIsString && isMaybeTypeOnly) {
          this.parseTypeOnlyImportSpecifier(specifier);
          return this.finishNode(specifier, "ImportSpecifier");
        }
        specifier.importKind = "value";
        return super.parseImportSpecifier(specifier, importedIsString, isInTypeOnlyImport, isMaybeTypeOnly);
      }
      checkImportSpecifier(specifier, isInTypeOnlyImport) {
        const hasTypeSpecifier = specifier.importKind === "type";
        if (hasTypeSpecifier && isInTypeOnlyImport) {
          this.raise(TSErrors.TypeModifierIsUsedInTypeImports, specifier);
        }
        super.checkImportSpecifier(specifier, isInTypeOnlyImport, hasTypeSpecifier || isInTypeOnlyImport ? 4098 : 4096);
      }
      parseTypeOnlyImportSpecifier(node) {
        let leftOfAs = node.imported;
        let hasTypeSpecifier = false;
        if (this.isContextual(90)) {
          const firstAs = this.parseIdentifier();
          if (this.isContextual(90)) {
            const secondAs = this.parseIdentifier();
            if (tokenIsKeywordOrIdentifier(this.state.type)) {
              hasTypeSpecifier = true;
              leftOfAs = firstAs;
              node.local = this.parseIdentifier();
            } else {
              node.local = secondAs;
            }
          } else if (tokenIsKeywordOrIdentifier(this.state.type)) {
            node.local = this.parseIdentifier();
          } else {
            hasTypeSpecifier = true;
            leftOfAs = firstAs;
          }
        } else if (this.tsIsStartOfModuleExportName()) {
          hasTypeSpecifier = true;
          leftOfAs = this.parseModuleExportName();
        }
        node.imported = leftOfAs;
        node.importKind = hasTypeSpecifier ? "type" : "value";
        node.local ??= this.eatContextual(90) ? this.parseIdentifier() : this.cloneIdentifier(node.imported);
      }
      parseTypeOnlyExportSpecifier(node, isInTypeOnly) {
        const local = node.local;
        let hasTypeSpecifier = false;
        if (this.isContextual(90)) {
          const firstAs = this.parseIdentifier();
          if (this.isContextual(90)) {
            const secondAs = this.parseIdentifier();
            if (this.tsIsStartOfModuleExportName()) {
              hasTypeSpecifier = true;
              node.local = firstAs;
              node.exported = this.parseModuleExportName();
            } else {
              node.exported = secondAs;
            }
          } else if (this.tsIsStartOfModuleExportName()) {
            node.exported = this.parseModuleExportName();
          } else {
            hasTypeSpecifier = true;
            node.local = firstAs;
          }
        } else if (this.tsIsStartOfModuleExportName()) {
          hasTypeSpecifier = true;
          node.local = this.parseModuleExportName();
        }
        if (hasTypeSpecifier && isInTypeOnly) {
          this.raise(TSErrors.TypeModifierIsUsedInTypeExports, local);
        }
        node.exportKind = hasTypeSpecifier ? "type" : "value";
        node.exported ??= this.eatContextual(90) ? this.parseModuleExportName() : this.isStringModuleExportName(node.local) ? this.cloneStringLiteral(node.local) : this.cloneIdentifier(node.local);
      }
      tsIsStartOfModuleExportName() {
        return tokenIsKeywordOrIdentifier(this.state.type) || this.match(133);
      }
      fillOptionalPropertiesForTSESLint(node) {
        switch (node.type) {
          case "ImportDeclaration":
            node.phase ??= null;
            return;
          case "ExpressionStatement":
            node.directive ??= void 0;
            return;
          case "RestElement":
            node.value = void 0;
          case "Identifier":
          case "ArrayPattern":
          case "AssignmentPattern":
          case "ObjectPattern":
            node.decorators ??= [];
            node.optional ??= false;
            node.typeAnnotation ??= void 0;
            return;
          case "TSParameterProperty":
            node.accessibility ??= void 0;
            node.decorators ??= [];
            node.override ??= false;
            node.readonly ??= false;
            node.static ??= false;
            return;
          case "TSEmptyBodyFunctionExpression":
            node.body = null;
          case "TSDeclareFunction":
          case "FunctionDeclaration":
          case "FunctionExpression":
          case "ClassMethod":
          case "ClassPrivateMethod":
            node.declare ??= false;
            node.returnType ??= void 0;
            node.typeParameters ??= void 0;
            return;
          case "Property":
            node.optional ??= false;
            return;
          case "TSMethodSignature":
          case "TSPropertySignature":
            node.optional ??= false;
          case "TSIndexSignature":
            node.accessibility ??= void 0;
            node.readonly ??= false;
            node.static ??= false;
            return;
          case "TSAbstractPropertyDefinition":
          case "PropertyDefinition":
          case "TSAbstractAccessorProperty":
          case "AccessorProperty":
            node.declare ??= false;
            node.definite ??= false;
            node.readonly ??= false;
            node.typeAnnotation ??= void 0;
          case "TSAbstractMethodDefinition":
          case "MethodDefinition":
            node.accessibility ??= void 0;
            node.decorators ??= [];
            node.override ??= false;
            node.optional ??= false;
            return;
          case "ClassExpression":
            node.id ??= null;
          case "ClassDeclaration":
            node.abstract ??= false;
            node.declare ??= false;
            node.decorators ??= [];
            node.implements ??= [];
            node.superTypeArguments ??= void 0;
            node.typeParameters ??= void 0;
            return;
          case "TSTypeAliasDeclaration":
          case "VariableDeclaration":
            node.declare ??= false;
            return;
          case "VariableDeclarator":
            node.definite ??= false;
            return;
          case "TSEnumDeclaration":
            node.const ??= false;
            node.declare ??= false;
            return;
          case "TSEnumMember":
            node.computed ??= false;
            return;
          case "TSImportType":
            node.qualifier ??= null;
            node.options ??= null;
            node.typeArguments ??= null;
            return;
          case "TSInterfaceDeclaration":
            node.declare ??= false;
            node.extends ??= [];
            return;
          case "TSMappedType":
            node.optional ??= false;
            node.readonly ??= void 0;
            return;
          case "TSModuleDeclaration":
            node.declare ??= false;
            node.global ??= node.kind === "global";
            return;
          case "TSTypeParameter":
            node.const ??= false;
            node.in ??= false;
            node.out ??= false;
            return;
        }
      }
      chStartsBindingIdentifierAndNotRelationalOperator(ch, pos) {
        if (isIdentifierStart(ch)) {
          keywordAndTSRelationalOperator.lastIndex = pos;
          if (keywordAndTSRelationalOperator.test(this.input)) {
            const endCh = this.codePointAtPos(keywordAndTSRelationalOperator.lastIndex);
            if (!isIdentifierChar(endCh) && endCh !== 92) {
              return false;
            }
          }
          return true;
        } else if (ch === 92) {
          return true;
        } else {
          return false;
        }
      }
      nextTokenIsIdentifierAndNotTSRelationalOperatorOnSameLine() {
        const next = this.nextTokenInLineStart();
        const nextCh = this.codePointAtPos(next);
        return this.chStartsBindingIdentifierAndNotRelationalOperator(nextCh, next);
      }
      nextTokenIsStringLiteralOnSameLine() {
        const next = this.nextTokenInLineStart();
        const nextCh = this.codePointAtPos(next);
        return nextCh === 34 || nextCh === 39;
      }
    };
    PlaceholderErrorTemplates = {
      ClassNameIsRequired: "A class name is required.",
      UnexpectedSpace: "Unexpected space in placeholder."
    };
    PlaceholderErrors = ParseErrorEnum`placeholders`(PlaceholderErrorTemplates);
    placeholders = (superClass) => class PlaceholdersParserMixin extends superClass {
      parsePlaceholder(expectedNode) {
        if (this.match(132)) {
          const node = this.startNode();
          this.next();
          this.assertNoSpace();
          node.name = super.parseIdentifier(true);
          this.assertNoSpace();
          this.expect(132);
          return this.finishPlaceholder(node, expectedNode);
        }
      }
      finishPlaceholder(node, expectedNode) {
        let placeholder = node;
        if (!placeholder.expectedNode || !placeholder.type) {
          placeholder = this.finishNode(placeholder, "Placeholder");
        }
        placeholder.expectedNode = expectedNode;
        return placeholder;
      }
      getTokenFromCode(code2) {
        if (code2 === 37 && this.input.charCodeAt(this.state.pos + 1) === 37) {
          this.finishOp(132, 2);
        } else {
          super.getTokenFromCode(code2);
        }
      }
      parseExprAtom(refExpressionErrors) {
        return this.parsePlaceholder("Expression") || super.parseExprAtom(refExpressionErrors);
      }
      parseIdentifier(liberal) {
        return this.parsePlaceholder("Identifier") || super.parseIdentifier(liberal);
      }
      checkReservedWord(word, startLoc, checkKeywords, isBinding) {
        if (word !== void 0) {
          super.checkReservedWord(word, startLoc, checkKeywords, isBinding);
        }
      }
      cloneIdentifier(node) {
        const cloned = super.cloneIdentifier(node);
        if (cloned.type === "Placeholder") {
          cloned.expectedNode = node.expectedNode;
        }
        return cloned;
      }
      cloneStringLiteral(node) {
        if (node.type === "Placeholder") {
          return this.cloneIdentifier(node);
        }
        return super.cloneStringLiteral(node);
      }
      parseBindingAtom() {
        return this.parsePlaceholder("Pattern") || super.parseBindingAtom();
      }
      isValidLVal(type, disallowCallExpression, isParenthesized, binding) {
        return type === "Placeholder" || super.isValidLVal(type, disallowCallExpression, isParenthesized, binding);
      }
      toAssignable(node, isLHS) {
        if (node && node.type === "Placeholder" && node.expectedNode === "Expression") {
          node.expectedNode = "Pattern";
        } else {
          super.toAssignable(node, isLHS);
        }
      }
      chStartsBindingIdentifier(ch, pos) {
        if (super.chStartsBindingIdentifier(ch, pos)) {
          return true;
        }
        const next = this.nextTokenStart();
        if (this.input.charCodeAt(next) === 37 && this.input.charCodeAt(next + 1) === 37) {
          return true;
        }
        return false;
      }
      verifyBreakContinue(node, isBreak) {
        if (node.label?.type === "Placeholder") return;
        super.verifyBreakContinue(node, isBreak);
      }
      parseExpressionStatement(node, expr, flags) {
        if (expr.type !== "Placeholder" || expr.extra?.parenthesized) {
          return super.parseExpressionStatement(node, expr, flags);
        }
        if (this.match(10)) {
          const stmt = node;
          stmt.label = this.finishPlaceholder(expr, "Identifier");
          this.next();
          stmt.body = flags & 8 ? super.parseStatementOrSloppyAnnexBFunctionDeclaration(true) : super.parseStatement();
          return this.finishNode(stmt, "LabeledStatement");
        }
        this.semicolon();
        const stmtPlaceholder = node;
        stmtPlaceholder.name = expr.name;
        return this.finishPlaceholder(stmtPlaceholder, "Statement");
      }
      parseBlock(allowDirectives, createNewLexicalScope, afterBlockParse) {
        return this.parsePlaceholder("BlockStatement") || super.parseBlock(allowDirectives, createNewLexicalScope, afterBlockParse);
      }
      parseFunctionId(requireId) {
        return this.parsePlaceholder("Identifier") || super.parseFunctionId(requireId);
      }
      parseClass(node, isStatement, optionalId) {
        const type = isStatement ? "ClassDeclaration" : "ClassExpression";
        this.next();
        const oldStrict = this.state.strict;
        const placeholder = this.parsePlaceholder("Identifier");
        if (placeholder) {
          if (this.match(77) || this.match(132) || this.match(2)) {
            node.id = placeholder;
          } else if (optionalId || !isStatement) {
            node.id = null;
            node.body = this.finishPlaceholder(placeholder, "ClassBody");
            return this.finishNode(node, type);
          } else {
            throw this.raise(PlaceholderErrors.ClassNameIsRequired, this.state.startLoc);
          }
        } else {
          this.parseClassId(node, isStatement, optionalId);
        }
        super.parseClassSuper(node);
        node.body = this.parsePlaceholder("ClassBody") || super.parseClassBody(!!node.superClass, oldStrict);
        return this.finishNode(node, type);
      }
      parseExport(node, decorators) {
        const placeholder = this.parsePlaceholder("Identifier");
        if (!placeholder) return super.parseExport(node, decorators);
        const node2 = node;
        if (!this.isContextual(95) && !this.match(8)) {
          node2.specifiers = [];
          node2.source = null;
          node2.declaration = this.finishPlaceholder(placeholder, "Declaration");
          return this.finishNode(node2, "ExportNamedDeclaration");
        }
        this.expectPlugin("exportDefaultFrom");
        const specifier = this.startNode();
        specifier.exported = placeholder;
        node2.specifiers = [this.finishNode(specifier, "ExportDefaultSpecifier")];
        return super.parseExport(node2, decorators);
      }
      isExportDefaultSpecifier() {
        if (this.match(61)) {
          const next = this.nextTokenStart();
          if (this.isUnparsedContextual(next, "from")) {
            if (this.input.startsWith(tokenLabelName(132), this.hasPlugin("exportDefaultFrom") ? this.nextTokenStartSince(next + 4) : this.nextTokenInLineStartSince(next + 4))) {
              return true;
            }
          }
        }
        return super.isExportDefaultSpecifier();
      }
      maybeParseExportDefaultSpecifier(node, maybeDefaultIdentifier) {
        if (node.specifiers?.length) {
          return true;
        }
        return super.maybeParseExportDefaultSpecifier(node, maybeDefaultIdentifier);
      }
      checkNamedExport() {
      }
      parseImport(node) {
        const placeholder = this.parsePlaceholder("Identifier");
        if (!placeholder) return super.parseImport(node);
        node.specifiers = [];
        if (!this.isContextual(95) && !this.match(8)) {
          node.source = this.finishPlaceholder(placeholder, "StringLiteral");
          this.semicolon();
          return this.finishNode(node, "ImportDeclaration");
        }
        const specifier = this.startNodeAtNode(placeholder);
        specifier.local = placeholder;
        node.specifiers.push(this.finishNode(specifier, "ImportDefaultSpecifier"));
        if (this.eat(8)) {
          const hasStarImport = this.maybeParseStarImportSpecifier(node);
          if (!hasStarImport) this.parseNamedOrFilteredImportSpecifiers(node);
        }
        this.expectContextual(95);
        node.source = this.parseImportSource();
        this.semicolon();
        return this.finishNode(node, "ImportDeclaration");
      }
      parseImportSource() {
        return this.parsePlaceholder("StringLiteral") || super.parseImportSource();
      }
      assertNoSpace() {
        if (this.state.start > this.offsetToSourcePos(this.state.lastTokEndLoc.index)) {
          this.raise(PlaceholderErrors.UnexpectedSpace, this.state.lastTokEndLoc);
        }
      }
    };
    v8intrinsic = (superClass) => class V8IntrinsicMixin extends superClass {
      parseV8Intrinsic() {
        if (this.match(50)) {
          const v8IntrinsicStartLoc = this.state.startLoc;
          const node = this.startNode();
          this.next();
          if (tokenIsIdentifier(this.state.type)) {
            this.setLoc(this.state.startLoc);
            const name = this.parseIdentifierName();
            const identifier = this.createIdentifier(node, name);
            this.castNodeTo(identifier, "V8IntrinsicIdentifier");
            if (this.match(6)) {
              return identifier;
            }
          }
          this.unexpected(v8IntrinsicStartLoc);
        }
      }
      parseExprAtom(refExpressionErrors) {
        return this.parseV8Intrinsic() || super.parseExprAtom(refExpressionErrors);
      }
    };
    PIPELINE_PROPOSALS = ["fsharp", "hack"];
    TOPIC_TOKENS = ["^^", "@@", "^", "%", "#"];
    mixinPlugins = {
      estree,
      jsx,
      flow,
      typescript,
      v8intrinsic,
      placeholders
    };
    mixinPluginNames = Object.keys(mixinPlugins);
    Parser = class extends StatementParser {
      constructor(options, input, pluginsMap) {
        const normalizedOptions = getOptions(options);
        super(normalizedOptions, input);
        this.options = normalizedOptions;
        this.initializeScopes();
        this.plugins = pluginsMap;
        this.filename = normalizedOptions.sourceFilename;
        this.startIndex = normalizedOptions.startIndex;
        let optionFlags = 0;
        if (normalizedOptions.allowAwaitOutsideFunction) {
          optionFlags |= 1;
        }
        if (normalizedOptions.allowReturnOutsideFunction) {
          optionFlags |= 2;
        }
        if (normalizedOptions.allowImportExportEverywhere) {
          optionFlags |= 8;
        }
        if (normalizedOptions.allowSuperOutsideMethod) {
          optionFlags |= 16;
        }
        if (normalizedOptions.allowUndeclaredExports) {
          optionFlags |= 64;
        }
        if (normalizedOptions.allowNewTargetOutsideFunction) {
          optionFlags |= 4;
        }
        if (normalizedOptions.allowYieldOutsideFunction) {
          optionFlags |= 32;
        }
        if (normalizedOptions.ranges) {
          optionFlags |= 128;
        }
        if (normalizedOptions.locations === true) {
          optionFlags |= 256;
        }
        if (normalizedOptions.tokens) {
          optionFlags |= 512;
        }
        if (normalizedOptions.createImportExpressions) {
          optionFlags |= 1024;
        }
        if (normalizedOptions.createParenthesizedExpressions) {
          optionFlags |= 2048;
        }
        if (normalizedOptions.errorRecovery) {
          optionFlags |= 4096;
        }
        if (normalizedOptions.attachComment) {
          optionFlags |= 8192;
        }
        if (normalizedOptions.annexB) {
          optionFlags |= 16384;
        }
        this.optionFlags = optionFlags;
      }
      getScopeHandler() {
        return ScopeHandler;
      }
      parse() {
        this.enterInitialScopes();
        const file = this.startNode();
        const program = this.startNode();
        this.nextToken();
        file.errors = [];
        const result = this.parseTopLevel(file, program);
        result.errors = this.state.errors;
        result.comments.length = this.state.commentsLen;
        return result;
      }
    };
    tokTypes = generateExportedTokenTypes(tt);
    parserClassCache = /* @__PURE__ */ new Map();
  }
});

// src/rolelock-src/core/ts/parse.mjs
function pluginsFor(path4) {
  const ext = path4.slice(path4.lastIndexOf(".")).toLowerCase();
  if (ext === ".tsx") return ["typescript", "jsx"];
  if (ext === ".ts" || ext === ".mts" || ext === ".cts") return ["typescript"];
  return ["jsx"];
}
function parseTs(path4, text2, limits = TS_LIMITS) {
  const pre = preParseCheck(text2, limits);
  if (pre) return { ok: false, code: pre.code, line: pre.line, col: 1 };
  try {
    const ast = parse(text2, { sourceType: "module", plugins: pluginsFor(path4), errorRecovery: false, attachComment: false });
    if (ast.errors && ast.errors.length) {
      const e = ast.errors[0];
      return { ok: false, code: "syntax", line: e.loc?.line ?? 1, col: (e.loc?.column ?? 0) + 1 };
    }
    return { ok: true, ast };
  } catch (e) {
    if (e instanceof RangeError) return { ok: false, code: "too-deep", line: 1, col: 1 };
    return { ok: false, code: "syntax", line: e?.loc?.line ?? 1, col: (e?.loc?.column ?? 0) + 1 };
  }
}
var TS_LIMITS;
var init_parse2 = __esm({
  "src/rolelock-src/core/ts/parse.mjs"() {
    init_lib();
    init_parse();
    TS_LIMITS = Object.freeze({ maxBytes: 1024 * 1024, maxDepth: 300, maxTokens: 3e5 });
  }
});

// src/rolelock-src/core/prompts.mjs
function safeName(name, at = null) {
  const s2 = String(name ?? "");
  if (NAME_ALLOWLIST.test(s2)) return s2;
  const where2 = at ? safePath(at, null) : null;
  return where2 ? `an unusual name at ${where2}` : "an unusual name";
}
function safePath(p, fallback = "a file with an unusual name") {
  const s2 = String(p ?? "");
  const colon = s2.lastIndexOf(":");
  const file = colon > 0 && /^[0-9]{1,7}$/.test(s2.slice(colon + 1)) ? s2.slice(0, colon) : s2;
  const line = file === s2 ? "" : s2.slice(colon);
  return PATH_SAFE.test(file) && !file.split("/").includes("..") ? `${file}${line}` : fallback;
}
function lintPrompt(text2) {
  const problems = [];
  const t = String(text2);
  const lower = t.toLowerCase();
  if (t.includes("![")) problems.push("image-markdown");
  for (const m of t.matchAll(/https?:\/\/[^\s)`'"]{1,300}/g)) if (!ALLOWED_URLS.includes(m[0].replace(/[.,;]$/, ""))) problems.push("url-not-allowlisted");
  if (/(disable|turn off|switch off)\s+(row level security|rls)\b/.test(lower) && !/(don't|do not|never)\s+(disable|turn|switch)/.test(lower)) problems.push("advises-disabling-rls");
  if (/verify_jwt\s*=\s*false/.test(lower) && !lower.includes("auth: 'user'")) problems.push("advises-verify-jwt-off");
  if (/(secret|service[_ -]role) key (in|into|to) (the )?(client|browser|frontend)/.test(lower) && !/(never|don't|do not)/.test(lower)) problems.push("advises-secret-key-in-client");
  if (/npx rolelock(?!@)/.test(t)) problems.push("unpinned-rerun");
  return problems;
}
var NAME_ALLOWLIST, PATH_SAFE, ALLOWED_URLS;
var init_prompts = __esm({
  "src/rolelock-src/core/prompts.mjs"() {
    NAME_ALLOWLIST = /^[A-Za-z_][A-Za-z0-9_$]{0,62}$/;
    PATH_SAFE = /^[A-Za-z0-9_./@+-]{1,200}$/;
    ALLOWED_URLS = ["https://supabase.com/docs/guides/database/postgres/column-level-security", "https://supabase.com/docs/guides/functions/auth"];
  }
});

// src/rolelock-src/io/read-file.mjs
import fs from "node:fs";
function readBoundedBytes(file, maxBytes) {
  const flags = fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
  let fd;
  try {
    fd = fs.openSync(file, flags);
  } catch {
    return null;
  }
  try {
    const st = fs.fstatSync(fd);
    if (!st.isFile() || st.size > maxBytes) return null;
    const lst = fs.lstatSync(file);
    if (lst.isSymbolicLink() || lst.ino && st.ino && (lst.ino !== st.ino || lst.dev !== st.dev)) return null;
    const buf = Buffer.alloc(st.size);
    let off = 0;
    while (off < st.size) {
      const n = fs.readSync(fd, buf, off, st.size - off, off);
      if (n <= 0) break;
      off += n;
    }
    return buf.subarray(0, off);
  } catch {
    return null;
  } finally {
    fs.closeSync(fd);
  }
}
var init_read_file = __esm({
  "src/rolelock-src/io/read-file.mjs"() {
  }
});

// src/rolelock-src/core/ids.mjs
var init_ids = __esm({
  "src/rolelock-src/core/ids.mjs"() {
    init_util();
  }
});

// src/rolelock-src/io/ignore.mjs
var init_ignore = __esm({
  "src/rolelock-src/io/ignore.mjs"() {
    init_ids();
  }
});

// src/rolelock-src/io/walk.mjs
import path from "node:path";
function refuseRoot(p) {
  const s2 = String(p ?? "");
  if (!s2) return "empty-path";
  if (s2.startsWith("\\\\") || s2.startsWith("//")) return "unc-or-device-path";
  if (WIN_RESERVED.test(path.win32.basename(s2)) || WIN_RESERVED.test(path.posix.basename(s2))) return "reserved-name";
  if (s2.includes(String.fromCharCode(0))) return "bad-path";
  return null;
}
var WALK_LIMITS, WIN_RESERVED;
var init_walk = __esm({
  "src/rolelock-src/io/walk.mjs"() {
    init_ignore();
    init_util();
    init_projects();
    WALK_LIMITS = Object.freeze({ maxEntries: 2e5, maxFiles: 5e3, maxFileBytes: 4 * 1024 * 1024, maxTotalBytes: 64 * 1024 * 1024, maxDepth: 40 });
    WIN_RESERVED = /^(con|prn|aux|nul|com[0-9]|lpt[0-9])(\..*)?$/i;
  }
});

// src/rolelock-src/io/load-bundle.mjs
import fs2 from "node:fs";
import { fileURLToPath } from "node:url";
function parserWasmPath() {
  return fileURLToPath(new URL(`./${WASM_FILE}`, import.meta.url));
}
function loadParserWasm() {
  const file = parserWasmPath();
  return { file, bytes: fs2.readFileSync(file) };
}
var WASM_FILE;
var init_load_bundle = __esm({
  "src/rolelock-src/io/load-bundle.mjs"() {
    WASM_FILE = "libpg-query.wasm";
  }
});

// src/rolelock.mjs
var init_rolelock = __esm({
  "src/rolelock.mjs"() {
    init_parse();
    init_state();
    init_ast();
    init_projects();
    init_parse2();
    init_util();
    init_prompts();
    init_read_file();
    init_walk();
    init_load_bundle();
  }
});

// src/walk.mjs
var walk_exports = {};
__export(walk_exports, {
  LIMITS: () => LIMITS,
  WalkError: () => WalkError,
  decode: () => decode,
  kindOf: () => kindOf2,
  walkProject: () => walkProject
});
import fs3 from "node:fs";
import path2 from "node:path";
function kindOf2(rel) {
  const base2 = rel.slice(rel.lastIndexOf("/") + 1);
  if (/\.sql$/i.test(base2)) return "sql";
  if (/\.prisma$/i.test(base2)) return "schema";
  if (RULE_FILES.has(base2) || /\.rules$/i.test(base2)) return "rules";
  if (CODE.test(base2) && !/\.min\.js$/i.test(base2)) return "code";
  if (MANIFEST.test(base2)) return "manifest";
  return null;
}
function decode(buf) {
  if (buf.length >= 2 && buf[0] === 255 && buf[1] === 254) return normalizeText(new TextDecoder("utf-16le").decode(buf.subarray(2)));
  if (buf.length >= 2 && buf[0] === 254 && buf[1] === 255) return normalizeText(new TextDecoder("utf-16be").decode(buf.subarray(2)));
  try {
    const t = new TextDecoder("utf-8", { fatal: true }).decode(buf);
    if (t.includes("\0")) return null;
    return normalizeText(t);
  } catch {
    return null;
  }
}
function walkProject(rootArg, limits = LIMITS) {
  const refused = refuseRoot(rootArg);
  if (refused) throw new WalkError(refused);
  let root;
  try {
    root = fs3.realpathSync(path2.resolve(String(rootArg)));
    if (!fs3.statSync(root).isDirectory()) throw new WalkError("not-a-folder");
  } catch (e) {
    throw e instanceof WalkError ? e : new WalkError("not-found");
  }
  const files = [];
  const unread = [];
  let entries = 0;
  let total = 0;
  let capped = null;
  const stack = [[root, "", 0]];
  const found = [];
  const nested = [];
  while (stack.length) {
    const [abs, rel, depth] = stack.pop();
    let list;
    try {
      list = fs3.readdirSync(abs, { withFileTypes: true });
    } catch {
      unread.push({ path: rel || ".", kind: "folder", reason: "folder-unreadable" });
      continue;
    }
    list.sort((a, b) => compareBytes(a.name, b.name));
    for (const d of list) {
      if (++entries > limits.maxEntries) {
        capped = capped ?? "entries";
        break;
      }
      const r = rel ? `${rel}/${d.name}` : d.name;
      if (d.isSymbolicLink()) {
        if (kindOf2(r)) unread.push({ path: r, kind: kindOf2(r), reason: "symlink" });
        continue;
      }
      if (d.isDirectory()) {
        if (SKIP_DIRS.has(d.name)) continue;
        if (fs3.existsSync(path2.join(abs, d.name, ".git"))) {
          nested.push(r);
          continue;
        }
        if (depth + 1 > limits.maxDepth) {
          capped = capped ?? "depth";
          continue;
        }
        stack.push([path2.join(abs, d.name), r, depth + 1]);
      } else if (d.isFile()) {
        const kind = kindOf2(r);
        if (kind) found.push({ abs: path2.join(abs, d.name), rel: r, kind });
      }
    }
    if (capped === "entries") break;
  }
  found.sort((a, b) => compareBytes(a.rel, b.rel));
  const order = { sql: 0, rules: 1, schema: 2, code: 3, manifest: 4 };
  found.sort((a, b) => order[a.kind] - order[b.kind] || compareBytes(a.rel, b.rel));
  for (const f of found) {
    if (files.length >= limits.maxFiles) {
      unread.push({ path: f.rel, kind: f.kind, reason: "too-many-files" });
      if (f.kind !== "manifest") capped = capped ?? "files";
      continue;
    }
    const max = f.kind === "code" || f.kind === "manifest" ? limits.maxCodeBytes : limits.maxSqlBytes;
    let size = 0;
    try {
      size = fs3.lstatSync(f.abs).size;
    } catch {
      unread.push({ path: f.rel, kind: f.kind, reason: "open-failed" });
      continue;
    }
    if (size > max) {
      unread.push({ path: f.rel, kind: f.kind, reason: "too-large" });
      continue;
    }
    if (total + size > limits.maxTotalBytes) {
      unread.push({ path: f.rel, kind: f.kind, reason: "total-size-cap" });
      if (f.kind !== "manifest") capped = capped ?? "bytes";
      continue;
    }
    const buf = readBoundedBytes(f.abs, max);
    if (!buf) {
      unread.push({ path: f.rel, kind: f.kind, reason: "open-failed" });
      continue;
    }
    try {
      const real = fs3.realpathSync(f.abs);
      if (real !== f.abs && !real.startsWith(root + path2.sep)) {
        unread.push({ path: f.rel, kind: f.kind, reason: "outside-root" });
        continue;
      }
    } catch {
      unread.push({ path: f.rel, kind: f.kind, reason: "open-failed" });
      continue;
    }
    const text2 = decode(buf);
    if (text2 == null) {
      unread.push({ path: f.rel, kind: f.kind, reason: "not-text" });
      continue;
    }
    total += buf.length;
    files.push({ path: f.rel, kind: f.kind, text: text2 });
  }
  return { root, files, unread: unread.sort((a, b) => compareBytes(a.path, b.path)), capped, nested: nested.sort(compareBytes) };
}
var LIMITS, SKIP_DIRS, RULE_FILES, CODE, WalkError, MANIFEST;
var init_walk2 = __esm({
  "src/walk.mjs"() {
    init_rolelock();
    LIMITS = Object.freeze({ maxEntries: 2e5, maxFiles: 5e3, maxSqlBytes: 4 * 1024 * 1024, maxCodeBytes: 1024 * 1024, maxTotalBytes: 64 * 1024 * 1024, maxDepth: 40 });
    SKIP_DIRS = /* @__PURE__ */ new Set(["node_modules", ".git", ".next", ".nuxt", ".svelte-kit", ".vercel", ".netlify", ".turbo", ".cache", ".output", "dist", "build", "out", "coverage", "vendor", ".expo", "Pods", ".venv", "venv", "__pycache__", ".firebase"]);
    RULE_FILES = /* @__PURE__ */ new Set(["firestore.rules", "storage.rules", "database.rules.json", "firebase.json"]);
    CODE = /\.(ts|tsx|mts|cts|js|jsx|mjs|cjs)$/i;
    WalkError = class extends Error {
      constructor(code2) {
        super(`cannot read the folder (${code2})`);
        this.code = code2;
      }
    };
    MANIFEST = /^(package\.json|deno\.jsonc?|pubspec\.yaml|requirements[\w.-]*\.txt|pyproject\.toml|pipfile|go\.mod|gemfile|composer\.json|cargo\.toml|package\.swift|build\.gradle(\.kts)?|readme(\.\w+)?|\.env\.(example|sample|template)|config\.toml|[^/]*\.(html?|vue|svelte|astro|dart|swift|kt|py))$/i;
  }
});

// src/classify.mjs
function aboutThings(table) {
  const ws = words(table);
  const last = ws[ws.length - 1] ?? "";
  if (PERSON.test(last)) return false;
  const things = ws.filter((w) => THINGS.has(w));
  if (/^(profiles?|accounts?)$/.test(last)) return things.some((w) => !/^apps?$/.test(w));
  return things.length > 0;
}
function words(name) {
  const s2 = String(name ?? "").slice(0, 200).normalize("NFD").replace(new RegExp("\\p{M}+", "gu"), "");
  return s2.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}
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
function classifyColumn(name, type = null, tableName = null) {
  const fam = typeFamily(type);
  const out = /* @__PURE__ */ new Map();
  const add = (category, confidence, by) => {
    const cur = out.get(category);
    if (!cur || RANK[confidence] > RANK[cur.confidence]) out.set(category, { category, confidence, by });
  };
  if (fam === "inet") add("ip", "high", "type");
  if (fam === "geo") add("location", "high", "type");
  let ws = words(name);
  const compact = ws.join("");
  if (ws.length && fam !== "bool" && !META_FIRST.has(ws[0])) {
    const last = ws[ws.length - 1];
    const idRef = last === "id" && ws.length > 1 && !ID_KEEP.has(ws[ws.length - 2]);
    const whole = KEEP_WHOLE.some((run2) => run2.length <= ws.length && hasRun(ws.slice(-run2.length), run2));
    if (whole || !(META_LAST.has(last) && ws.length > 1 && (last !== "id" || idRef))) {
      for (const [category, confidence, ...run2] of RULES) {
        if (ws.length === 1 && (ws[0] === "nome" || ws[0] === "nombre")) break;
        if (!(hasRun(ws, run2) || run2.length > 1 && compact === run2.join(""))) continue;
        if (fam === "time" && category !== "dob") continue;
        if (fam === "uuid" && category !== "credential" && category !== "api_key") continue;
        if (!(["pix", "iban", "bank"].includes(run2[0]) && ws[ws.length - 1] === "key") && !(category === "health" && ws.includes("blood")) && NOT[category]?.some((w) => ws.includes(w) && !run2.includes(w))) continue;
        if (category === "credential" && run2[0] === "pin" && hasRun(ws, ["pin", "code"])) continue;
        if (fam === "number" && ["email", "name", "credential", "api_key", "message", "health", "gov_id", "address"].includes(category) && !["pincode", "zip", "zipcode", "postcode", "cep"].some((w) => ws.includes(w))) continue;
        if (fam === "date" && !["dob", "health"].includes(category)) continue;
        const professional = category === "gov_id" && /^licen[sc]e$/.test(run2[0]) && !PEOPLE_TABLES.test(String(tableName ?? "").toLowerCase());
        const medical = category === "health" && ["condition", "weight"].includes(run2[0]) && MEDICAL_TABLES.test(String(tableName ?? "").toLowerCase());
        if (run2.length === 1 && run2[0] === "card" && ws.length > 1 && !ws.some((w) => CARD.has(w))) continue;
        if (category === "payment" && run2[0] === "card" && /^(id|identity|electoral|voter|aadhaar|aadhar|pan|national)$/.test(ws[ws.indexOf("card") - 1] ?? "")) continue;
        if (category === "payment" && run2[0] === "billing" && ws.some((w) => BILLING_NOT.has(w))) continue;
        const paper = category === "gov_id" && /^(document|numero)$/.test(run2[0]) && !PEOPLE_TABLES.test(String(tableName ?? "").toLowerCase()) && !/kyc|identit|verif/i.test(String(tableName ?? ""));
        const thing = ["dob", "health"].includes(category) && aboutThings(tableName);
        add(category, professional || paper || thing ? "low" : medical ? "medium" : confidence, "name");
      }
    }
  }
  if (ws.length === 1 && ["name", "nome", "nombre"].includes(ws[0]) && fam !== "bool" && fam !== "number") {
    add("name", PEOPLE_TABLES.test(String(tableName ?? "").toLowerCase()) ? "medium" : "low", "name");
  }
  return [...out.values()].sort((a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category));
}
function classifyContainerName(name) {
  const ws = words(name);
  const out = /* @__PURE__ */ new Map();
  const hints = [
    ["gov_id", ["kyc"], ["aadhaar"], ["aadhar"], ["passport"], ["passports"], ["id", "documents"], ["id", "docs"], ["id", "proofs"], ["identity"], ["pan", "cards"], ["licenses"]],
    ["health", ["medical"], ["patients"], ["patient"], ["prescriptions"], ["reports", "medical"], ["health"], ["lab", "reports"], ["xrays"], ["scans"]],
    ["payment", ["invoices"], ["receipts"], ["bank", "statements"], ["statements"], ["payslips"]],
    ["message", ["messages"], ["chats"], ["chat"], ["conversations"], ["attachments"]],
    ["photo", ["avatars"], ["avatar"], ["profile", "photos"], ["profile", "pictures"], ["selfies"], ["selfie"], ["photos"], ["faces"]],
    ["name", ["resumes"], ["cvs"]],
    ["location", ["locations"], ["tracking"]]
  ];
  for (const [category, ...runs] of hints) for (const run2 of runs) if (hasRun(ws, run2)) out.set(category, { category, confidence: "medium", by: "name" });
  return [...out.values()].sort((a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category));
}
var CATEGORIES, CATEGORY_ORDER, H, M, L, RULES, META_FIRST, META_LAST, NOT, CARD, BILLING_NOT, THINGS, PERSON, KEEP_WHOLE, ID_KEEP, MEDICAL_TABLES, PEOPLE_TABLES, hasRun, RANK;
var init_classify = __esm({
  "src/classify.mjs"() {
    CATEGORIES = Object.freeze({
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
      photo: "photos of people"
    });
    CATEGORY_ORDER = ["gov_id", "payment", "health", "credential", "api_key", "dob", "address", "location", "phone", "email", "message", "ip", "photo", "name"];
    H = "high";
    M = "medium";
    L = "low";
    RULES = [
      // email
      ["email", H, "email"],
      ["email", H, "e", "mail"],
      ["email", H, "emailaddress"],
      ["email", H, "mail", "address"],
      ["email", H, "correo"],
      ["email", M, "mail"],
      // phone
      ["phone", H, "phone"],
      ["phone", H, "phonenumber"],
      ["phone", H, "mobile"],
      ["phone", H, "telephone"],
      ["phone", H, "whatsapp"],
      ["phone", H, "msisdn"],
      ["phone", H, "telefono"],
      ["phone", H, "telefone"],
      ["phone", H, "celular"],
      ["phone", H, "movil"],
      ["phone", H, "contact", "number"],
      ["phone", H, "contact", "no"],
      ["phone", H, "mobileno"],
      ["phone", M, "cell"],
      ["phone", M, "tel"],
      // name
      ["name", H, "first", "name"],
      ["name", H, "last", "name"],
      ["name", H, "full", "name"],
      ["name", H, "given", "name"],
      ["name", H, "family", "name"],
      ["name", H, "middle", "name"],
      ["name", H, "firstname"],
      ["name", H, "lastname"],
      ["name", H, "fullname"],
      ["name", H, "surname"],
      ["name", H, "nombre", "completo"],
      ["name", M, "nombre"],
      ["name", H, "apellido"],
      ["name", H, "apellidos"],
      ["name", H, "nome", "completo"],
      ["name", M, "nome"],
      ["name", H, "sobrenome"],
      ["name", H, "naam"],
      ["name", H, "pura", "naam"],
      ["name", H, "legal", "name"],
      ["name", M, "display", "name"],
      ["name", M, "username"],
      ["name", M, "user", "name"],
      ["name", M, "customer", "name"],
      ["name", M, "patient", "name"],
      ["name", M, "student", "name"],
      ["name", M, "contact", "name"],
      ["name", M, "pita", "naam"],
      // address
      ["address", H, "address"],
      ["address", H, "street"],
      ["address", H, "addr"],
      ["address", H, "direccion"],
      ["address", H, "endereco"],
      ["address", H, "pincode"],
      ["address", H, "pin", "code"],
      ["address", H, "zip"],
      ["address", H, "zipcode"],
      ["address", H, "postcode"],
      ["address", H, "postal", "code"],
      ["address", H, "cep"],
      ["address", H, "codigo", "postal"],
      ["address", H, "house", "number"],
      ["address", M, "pata"],
      ["address", M, "landmark"],
      ["address", L, "city"],
      ["address", L, "ciudad"],
      ["address", L, "cidade"],
      // date of birth
      ["dob", H, "dob"],
      ["dob", H, "date", "of", "birth"],
      ["dob", H, "birth", "date"],
      ["dob", H, "birthdate"],
      ["dob", H, "birthday"],
      ["dob", H, "fecha", "nacimiento"],
      ["dob", H, "fecha", "de", "nacimiento"],
      ["dob", H, "data", "nascimento"],
      ["dob", H, "data", "de", "nascimento"],
      ["dob", H, "janm", "tithi"],
      ["dob", H, "janam", "tithi"],
      ["dob", H, "nascimento"],
      ["dob", H, "nacimiento"],
      ["dob", M, "age"],
      ["dob", M, "edad"],
      ["dob", M, "idade"],
      ["dob", M, "umar"],
      ["dob", H, "dates", "of", "birth"],
      ["dob", H, "birth", "year"],
      ["dob", M, "birth", "month"],
      // government ID
      ["gov_id", H, "aadhaar"],
      ["gov_id", H, "aadhar"],
      ["gov_id", H, "adhaar"],
      ["gov_id", H, "uidai"],
      ["gov_id", H, "pan", "number"],
      ["gov_id", H, "pan", "no"],
      ["gov_id", H, "pan", "card"],
      ["gov_id", H, "pancard"],
      ["gov_id", H, "ssn"],
      ["gov_id", H, "social", "security"],
      ["gov_id", H, "passport"],
      ["gov_id", H, "national", "id"],
      ["gov_id", H, "voter", "id"],
      ["gov_id", H, "epic", "number"],
      ["gov_id", H, "driving", "license"],
      ["gov_id", H, "driving", "licence"],
      ["gov_id", H, "drivers", "license"],
      ["gov_id", H, "driver", "license"],
      ["gov_id", H, "tax", "id"],
      ["gov_id", H, "cpf"],
      ["gov_id", H, "dni"],
      ["gov_id", H, "curp"],
      ["gov_id", H, "nif"],
      ["gov_id", H, "nie"],
      ["gov_id", H, "cuil"],
      ["gov_id", H, "cuit"],
      ["gov_id", H, "rut"],
      ["gov_id", H, "id", "proof"],
      ["gov_id", H, "kyc"],
      ["gov_id", M, "pan"],
      ["gov_id", M, "rg"],
      ["gov_id", M, "tin"],
      ["gov_id", M, "license", "number"],
      ["gov_id", M, "licence", "number"],
      ["gov_id", M, "id", "number"],
      ["gov_id", M, "id", "document"],
      ["gov_id", M, "identity", "number"],
      ["gov_id", M, "id", "card"],
      ["gov_id", M, "identity", "card"],
      ["gov_id", H, "electoral", "card"],
      ["gov_id", H, "voter", "card"],
      ["gov_id", H, "cnic"],
      ["gov_id", H, "nin"],
      ["gov_id", H, "bvn"],
      ["gov_id", M, "nic"],
      ["gov_id", M, "identidade"],
      ["gov_id", M, "document", "number"],
      ["gov_id", M, "numero", "documento"],
      ["gov_id", M, "numero", "de", "documento"],
      // payment or bank
      ["payment", H, "card", "number"],
      ["payment", H, "credit", "card"],
      ["payment", H, "debit", "card"],
      ["payment", H, "last4"],
      ["payment", H, "cvv"],
      ["payment", H, "cvc"],
      ["payment", H, "iban"],
      ["payment", H, "account", "number"],
      ["payment", H, "bank", "account"],
      ["payment", M, "wallet", "address"],
      ["payment", H, "ifsc"],
      ["payment", H, "upi"],
      ["payment", H, "vpa"],
      ["payment", H, "routing", "number"],
      ["payment", H, "sort", "code"],
      ["payment", H, "swift"],
      ["payment", H, "card", "expiry"],
      ["payment", H, "tarjeta"],
      ["payment", H, "cartao"],
      ["payment", H, "cuenta", "bancaria"],
      ["payment", H, "conta", "bancaria"],
      ["payment", H, "pix"],
      ["payment", H, "clabe"],
      ["payment", M, "bic"],
      ["payment", M, "stripe", "customer"],
      ["payment", L, "payment", "method"],
      ["payment", M, "billing"],
      ["payment", H, "numero", "conta"],
      ["payment", H, "numero", "cuenta"],
      ["payment", H, "bank", "details"],
      ["payment", H, "bank", "info"],
      ["payment", H, "dados", "bancarios"],
      ["payment", H, "datos", "bancarios"],
      ["payment", M, "card"],
      ["payment", L, "salary"],
      ["payment", L, "income"],
      // health
      ["health", H, "diagnosis"],
      ["health", H, "medical"],
      ["health", H, "blood", "group"],
      ["health", H, "blood", "type"],
      ["health", H, "allergy"],
      ["health", H, "allergies"],
      ["health", H, "prescription"],
      ["health", H, "medication"],
      ["health", H, "medications"],
      ["health", H, "symptoms"],
      ["health", H, "symptom"],
      ["health", H, "disease"],
      ["health", H, "illness"],
      ["health", H, "health"],
      ["health", H, "disability"],
      ["health", H, "pregnancy"],
      ["health", H, "pregnant"],
      ["health", H, "hiv"],
      ["health", H, "diagnostico"],
      ["health", H, "saude"],
      ["health", H, "salud"],
      ["health", H, "bimari"],
      ["health", H, "therapy"],
      ["health", H, "mental"],
      ["health", M, "clinical"],
      ["health", L, "condition"],
      ["health", M, "treatment"],
      ["health", L, "weight"],
      ["health", L, "height"],
      // location
      ["location", H, "latitude"],
      ["location", H, "longitude"],
      ["location", H, "lat"],
      ["location", H, "lng"],
      ["location", H, "lon"],
      ["location", H, "geolocation"],
      ["location", H, "geo"],
      ["location", H, "gps"],
      ["location", H, "coordinates"],
      ["location", H, "location"],
      ["location", H, "ubicacion"],
      ["location", H, "localizacao"],
      ["location", H, "geohash"],
      ["location", L, "position"],
      // passwords and tokens
      ["credential", H, "password"],
      ["credential", H, "passwd"],
      ["credential", H, "pwd"],
      ["credential", H, "passcode"],
      ["credential", H, "otp"],
      ["credential", H, "totp"],
      ["credential", H, "mfa", "secret"],
      ["credential", H, "refresh", "token"],
      ["credential", H, "access", "token"],
      ["credential", H, "auth", "token"],
      ["credential", H, "session", "token"],
      ["credential", H, "reset", "token"],
      ["credential", H, "recovery", "code"],
      ["credential", H, "recovery", "codes"],
      ["credential", H, "senha"],
      ["credential", H, "contrasena"],
      ["credential", H, "token"],
      ["credential", H, "secret"],
      ["credential", M, "pin"],
      ["credential", M, "clave"],
      ["credential", M, "key", "hash"],
      ["credential", M, "code", "hash"],
      // API keys
      ["api_key", H, "api", "key"],
      ["api_key", H, "apikey"],
      ["api_key", H, "secret", "key"],
      ["api_key", H, "private", "key"],
      ["api_key", H, "access", "key"],
      ["api_key", H, "client", "secret"],
      ["api_key", H, "service", "role", "key"],
      ["api_key", H, "openai", "key"],
      ["api_key", H, "anthropic", "key"],
      ["api_key", H, "stripe", "key"],
      ["api_key", H, "webhook", "secret"],
      ["name", M, "billing", "name"],
      ["address", M, "billing", "line1"],
      ["address", M, "billing", "line2"],
      ["address", M, "billing", "street"],
      // chat messages
      ["message", H, "message"],
      ["message", H, "messages"],
      ["message", H, "chat"],
      ["message", H, "conversation"],
      ["message", H, "dm"],
      ["message", H, "mensaje"],
      ["message", H, "mensagem"],
      ["message", H, "sandesh"],
      ["message", H, "transcript"],
      ["message", M, "prompt"],
      ["message", M, "reply"],
      ["message", M, "comment"],
      ["message", L, "content"],
      ["message", L, "body"],
      // IP address
      ["ip", H, "ip"],
      ["ip", H, "ip", "address"],
      ["ip", H, "ipaddress"],
      ["ip", H, "remote", "addr"],
      ["ip", H, "client", "ip"],
      ["ip", M, "user", "agent"]
    ];
    META_FIRST = /* @__PURE__ */ new Set(["is", "has", "can", "should", "was", "num", "count", "total", "max", "min"]);
    META_LAST = /* @__PURE__ */ new Set(["verified", "confirmed", "enabled", "count", "set", "changed", "updated", "sent", "required", "opt", "consent", "visible", "public", "type", "kind", "status", "length", "len", "attempts", "expires", "expiry", "expired", "format", "template", "templates", "provider", "id", "at"]);
    NOT = {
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
      name: ["arquivo", "archivo", "area", "processo", "setor", "insumo", "tela", "loja", "empresa", "branch", "group", "bot", "company", "produto", "producto"]
    };
    CARD = /* @__PURE__ */ new Set(["holder", "cardholder", "last", "four", "digits", "exp", "expiration", "data", "details", "info", "token", "encrypted", "masked", "no", "num"]);
    BILLING_NOT = /* @__PURE__ */ new Set(["name", "city", "state", "country", "zip", "postal", "street", "line1", "line2", "contact"]);
    THINGS = /* @__PURE__ */ new Set(["pet", "pets", "animal", "animals", "product", "products", "item", "items", "character", "characters", "app", "apps", "vehicle", "vehicles", "car", "cars", "tyres", "device", "devices", "equipment", "machine", "machines", "repair", "repairs"]);
    PERSON = /^(users?|drivers?|riders?|passengers?|patients?|customers?|clients?|members?|owners?|employees?|students?|staff|people|persons?|guests?|contacts?|usuarios?|clientes?|pacientes?)$/;
    KEEP_WHOLE = [["blood", "type"]];
    ID_KEEP = /* @__PURE__ */ new Set(["national", "voter", "tax", "upi", "kyc", "aadhaar", "aadhar", "passport", "pan", "email", "mail", "e"]);
    MEDICAL_TABLES = /patient|paciente|medical|health|dental|clinic|treatment|diagnos|symptom/;
    PEOPLE_TABLES = /^(users?|profiles?|accounts?|staff|people|persons?|pessoas|personas|funcionarios?|empleados?|contact_(messages?|submissions?|requests?|forms?)|waitlist|waiting_list)$|(^|_)(customers?|clients?|members?|students?|patients?|employees?|contacts?|leads?|drivers?|riders?|passengers?|travell?ers?|guests?|donors?|volunteers?|applicants?|candidates?|candidatos?|subscribers?|usuarios?|clientes?|pacientes?|alunos?|estudiantes?)$/;
    hasRun = (ws, run2) => {
      outer: for (let i = 0; i + run2.length <= ws.length; i++) {
        for (let j = 0; j < run2.length; j++) if (ws[i + j] !== run2[j]) continue outer;
        return true;
      }
      return false;
    };
    RANK = { high: 3, medium: 2, low: 1 };
  }
});

// src/reach.mjs
function anyOf(levels) {
  const ls = levels.filter(Boolean);
  if (!ls.length) return null;
  if (ls.includes("anyone")) return "anyone";
  if (ls.includes("unknown")) return "unknown";
  if (ls.includes("signed-in")) return "signed-in";
  if (ls.includes("members")) return "members";
  if (ls.includes("owner")) return "owner";
  return "service-role";
}
function allOf(levels) {
  const ls = levels.filter(Boolean);
  if (!ls.length) return null;
  if (ls.includes("service-role")) return "service-role";
  if (ls.includes("owner")) return "owner";
  if (ls.includes("members")) return "members";
  if (ls.includes("unknown")) return "unknown";
  if (ls.includes("signed-in")) return "signed-in";
  return "anyone";
}
var REACH, REACH_TEXT, REACH_TEXT_FIREBASE, reachText, REACH_ORDER;
var init_reach = __esm({
  "src/reach.mjs"() {
    REACH = Object.freeze({
      ANYONE: "anyone",
      SIGNED_IN: "signed-in",
      MEMBERS: "members",
      OWNER: "owner",
      SERVICE: "service-role",
      UNKNOWN: "unknown"
    });
    REACH_TEXT = Object.freeze({
      anyone: "anyone with the public key",
      "signed-in": "any signed-in user",
      members: "signed-in users who pass a check",
      owner: "only the row's owner",
      "service-role": "only the service role",
      unknown: "unknown"
    });
    REACH_TEXT_FIREBASE = Object.freeze({
      anyone: "anyone with the app's config",
      "signed-in": "any signed-in user",
      members: "signed-in users who pass a check",
      owner: "only the document's owner",
      "service-role": "only your servers (admin SDK)",
      unknown: "unknown"
    });
    reachText = (level, platform) => (platform === "firebase" ? REACH_TEXT_FIREBASE : REACH_TEXT)[level] ?? "unknown";
    REACH_ORDER = ["anyone", "signed-in", "unknown", "members", "owner", "service-role"];
  }
});

// src/policy.mjs
function viewAsks(view, ctx) {
  let hit = false;
  walk(view.query?.SelectStmt?.whereClause, (t, n) => {
    if (t !== "FuncCall") return !hit;
    const p = strings(n.funcname);
    if (p[0] === "auth" || [...ctx.model.functions.values()].some((f) => f.name === p.at(-1))) hit = true;
    return !hit;
  }, 2e4);
  return hit;
}
function unwrap(node) {
  let x = uncast(node);
  for (let i = 0; i < 6; i++) {
    const sel = x?.SubLink?.subLinkType === "EXPR_SUBLINK" ? x.SubLink.subselect?.SelectStmt : null;
    if (!sel || sel.fromClause || sel.whereClause || sel.valuesLists || sel.op !== void 0 && sel.op !== "SETOP_NONE" || sel.targetList?.length !== 1) break;
    x = uncast(sel.targetList[0].ResTarget?.val);
  }
  return x;
}
function jwtPath(node, depth = 0) {
  const x = unwrap(node);
  if (!x || depth > 6) return null;
  if (x.FuncCall) {
    const p = funcNameParts(x.FuncCall);
    return p.length === 2 && p[0] === "auth" && p[1] === "jwt" ? [] : null;
  }
  const a = x.A_Expr;
  if (a?.kind === "AEXPR_OP" && ["->", "->>"].includes(strings(a.name)[0])) {
    const l = jwtPath(a.lexpr, depth + 1);
    const k = lit(a.rexpr)?.value;
    return l && typeof k === "string" ? [...l, k] : null;
  }
  return null;
}
function isCaller(node, env) {
  if (isCallerId(node)) return true;
  if (!env.fn) return false;
  const x = unwrap(node);
  if (x?.ParamRef) return env.fn.callerAt.has(x.ParamRef.number);
  const f = fields(x);
  if (!f) return false;
  if (f.length === 2) return f[0] === env.fn.name && env.fn.caller.has(f[1]);
  return f.length === 1 && env.fn.caller.has(f[0]) && !(env.shadow ?? []).some((cols) => cols == null || cols.has(f[0]));
}
function readFrom(list) {
  const tables = [], conds = [];
  const visit = (n, depth, must) => {
    if (depth > 12) return false;
    if (n.RangeVar) {
      tables.push(rangeVarName(n.RangeVar));
      return true;
    }
    if (n.RangeSubselect || n.RangeFunction) {
      tables.push(null);
      return true;
    }
    const j = n.JoinExpr;
    if (!j || j.isNatural) return false;
    const type = j.jointype ?? "JOIN_INNER";
    if (type === "JOIN_INNER" && j.quals && must) conds.push(j.quals);
    return visit(j.larg, depth + 1, must && (type === "JOIN_INNER" || type === "JOIN_LEFT")) && visit(j.rarg, depth + 1, must && (type === "JOIN_INNER" || type === "JOIN_RIGHT"));
  };
  return (list ?? []).every((n) => visit(n, 0, true)) && tables.length ? { tables, conds } : null;
}
function rowsFor(sel, ctx, env, depth, bare = false) {
  if (!sel || depth > MAX_DEPTH) return null;
  if (sel.op !== void 0 && sel.op !== "SETOP_NONE" || sel.withClause || sel.groupClause || sel.havingClause || sel.valuesLists) return null;
  let call = false;
  walk(sel.targetList ?? [], (t) => {
    if (t === "FuncCall") call = true;
    return !call;
  }, 5e3);
  if (call) return null;
  const from = readFrom(sel.fromClause);
  if (!from) return null;
  const cols = from.tables.map((t) => {
    const r = ctx.model?.tables.get(`${t?.schema ?? "public"}.${t?.name}`);
    return r && !r.external && r.columnsComplete !== false ? r.columns : null;
  });
  const byConvention = env.fn && [...env.fn.caller].every((n) => /^(_|p_|v_|in_)/.test(n));
  const inner2 = { ...env, inQuery: true, shadow: [...env.shadow ?? [], ...cols.map((c) => c ?? (byConvention ? /* @__PURE__ */ new Map() : null))] };
  const all = [...from.conds, sel.whereClause].flatMap((c) => conjuncts(c));
  const levels = all.map((c) => classify(c, { ...ctx, bucket: null, rows: true }, inner2, depth + 1));
  const hits = levels.filter((l) => NARROW.has(l));
  if (!hits.length) return null;
  if (hits.includes("service-role")) return "service-role";
  if (hits.every((l) => l === "signed-in")) return "signed-in";
  if (userEditable(all)) return "signed-in";
  if (bare && from.tables.length === 1 && all.length === 1 && hits[0] === "owner") {
    if (/^(user_?)?(profiles?|users?|accounts?)$/.test(from.tables[0]?.name ?? "")) return "signed-in";
  }
  return "members";
}
function valueFor(node, ctx, env, depth, bare = false) {
  if (depth > MAX_DEPTH) return null;
  const x = unwrap(node);
  const sel = x?.SubLink?.subLinkType === "EXPR_SUBLINK" ? x.SubLink.subselect?.SelectStmt : null;
  if (sel) {
    const l = rowsFor(sel, ctx, env, depth + 1, bare || constantOnly(sel));
    return l && userEditable(sel.targetList) ? "signed-in" : l;
  }
  if (x?.FuncCall) return throughFunction(x.FuncCall, ctx, env, depth + 1, (body, e, c) => valueFor(body, c, e, depth + 2, bare));
  const j = jwtPath(node);
  if (j && j.length > 1 && j[0] === "app_metadata") return "members";
  if (j && j.length > 1 && j[0] === "user_metadata") return "signed-in";
  return null;
}
function userEditable(list) {
  let hit = false;
  walk(list ?? [], (t, n) => {
    if (t === "ColumnRef" && strings(n.fields).at(-1) === "raw_user_meta_data") hit = true;
    return !hit;
  }, 5e3);
  return hit;
}
function throughFunction(fc, ctx, env, depth, use) {
  if (!ctx.model || depth > MAX_DEPTH || (ctx.stack ?? []).length > 5) return null;
  const parts = funcNameParts(fc);
  const [schema, name] = parts.length > 1 ? parts.slice(-2) : [null, parts[0]];
  if (fc.agg_star || fc.over || fc.agg_filter || fc.func_variadic) return null;
  const args = fc.args ?? [];
  if (args.some((a) => a.NamedArgExpr)) return null;
  const found = [...ctx.model.functions.values()].filter((f2) => f2.name === name && (schema ? f2.schema === schema : true));
  const f = found[0];
  if (found.length !== 1 || !ctx.trusted?.(f) || f.kind !== "function" || f.inArgs.length !== args.length || (ctx.stack ?? []).includes(f.key)) return null;
  const caller = /* @__PURE__ */ new Set(), callerAt = /* @__PURE__ */ new Set(), params = new Set(f.args.map((a) => a.name).filter(Boolean));
  args.forEach((a, i) => {
    if (!isCaller(a, env)) return;
    callerAt.add(i + 1);
    if (f.inArgs[i].name) caller.add(f.inArgs[i].name);
  });
  const next = { fn: { name, caller, callerAt, params }, shadow: [] };
  const inside = { ...ctx, stack: [...ctx.stack ?? [], f.key] };
  let expr = null;
  if (f.language === "sql") {
    if (f.body?.read !== "full" || f.body.sql.length !== 1) return null;
    const sel = f.body.sql[0].node?.SelectStmt;
    if (!sel) return null;
    if (sel.fromClause) {
      const l = rowsFor(sel, inside, next, depth + 1, constantOnly(sel));
      return l && userEditable(sel.targetList) ? "signed-in" : l;
    }
    if (sel.whereClause || sel.targetList?.length !== 1 || sel.op !== void 0 && sel.op !== "SETOP_NONE" || sel.valuesLists) return null;
    expr = sel.targetList[0].ResTarget?.val;
  } else if (f.language === "plpgsql") {
    const m = /^\s*begin\s+return\s+([^;]+);\s*end\s*;?\s*$/i.exec(String(f.bodyText ?? "").replace(/--[^\n]*/g, " "));
    if (!m || /^(query|next)\b/i.test(m[1])) return null;
    const r = parseExpression(m[1]);
    expr = r?.ok ? r.value ?? r.node ?? r.expr : null;
  }
  return expr ? use(expr, next, inside) : null;
}
function isFolderPart(node) {
  const x = uncast(node);
  const fc = x?.A_Indirection ? x.A_Indirection.arg?.FuncCall : x?.FuncCall;
  if (!fc) return false;
  const p = funcNameParts(fc);
  return p.length === 2 && p[0] === "storage" && ["foldername", "filename"].includes(p[1]) && fc.args?.length === 1 && fields(fc.args[0])?.at(-1) === "name";
}
function classify(node, ctx = {}, env = {}, depth = 0) {
  if (!node || depth > MAX_DEPTH) return "unknown";
  const rowOnly = ctx.rows ? "anyone" : "unknown";
  const go = (n) => classify(n, ctx, env, depth + 1);
  const l0 = lit(node);
  if (l0) {
    if (l0.value === true || l0.value === "true" || l0.value === "t") return "anyone";
    if (l0.value === false || l0.value === "false" || l0.value === "f") return "service-role";
    return "unknown";
  }
  const x = unwrap(node);
  if (x !== uncast(node)) return go(x);
  const b = x.BoolExpr;
  if (b) {
    if (b.boolop === "AND_EXPR") return allOf(b.args.map(go)) ?? "unknown";
    if (b.boolop === "OR_EXPR") return anyOf(b.args.map(go)) ?? "unknown";
    const inner2 = uncast(b.args?.[0]);
    return inner2?.ColumnRef && isColumn(inner2, env) ? rowOnly : "unknown";
  }
  if (x.ColumnRef) return isColumn(x, env) ? rowOnly : "unknown";
  if (x.BooleanTest) return isColumn(x.BooleanTest.arg, env) ? rowOnly : "unknown";
  if (x.NullTest) {
    const { arg, nulltesttype } = x.NullTest;
    if (nulltesttype === "IS_NOT_NULL" && isCaller(arg, env)) return "signed-in";
    if (isColumn(arg, env)) return rowOnly;
    return nulltesttype === "IS_NOT_NULL" && valueFor(arg, ctx, env, depth + 1, true) || "unknown";
  }
  const s2 = x.SubLink;
  if (s2) {
    const sel = s2.subselect?.SelectStmt;
    if (s2.subLinkType === "EXISTS_SUBLINK") return rowsFor(sel, ctx, env, depth + 1, true) ?? "unknown";
    if (s2.subLinkType === "ANY_SUBLINK" && (!s2.operName || strings(s2.operName)[0] === "=")) {
      const l2 = rowsFor(sel, ctx, env, depth + 1);
      if (l2) return l2;
      if (sel && !sel.fromClause && !sel.whereClause && sel.targetList?.length === 1) return valueFor(sel.targetList[0].ResTarget?.val, ctx, env, depth + 1) ?? "unknown";
    }
    if (s2.subLinkType === "EXPR_SUBLINK") return valueFor(x, ctx, env, depth + 1) ?? "unknown";
    return "unknown";
  }
  if (x.FuncCall) return throughFunction(x.FuncCall, ctx, env, depth + 1, (body, e, c) => inFunction(classify(body, { ...c, bucket: null, rows: false }, e, depth + 2))) ?? "unknown";
  const a = x.A_Expr;
  if (!a) return "unknown";
  const op = strings(a.name)[0];
  const [l, r] = [a.lexpr, a.rexpr];
  if (op === "=" && a.kind === "AEXPR_OP") {
    for (const [me, other] of [[l, r], [r, l]]) {
      if (isCallerEmail(me) && isColumn(other, env)) return "members";
      if (isCaller(me, env) && (isColumn(other, env) || isFolderPart(other))) return "owner";
      if (isRole(me) && lit(other)) return { authenticated: "signed-in", anon: "anyone", service_role: "service-role" }[lit(other).value] ?? "unknown";
      if (ctx.bucket != null && fields(me)?.at(-1) === "bucket_id" && typeof lit(other)?.value === "string") return lit(other).value === ctx.bucket ? "anyone" : "service-role";
    }
  }
  if (a.kind === "AEXPR_IN" && op === "=" && ctx.bucket != null && fields(l)?.at(-1) === "bucket_id") {
    const vals = (r?.List?.items ?? []).map((v) => lit(v)?.value);
    if (vals.length && vals.every((v) => typeof v === "string")) return vals.includes(ctx.bucket) ? "anyone" : "service-role";
  }
  if (op === "=" && ["AEXPR_OP", "AEXPR_IN", "AEXPR_OP_ANY"].includes(a.kind)) {
    const v = valueFor(l, ctx, env, depth + 1) ?? (a.kind === "AEXPR_IN" ? null : valueFor(r, ctx, env, depth + 1));
    if (v) return v;
  }
  const fixed = (n) => {
    const y = uncast(n);
    if (!y || lit(n) || isColumn(n, env) || isFolderPart(n) || y.SQLValueFunction) return true;
    if (y.FuncCall) return funcNameParts(y.FuncCall).at(-1) === "now" && !y.FuncCall.args;
    if (y.List) return y.List.items.every(fixed);
    if (y.A_ArrayExpr) return (y.A_ArrayExpr.elements ?? []).every(fixed);
    return false;
  };
  if (["AEXPR_OP", "AEXPR_IN", "AEXPR_OP_ANY", "AEXPR_LIKE", "AEXPR_ILIKE"].includes(a.kind) && l && r && fixed(l) && fixed(r) && (isColumn(l, env) || isColumn(r, env) || isFolderPart(l) || isFolderPart(r))) return rowOnly;
  return "unknown";
}
var MAX_DEPTH, viewRows, opensSomeRows, NARROW, uncast, lit, fields, isCallerEmail, isParam, isColumn, conjuncts, constantOnly, isRole, inFunction;
var init_policy = __esm({
  "src/policy.mjs"() {
    init_rolelock();
    init_reach();
    MAX_DEPTH = 40;
    viewRows = (view, ctx) => rowsFor(view.query?.SelectStmt, ctx, {}, 0);
    opensSomeRows = (node, ctx) => classify(node, { ...ctx, rows: true }) === "anyone";
    NARROW = /* @__PURE__ */ new Set(["signed-in", "members", "owner", "service-role"]);
    uncast = (n) => {
      let x = n;
      for (let i = 0; i < 8 && x?.TypeCast; i++) x = x.TypeCast.arg;
      return x;
    };
    lit = (n) => literal(n) ?? literal(uncast(n));
    fields = (n) => {
      const c = uncast(n)?.ColumnRef;
      if (!c || (c.fields ?? []).some((f) => f.A_Star)) return null;
      return strings(c.fields);
    };
    isCallerEmail = (node) => {
      const x = unwrap(node);
      if (x?.FuncCall) {
        const p = funcNameParts(x.FuncCall);
        return p.length === 2 && p[0] === "auth" && p[1] === "email";
      }
      const j = jwtPath(node);
      return !!j && j.length === 1 && j[0] === "email";
    };
    isParam = (node, env) => {
      const x = unwrap(node);
      if (!env.fn) return false;
      if (x?.ParamRef) return true;
      const f = fields(x);
      return !!f && env.fn.params.has(f.at(-1));
    };
    isColumn = (node, env) => fields(node) != null && !isParam(node, env);
    conjuncts = (n, out = []) => {
      if (n?.BoolExpr?.boolop === "AND_EXPR") for (const a of n.BoolExpr.args ?? []) conjuncts(a, out);
      else if (n) out.push(n);
      return out;
    };
    constantOnly = (sel) => (sel.targetList ?? []).every((t) => lit(t.ResTarget?.val));
    isRole = (node) => {
      const x = unwrap(node);
      if (x?.FuncCall) {
        const p = funcNameParts(x.FuncCall);
        return p.length === 2 && p[0] === "auth" && p[1] === "role";
      }
      const j = jwtPath(node);
      return !!j && j.length === 1 && j[0] === "role";
    };
    inFunction = (l) => l === "owner" ? "members" : l;
  }
});

// src/unroll.mjs
function format([template, ...args]) {
  if (typeof template !== "string") stop();
  let i = 0;
  const out = template.replace(/%(?:(\d+)\$)?(.?)/gs, (_, at, k) => {
    if (k === "%" && !at) return "%";
    if (at) i = Number(at) - 1;
    if (!"IsL".includes(k) || !k || i < 0 || i >= args.length) stop();
    const v = text(args[i++]);
    return k === "I" ? quoteIdent2(v) : k === "L" ? `'${v.replace(/'/g, "''")}'` : v;
  });
  return out;
}
function evaluate(node, env) {
  const x = uncast2(node);
  if (!x) stop();
  const l = literal(x);
  if (l) return l.kind === "null" ? null : l.value;
  if (x.ColumnRef) {
    const f = strings(x.ColumnRef.fields);
    if (f.length !== (x.ColumnRef.fields ?? []).length) stop();
    const v = f.length === 1 ? env.get(f[0]) : f.length === 2 ? env.get(f[0])?.[f[1]] : void 0;
    return v === void 0 ? stop() : v;
  }
  if (x.A_ArrayExpr) return (x.A_ArrayExpr.elements ?? []).map((e) => evaluate(e, env));
  if (x.FuncCall) {
    const p = strings(x.FuncCall.funcname).filter((s2) => s2 !== "pg_catalog");
    const args = (x.FuncCall.args ?? []).map((a2) => evaluate(a2, env));
    if (p.length !== 1 || x.FuncCall.func_variadic) stop();
    if (p[0] === "format") return format(args);
    if (p[0] === "quote_ident" && args.length === 1) return quoteIdent2(text(args[0]));
    if (p[0] === "lower" && args.length === 1) return text(args[0]).toLowerCase();
    return stop();
  }
  const a = x.A_Expr;
  if (a?.kind === "AEXPR_OP") {
    const op = strings(a.name)[0], [v, w] = [evaluate(a.lexpr, env), evaluate(a.rexpr, env)];
    if (op === "||") return text(v) + text(w);
    if (v == null || w == null || typeof v !== typeof w || typeof v === "object") stop();
    if (op === "=") return v === w;
    if (op === "<>") return v !== w;
  }
  if (a?.kind === "AEXPR_IN") {
    const v = evaluate(a.lexpr, env), list = (a.rexpr?.List?.items ?? []).map((i) => evaluate(i, env));
    if (v == null || list.some((i) => typeof i !== typeof v)) stop();
    return strings(a.name)[0] === "=" ? list.includes(v) : !list.includes(v);
  }
  if (x.BoolExpr) {
    const v = x.BoolExpr.args.map((n) => evaluate(n, env));
    if (v.some((b) => typeof b !== "boolean")) stop();
    return x.BoolExpr.boolop === "AND_EXPR" ? v.every(Boolean) : x.BoolExpr.boolop === "OR_EXPR" ? v.some(Boolean) : !v[0];
  }
  if (x.CaseExpr) {
    const c = x.CaseExpr, on = c.arg ? evaluate(c.arg, env) : void 0;
    for (const w of (c.args ?? []).map((n) => n.CaseWhen)) {
      const v = evaluate(w.expr, env);
      if (v == null || (c.arg ? typeof v !== typeof on : typeof v !== "boolean")) stop();
      if (c.arg ? v === on : v) return evaluate(w.result, env);
    }
    return c.defresult ? evaluate(c.defresult, env) : null;
  }
  if (x.NullTest) return evaluate(x.NullTest.arg, env) == null === (x.NullTest.nulltesttype === "IS_NULL");
  return stop();
}
function listRows(sql, env) {
  const r = tryParse(sql);
  const s2 = r.ok && r.value.stmts?.length === 1 ? r.value.stmts[0].stmt?.SelectStmt : null;
  const plain = (q) => q && (q.op === void 0 || q.op === "SETOP_NONE") && !q.withClause && !q.whereClause && !q.groupClause && !q.havingClause && !q.limitCount && !q.limitOffset && !q.distinctClause;
  if (!plain(s2)) stop();
  const fromValues = (q, names) => q.valuesLists.map((row) => Object.fromEntries((row.List?.items ?? []).map((v, i) => [names?.[i] ?? `column${i + 1}`, evaluate(v, env)])));
  const unnest = (fc, name) => {
    const v = fc && strings(fc.funcname).join(".") === "unnest" && fc.args?.length === 1 ? evaluate(fc.args[0], env) : stop();
    return Array.isArray(v) ? v.map((e) => ({ [name]: e })) : stop();
  };
  if (s2.valuesLists) return fromValues(s2);
  const targets = (s2.targetList ?? []).map((t) => t.ResTarget);
  if (!s2.fromClause) return targets.length === 1 ? unnest(targets[0].val?.FuncCall, targets[0].name ?? "unnest") : stop();
  if (s2.fromClause.length !== 1) stop();
  const sub = s2.fromClause[0].RangeSubselect, fn = s2.fromClause[0].RangeFunction;
  let rows;
  if (sub) {
    const q = sub.subquery?.SelectStmt;
    if (!plain(q) || !q.valuesLists) stop();
    rows = fromValues(q, strings(sub.alias?.colnames ?? []));
  } else if (fn && !fn.ordinality && fn.functions?.length === 1) {
    rows = unnest(fn.functions[0].List?.items?.[0]?.FuncCall, strings(fn.alias?.colnames ?? [])[0] ?? fn.alias?.aliasname ?? "unnest");
  } else stop();
  if (targets.length === 1 && targets[0].val?.ColumnRef?.fields?.some((f) => f.A_Star)) return rows;
  return rows.map((row) => Object.fromEntries(targets.map((t) => {
    const f = strings(t.val?.ColumnRef?.fields ?? []);
    const c = f.at(-1);
    return c != null && Object.hasOwn(row, c) ? [t.name ?? c, row[c]] : stop();
  })));
}
function run(body, env, datums, out) {
  const bind = (v, row) => {
    if (v?.PLpgSQL_rec) return env.set(v.PLpgSQL_rec.refname, row);
    const fields2 = v?.PLpgSQL_row?.fields;
    const values = Object.values(row);
    if (!fields2 || fields2.length !== values.length) stop();
    fields2.forEach((f, i) => env.set(f.name, values[i]));
  };
  const nameOf = (n) => datums[n]?.PLpgSQL_var?.refname ?? stop();
  for (const node of body ?? []) {
    const k = Object.keys(node)[0], s2 = node[k];
    if (out.length > LIMIT) stop();
    if (k === "PLpgSQL_stmt_return" && !s2.expr) return;
    if (k === "PLpgSQL_stmt_raise" && s2.elog_level < 21) continue;
    if (k === "PLpgSQL_stmt_block" && !s2.exceptions) run(s2.body, env, datums, out);
    else if (k === "PLpgSQL_stmt_foreach_a" && !s2.slice) {
      const list = value(s2.expr, env);
      if (!Array.isArray(list)) stop();
      for (const v of list) {
        env.set(nameOf(s2.varno), v);
        run(s2.body, env, datums, out);
      }
    } else if (k === "PLpgSQL_stmt_fors") {
      for (const row of listRows(query(s2.query), env)) {
        bind(s2.var, row);
        run(s2.body, env, datums, out);
      }
    } else if (k === "PLpgSQL_stmt_assign") {
      const m = /^\s*"?([a-z_][\w$]*)"?\s*:?=\s*([\s\S]+)$/i.exec(query(s2.expr));
      const r = m ? parseExpression(m[2]) : null;
      if (!r?.ok || m[1].toLowerCase() !== nameOf(s2.varno)) stop();
      env.set(nameOf(s2.varno), evaluate(r.value, env));
    } else if (k === "PLpgSQL_stmt_if") {
      const yes = (e) => {
        const v = value(e, env);
        return typeof v === "boolean" ? v : stop();
      };
      const branch = yes(s2.cond) ? s2.then_body : (s2.elsif_list ?? []).map((e) => e.PLpgSQL_if_elsif).find((e) => yes(e.cond))?.stmts ?? s2.else_body;
      run(branch, env, datums, out);
    } else if (k === "PLpgSQL_stmt_dynexecute" && !s2.into && !s2.params) out.push({ sql: text(value(s2.query, env)), line: s2.lineno ?? 1 });
    else if (k === "PLpgSQL_stmt_execsql" && !s2.into) out.push({ sql: query(s2.sqlstmt), line: s2.lineno ?? 1, fixed: true });
    else stop();
  }
}
function unroll(st) {
  const p = tryParsePlpgsql(st.text);
  const fn = p.ok && p.value.plpgsql_funcs?.length === 1 ? p.value.plpgsql_funcs[0].PLpgSQL_function : null;
  if (!fn?.action) return null;
  const out = [];
  try {
    const env = /* @__PURE__ */ new Map();
    for (const d of fn.datums ?? []) if (d.PLpgSQL_var?.default_val) env.set(d.PLpgSQL_var.refname, value(d.PLpgSQL_var.default_val, env));
    run([fn.action], env, fn.datums ?? [], out);
    const names = new Set(env.keys());
    return out.flatMap(({ sql, line, fixed }) => {
      const r = tryParse(sql);
      if (!r.ok) stop();
      return (r.value.stmts ?? []).map(({ stmt }) => {
        const kind = Object.keys(stmt)[0];
        if (kind === "DoStmt" || kind === "CreateFunctionStmt" || kind === "CallStmt" || kind === "SelectStmt") stop();
        if (fixed && [...names].some((n) => new RegExp(`(^|[^\\w$])${n.replace(/\$/g, "\\$")}($|[^\\w$])`, "i").test(sql))) stop();
        const at = st.line + line - 1;
        return { index: st.index, kind, node: stmt[kind], base: 0, start: 0, end: sql.length, line: at, endLine: at, text: sql, unrolled: true };
      });
    });
  } catch (e) {
    if (e instanceof Stop || e instanceof RangeError) return null;
    throw e;
  }
}
var LIMIT, Stop, stop, uncast2, quoteIdent2, text, query, value;
var init_unroll = __esm({
  "src/unroll.mjs"() {
    init_rolelock();
    LIMIT = 3e3;
    Stop = class extends Error {
    };
    stop = () => {
      throw new Stop();
    };
    uncast2 = (n) => {
      let x = n;
      while (x?.TypeCast) x = x.TypeCast.arg;
      return x;
    };
    quoteIdent2 = (s2) => /^[a-z_][a-z0-9_]*$/.test(s2) ? s2 : `"${s2.replace(/"/g, '""')}"`;
    text = (v) => typeof v === "string" ? v : typeof v === "number" ? String(v) : stop();
    query = (e) => e?.PLpgSQL_expr?.query ?? stop();
    value = (e, env) => {
      const r = parseExpression(query(e));
      return r.ok ? evaluate(r.value, env) : stop();
    };
  }
});

// src/functions.mjs
function readBody2(f) {
  const tables = [];
  const ctes = /* @__PURE__ */ new Set();
  const calls = /* @__PURE__ */ new Set();
  let caller = false;
  const gives = /* @__PURE__ */ new Set();
  const aliases = /* @__PURE__ */ new Map();
  let star = false;
  const collect = (root) => walk(root, (t, n) => {
    if (t === "SelectStmt") return false;
    if (t === "ColumnRef") {
      const last = n.fields?.at(-1);
      if (last?.String) gives.add(last.String.sval);
    }
    return true;
  }, 5e4);
  const selected = (sel) => {
    for (const x of sel.targetList ?? []) collect(x);
    return (sel.targetList ?? []).some((x) => x.ResTarget?.val?.ColumnRef?.fields?.at(-1)?.A_Star);
  };
  for (const e of f.body?.plpgsql?.exprs ?? []) walk(e.node, (t, n) => {
    if (t === "FuncCall" && /json|row/.test(strings(n.funcname).at(-1) ?? "")) collect(n);
  }, 5e4);
  for (const node of nodesOf(f)) {
    walk(node, (type, n) => {
      if (type === "SelectStmt" && selected(n) && f.language === "sql") star = true;
      if (type === "RangeSubselect" && n.subquery?.SelectStmt && selected(n.subquery.SelectStmt)) star = true;
      if (type === "RangeVar" && n.alias) aliases.set(n.alias.aliasname, n.relname);
    }, 5e4);
    walk(node, (type, n) => {
      if (type === "CommonTableExpr") ctes.add(n.ctename);
      else if (type === "RangeVar") tables.push(rangeVarName(n));
      else if (type === "SQLValueFunction" && /SESSION_USER/.test(n.op ?? "")) caller = true;
      else if (type === "FuncCall") {
        const p = strings(n.funcname);
        if (p[0] === "auth" && CALLER.test(p.at(-1)) || p.at(-1) === "current_setting") caller = true;
        else calls.add(p.at(-1));
      }
    }, 5e4);
  }
  return { tables: tables.filter((t) => t && (t.schema || !ctes.has(t.name))), calls, caller, gives, whole: (table) => star || gives.has(table) || [...aliases].some(([a, t]) => t === table && gives.has(a)) };
}
function functionReads(model, { doubt = () => false } = {}) {
  const all = [...model.functions.values()];
  const cache = /* @__PURE__ */ new Map();
  const body = (f) => {
    if (!cache.has(f)) cache.set(f, readBody2(f));
    return cache.get(f);
  };
  const asksCaller = (f, depth = 0, seen = /* @__PURE__ */ new Set()) => {
    if (seen.has(f)) return false;
    seen.add(f);
    const b = body(f);
    if (b.caller) return true;
    if (depth >= 5) return true;
    return all.some((g) => b.calls.has(g.name) && (g.body?.read !== "full" || asksCaller(g, depth + 1, seen)));
  };
  const out = /* @__PURE__ */ new Map();
  for (const f of all) {
    if (f.kind !== "function" || f.schema !== "public" || !f.securityDefiner || f.body?.read !== "full" || !returnsRows(f)) continue;
    const by = canExecute(f, "anon").granted ? "anyone" : canExecute(f, "authenticated").granted ? "signed-in" : null;
    if (!by || doubt(f) || f.inArgs.some((a) => SECRET.test(a.name ?? "")) || asksCaller(f)) continue;
    const rowOf = f.returns?.name ?? null;
    const outs = f.args.filter((a) => ["FUNC_PARAM_OUT", "FUNC_PARAM_INOUT", "FUNC_PARAM_TABLE"].includes(a.mode)).map((a) => a.name);
    const gives = [.../* @__PURE__ */ new Set([...body(f).gives, ...outs])];
    for (const t of new Set(body(f).tables.map((x) => `${x.schema ?? "public"}\0${x.name}`))) {
      if (!out.has(t)) out.set(t, []);
      const list = out.get(t);
      if (!list.some((x) => x.function === f.name && x.by === by)) list.push({ function: f.name, by, wholeRow: rowOf === t.split("\0")[1] || /^(jsonb?|record)$/.test(rowOf ?? "") && body(f).whole(t.split("\0")[1]), gives, at: f.where?.file ? { file: f.where.file, line: f.where.line } : null });
    }
  }
  return out;
}
var SCALAR, CALLER, SECRET, nodesOf, returnsRows;
var init_functions = __esm({
  "src/functions.mjs"() {
    init_rolelock();
    SCALAR = /* @__PURE__ */ new Set(["bool", "boolean", "void", "trigger", "event_trigger", "int2", "int4", "int8", "integer", "bigint", "smallint", "numeric", "float4", "float8", "uuid", "date", "time", "timetz", "timestamp", "timestamptz", "interval"]);
    CALLER = /^(uid|jwt|role|email)$/;
    SECRET = /(^|_)(token|secret|otp|password|passcode|passwd|pin|hash)$/i;
    nodesOf = (f) => [...f.body?.sql ?? [], ...f.body?.plpgsql?.statements ?? [], ...f.body?.plpgsql?.exprs ?? []].map((x) => x.node);
    returnsRows = (f) => {
      if (f.returnsTrigger) return false;
      if (f.args.some((a) => ["FUNC_PARAM_OUT", "FUNC_PARAM_INOUT", "FUNC_PARAM_TABLE"].includes(a.mode))) return true;
      return !!f.returns?.name && !SCALAR.has(f.returns.name);
    };
  }
});

// src/dynamic.mjs
function executeTemplate(text2) {
  const m = /^\s*execute\s+(format\s*\(\s*)?/i.exec(text2);
  if (!m) return null;
  let i = m[0].length, out = "";
  const q = text2.slice(i);
  const dollar = /^\$([a-z_]*)\$/i.exec(q);
  if (dollar) {
    const end = q.indexOf(dollar[0], dollar[0].length);
    if (end < 0) return null;
    out = q.slice(dollar[0].length, end);
    i += end + dollar[0].length;
  } else {
    if (text2[i] !== "'") return null;
    for (i++; ; i++) {
      if (i >= text2.length) return null;
      if (text2[i] !== "'") {
        out += text2[i];
        continue;
      }
      if (text2[i + 1] === "'") {
        out += "'";
        i++;
        continue;
      }
      break;
    }
    i++;
  }
  const after = text2.slice(i);
  return (m[1] ? /^\s*[,)]/ : /^\s*(;|using\b|$)/i).test(after) ? out : null;
}
function dynamicEffect(template) {
  if (template == null || /--|\/\*/.test(template)) return void 0;
  const parts = template.split(";").map((p) => p.trim()).filter(Boolean);
  if (!parts.length) return void 0;
  const found = parts.map((p) => {
    if (HARMLESS2.some((r) => r.test(p))) return null;
    if (GRANT.test(p)) return { grant: true };
    if (RLS_ON.test(p)) return { rls: true };
    for (const r of LITERAL_TABLE) {
      const m = r.exec(p);
      if (m && !/%s/.test(p.replace(/^grant\s+select\s*\(\s*%s\s*\)/i, ""))) return { table: m[2].toLowerCase() };
    }
    return void 0;
  });
  if (found.includes(void 0)) return void 0;
  const rest = found.filter(Boolean);
  if (!rest.length) return null;
  return new Set(rest.map((r) => JSON.stringify(r))).size === 1 ? rest[0] : void 0;
}
function doBlockMayChangeAccess(text2) {
  const t = text2.replace(/--[^\n]*/g, " ").replace(/'(?:[^']|'')*'/g, "''").replace(/\b(insert\s+into|references|constraint|on)\s+[\w$."]+\s*\(/gi, " ").replace(/\bpg_(?:policies|policy)\b/gi, "policy");
  return ACCESS_WORDS.test(t);
}
var NAME, ON, re, REST, HARMLESS2, GRANT, RLS_ON, LITERAL_TABLE, ACCESS_WORDS;
var init_dynamic = __esm({
  "src/dynamic.mjs"() {
    NAME = String.raw`(?:%[IsL]|"[^"]+"|[a-z_][\w$]*)(?:\.(?:%[IsL]|"[^"]+"|[a-z_][\w$]*))?`;
    ON = String.raw`\s+on\s+(?:table\s+)?(?:only\s+)?`;
    re = (s2) => new RegExp(`^${s2}\\s*$`, "is");
    REST = String.raw`(?:(?!%s)[\s\S])*`;
    HARMLESS2 = [
      re(String.raw`drop\s+trigger\s[\s\S]*`),
      re(String.raw`create\s+(?:or\s+replace\s+)?(?:constraint\s+)?trigger\s${REST}`),
      re(String.raw`alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?${NAME}\s+drop\s+constraint\s+(?:if\s+exists\s+)?${NAME}(?:\s+cascade)?`),
      re(String.raw`alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?${NAME}\s+add\s+constraint\s+${NAME}\s+(?:check|unique|foreign\s+key|primary\s+key)\b${REST}`),
      re(String.raw`alter\s+publication\s+${NAME}\s+(?:add|drop)\s+table\s+${NAME}`),
      re(String.raw`(?:alter|drop)\s+(?:function|procedure|routine)\s[\s\S]*`),
      re(String.raw`(?:grant|revoke)\s[^;]*?\son\s+(?:all\s+)?(?:function|functions|procedure|procedures|routine|routines)\s[\s\S]*`),
      re(String.raw`(?:create\s+(?:unique\s+)?|drop\s+)index\s${REST}`),
      re(String.raw`comment\s+on\s${REST}`),
      re(String.raw`revoke\s[\s\S]*`),
      re(String.raw`grant\s${REST}\sto\s+(?:service_role|postgres)(?:\s*,\s*(?:service_role|postgres))*`),
      // A dropped permissive policy lets fewer people in; a restrictive one never counted towards an answer.
      re(String.raw`drop\s+policy\s[\s\S]*`),
      re(String.raw`create\s+policy\s+${NAME}${ON}${NAME}\s+as\s+restrictive\b[\s\S]*`),
      re(String.raw`create\s+policy\s+${NAME}${ON}${NAME}\s+(?:as\s+permissive\s+)?for\s+(?:insert|update|delete)\b[\s\S]*`)
    ];
    GRANT = re(String.raw`grant\s+(?:all(?:\s+privileges)?|[a-z,\s]+?)${ON}${NAME}\s+to\s+(?:(?:anon|authenticated|service_role|postgres)\s*,?\s*)+`);
    RLS_ON = re(String.raw`alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?${NAME}\s+(?:enable|force)\s+row\s+level\s+security`);
    LITERAL_TABLE = [
      /^(?:alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?)(?:public\.)?("?)([a-z_][\w$]*)\1(?=\s)(?!\.)/is,
      new RegExp(String.raw`^(?:create|alter)\s+policy\s+${NAME}${ON}(?:public\.)?("?)([a-z_][\w$]*)\1(?=\s)`, "is"),
      new RegExp(String.raw`^grant\s+[a-z,\s()%]+?${ON}(?:public\.)?("?)([a-z_][\w$]*)\1(?=\s)`, "is")
    ];
    ACCESS_WORDS = /\b(policy|policies|grant|revoke|security|rename|owner|view|rule|execute|perform|call|schema|inherit|drop\s+table|create\s+table)\b|\b(?!(?:exists|in|and|or|not|if|elsif|when|values|check|unique|key|references|using|array|any|all|count|now|format|coalesce|lower|upper|numeric|varchar|char|to_regclass|to_regtype|format_type|current_schema|bool_or|array_agg|enum|index|decimal|vector)\b)[a-z_][\w$]*(?:\.[a-z_][\w$]*)?\s*\(/i;
  }
});

// src/supabase.mjs
function isAppliedPath(p) {
  return /(^|\/)supabase\/migrations\/[^/]+$/.test(p) && isMigrationName(p) || /(^|\/)supabase\/schemas\/.+\.sql$/.test(p);
}
function orderSqlFiles(paths) {
  const mig = paths.filter((p) => inMigrations(p) && (isMigrationName(p) || TIMED.test(base(p))));
  const set = new Set(mig);
  return [...sortMigrations(mig), ...paths.filter((p) => !set.has(p)).sort(compareBytes)];
}
function policyReach(policies, { anonSelect, authSelect, bucket = null, proof = {} }) {
  const levels = [];
  const evidence = [];
  const notes = [];
  for (const p of policies) {
    if (!(p.command === "select" || p.command === "all")) continue;
    if (!p.permissive) continue;
    if (bucket != null && p.using && mentionsBucketId(p.using) && classify(p.using, { ...proof, bucket }) === "service-role") continue;
    const roles = p.roles ?? [];
    const forAnon = anonSelect && (roles.includes("public") || roles.includes("anon"));
    const forAuth = authSelect && (roles.includes("public") || roles.includes("authenticated"));
    if (!forAnon && !forAuth) continue;
    let cls = p.using ? classify(p.using, { ...proof, bucket }) : "unknown";
    if (p.where?.conditional || p.where?.via) {
      cls = "unknown";
      notes.push("conditional-policy");
    }
    if (cls === "service-role") continue;
    const some = cls === "unknown" && opensSomeRows(p.using, { ...proof, bucket });
    evidence.push({ policy: p.name, at: where(p.where), reads: cls, ...some ? { some: forAnon ? "anyone" : "signed-in" } : {} });
    if (forAnon) levels.push(cls === "anyone" ? "anyone" : cls === "unknown" ? "unknown" : null);
    if (forAuth) levels.push(cls === "anyone" || cls === "signed-in" ? "signed-in" : cls);
  }
  const restrictive = policies.filter((p) => !p.permissive && (p.command === "select" || p.command === "all"));
  return { level: anyOf(levels), evidence, restrictive, notes };
}
function canSelect(rel, role) {
  const t = hasPrivilege(rel, role, "select");
  if (t.granted) return t;
  for (const r of [role, "public"]) {
    const e = rel?.grants?.get(r)?.get("select");
    if (e && e.columns && e.columns.size) return { granted: true, via: "column", role: r, source: "explicit" };
  }
  return t;
}
function relationReach(model, rel, ctx) {
  const r = relationReachInner(model, rel, ctx);
  const uncertain = uncertaintyFor(model, rel, ctx);
  const name = rel.name;
  if (r.level === "anyone" && r.rlsOff && model.unknownEffects.some((u) => u.rls)) return { ...r, level: "unknown", why: [...r.why, "a loop Data Map couldn't follow switches Row Level Security on for some tables, and this may be one"] };
  const open = r.evidence.filter((x) => x.reads === "anyone" || x.reads === "signed-in");
  if (open.length && (r.level === "anyone" || r.level === "signed-in") && open.every((x) => ctx.dropBlocks.some((d) => namesIt(d.text, name) && comesAfter(d, x.at, ctx)))) return { ...r, level: "unknown", why: [...r.why, ...uncertain] };
  if (r.level === "signed-in" && (r.rlsOff ? isAppliedPath(rel.where?.file ?? "") : open.some((x) => isAppliedPath(x.at?.file ?? "")) || !ctx.applied)) return uncertain.length ? { ...r, why: [...r.why, ...uncertain] } : r;
  if (uncertain.length && r.level !== "anyone") return { ...r, level: "unknown", why: [...r.why, ...uncertain] };
  return r;
}
function relationReachInner(model, rel, ctx) {
  const anon = canSelect(rel, "anon");
  const auth = canSelect(rel, "authenticated");
  const why = [];
  const evidence = [];
  for (const [g, who] of [[anon, "anon"], [auth, "authenticated"]]) if (!g.granted) why.push(`${who} has no select grant`);
  let level;
  if (rel.kind === "view") {
    if (!anon.granted && !auth.granted) level = "service-role";
    else if (!rel.securityInvoker) {
      level = anon.granted ? "anyone" : "signed-in";
      why.push("the view runs with its owner's rights (no security_invoker), so the tables' Row Level Security doesn't apply");
    } else {
      const base2 = rel.base ? model.tables.get(rel.base) ?? model.views.get(rel.base) : null;
      if (base2 && base2 !== rel) {
        const r = relationReach(model, base2, ctx);
        level = r.level;
        why.push("the view uses the caller's rights (security_invoker), so it follows its table's rules");
        evidence.push(...r.evidence);
      } else {
        level = "unknown";
        why.push("the view uses the caller's rights, and Data Map couldn't tell which table's rules apply");
      }
    }
    const own = level === "service-role" ? null : viewRows(rel, ctx.proof);
    if (own) {
      const narrowed = allOf([level, own]);
      if (narrowed !== level) {
        level = narrowed;
        why.push("the view's own query returns only rows it links to the signed-in user");
      }
    }
    if (!own && (level === "anyone" || level === "signed-in") && viewAsks(rel, ctx.proof)) {
      level = "unknown";
      why.push("the view's own query asks who the caller is in a way Data Map can't work out");
    }
    if (rel.where?.conditional || rel.where?.via) level = "unknown";
    return { level, why, evidence };
  }
  if (!anon.granted && !auth.granted) {
    level = "service-role";
  } else if (!rel.rls.enabled) {
    level = anon.granted ? "anyone" : "signed-in";
    why.push("Row Level Security is off");
    return { level, why, evidence, rlsOff: true };
  } else {
    if (rel.rls.where) evidence.push({ rls: "on", at: where(rel.rls.where) });
    const pr = policyReach([...rel.policies.values()], { anonSelect: anon.granted, authSelect: auth.granted, proof: ctx.proof });
    evidence.push(...pr.evidence);
    level = pr.level ?? "service-role";
    if (pr.level == null) why.push("Row Level Security is on and no SELECT policy lets anon or authenticated in");
    else {
      why.push("Row Level Security is on; read by its SELECT policies");
      const words2 = { anyone: "every row, for anyone", "signed-in": "every row, for any signed-in user", members: "signed-in users who pass its check", owner: "each user's own rows", unknown: "rows Data Map can't work out" };
      for (const p of pr.evidence.slice(0, 3)) why.push(`policy "${String(p.policy).slice(0, 80)}" lets in ${p.some ? `${p.some === "anyone" ? "anyone" : "any signed-in user"}, to the rows that match its condition` : words2[p.reads] ?? "unknown rows"}`);
    }
    if (pr.restrictive.length && (level === "anyone" || level === "signed-in")) {
      level = "unknown";
      why.push("a restrictive policy narrows the permissive ones in a way Data Map doesn't work out");
    }
    if (pr.notes.includes("conditional-policy")) why.push("a policy is created inside conditional code (a DO block or function)");
    if (rel.rls.where?.conditional || rel.rls.where?.via) {
      level = level === "anyone" ? level : "unknown";
      why.push("Row Level Security is switched on inside conditional code, which may never run");
    }
  }
  return { level, why, evidence };
}
function uncertaintyFor(model, rel, ctx) {
  const out = [];
  const name = rel.name;
  if (model.unknownEffects.some((u) => anyTable(u) || u.table === name || u.grant && rightsTaken(rel))) out.push("a statement Data Map couldn't model may change it");
  if (model.wouldErrors.some((w) => w.object === name || w.object === rel.key)) out.push("a statement about it would fail on `supabase db push`");
  if (ctx.unreadSql.length) out.push(`${ctx.unreadSql.length} SQL file${ctx.unreadSql.length > 1 ? "s" : ""} couldn't be read`);
  if (ctx.unparsedTexts.some((t) => namesIt(t, name))) out.push("a SQL statement that names it couldn't be parsed");
  if (ctx.looseTexts.some((t) => namesIt(t, name))) out.push("a SQL file that isn't a migration changes its access, and it may never have run");
  if (ctx.doTexts.some((t) => namesIt(t, name))) out.push("a DO block that names it may change who can read it, and it may never run");
  return out;
}
function bucketsFrom(parsedFiles) {
  const buckets = /* @__PURE__ */ new Map();
  const isBuckets = (rv) => {
    const n = rangeVarName(rv);
    return n && n.name === "buckets" && n.schema === "storage";
  };
  for (const p of parsedFiles) {
    for (const s2 of p.statements) {
      const at = { file: p.path, line: s2.line };
      if (s2.kind === "InsertStmt" && isBuckets(s2.node.relation)) {
        const cols = (s2.node.cols ?? []).map((c) => c.ResTarget?.name);
        const rows = s2.node.selectStmt?.SelectStmt?.valuesLists ?? [];
        if (!rows.length) {
          buckets.set(`?${at.file}:${at.line}`, { id: null, public: null, at });
          continue;
        }
        for (const row of rows) {
          const vals = (row.List?.items ?? []).map((v) => literal(v) ?? literal(v?.TypeCast?.arg));
          const get = (c) => {
            const i = cols.indexOf(c);
            return i >= 0 ? vals[i] : void 0;
          };
          const id = get("id")?.value ?? get("name")?.value;
          if (typeof id !== "string") continue;
          const pub = get("public");
          const isPub = pub === void 0 ? false : pub && (pub.value === true || pub.value === "true") ? true : pub && (pub.value === false || pub.value === "false") ? false : null;
          buckets.set(id, { id, public: isPub, at });
        }
      } else if (s2.kind === "UpdateStmt" && isBuckets(s2.node.relation)) {
        const sets = (s2.node.targetList ?? []).map((t) => t.ResTarget).filter((t) => t?.name === "public");
        if (!sets.length) continue;
        const val = literal(sets[0].val) ?? literal(sets[0].val?.TypeCast?.arg);
        const pub = val && (val.value === true || val.value === "true") ? true : val && (val.value === false || val.value === "false") ? false : null;
        let target = null;
        const w = s2.node.whereClause?.A_Expr;
        if (w && strings(w.name)[0] === "=" && ["id", "name"].includes(columnName(w.lexpr))) target = literal(w.rexpr)?.value ?? null;
        for (const b of buckets.values()) {
          if (target == null || b.id === target) {
            b.public = target == null ? b.public === true || pub === true ? null : b.public : pub;
            b.at = { file: p.path, line: s2.line };
          }
        }
      }
    }
  }
  return [...buckets.values()];
}
function scopeUnknownEffect(u, texts) {
  if (NOT_ABOUT_READING.has(u.code)) return null;
  if (u.table != null) return u;
  const text2 = texts.get(u.file);
  if (typeof text2 !== "string" || !Number.isInteger(u.line)) return u;
  const lines = text2.split(/\r?\n/);
  if (typeof lines[u.line - 1] !== "string") return u;
  if (u.code === "dynamic-sql") {
    const from = lines.slice(u.line - 1, u.line + 60).join("\n");
    const at = lines[u.line - 1].search(/\bexecute\s+(?!function\b|procedure\b)/i);
    if (at < 0 || (lines[u.line - 1].replace(/'(?:[^']|'')*'/g, "").match(/\bexecute\b/gi) ?? []).length > 1) return u;
    const e = dynamicEffect(executeTemplate(from.slice(at)));
    return e === void 0 ? u : e && { ...u, ...e };
  }
  if (u.code === "nested-definition-in-do-block" && NESTED_FUNCTION.test(lines[u.line - 1])) return null;
  return u;
}
function tempOnlyTables(parsedFiles) {
  const temp = /* @__PURE__ */ new Set();
  const normal = /* @__PURE__ */ new Set();
  for (const p of parsedFiles) {
    for (const s2 of p.statements) {
      const rv = s2.kind === "CreateStmt" ? s2.node?.relation : s2.kind === "CreateTableAsStmt" ? s2.node?.into?.rel : s2.kind === "ViewStmt" ? s2.node?.view : null;
      if (!rv?.relname) continue;
      (rv.relpersistence === "t" ? temp : normal).add(rv.relname);
    }
  }
  return new Set([...temp].filter((n) => !normal.has(n)));
}
function supabaseFromCode(given, { unreadSql = [], texts = /* @__PURE__ */ new Map() } = {}) {
  const files = given.some((p) => isAppliedPath(p.path)) ? given.map((p) => isAppliedPath(p.path) || !p.statements.some(blanketRevoke) ? p : { ...p, statements: p.statements.filter((st) => !blanketRevoke(st)) }) : given;
  const parsedFiles = files.map((p) => p.statements.some((st) => st.kind === "DoStmt") ? { ...p, statements: p.statements.flatMap((st) => st.kind === "DoStmt" ? unroll(st) ?? [st] : [st]) } : p);
  const fullModel = buildModel(parsedFiles);
  const model = { ...fullModel, unknownEffects: fullModel.unknownEffects.map((u) => scopeUnknownEffect(u, texts)).filter(Boolean) };
  const unparsedTexts = [];
  for (const p of parsedFiles) {
    if (!p.unparsed.length) continue;
    const t = texts.get(p.path);
    if (typeof t === "string") unparsedTexts.push(t.toLowerCase());
  }
  const doTexts = parsedFiles.flatMap((p) => p.statements.filter((st) => st.kind === "DoStmt" && doBlockMayChangeAccess(st.text)).map((st) => st.text.toLowerCase()));
  const ACCESS = /* @__PURE__ */ new Set(["AlterTableStmt", "CreatePolicyStmt", "AlterPolicyStmt", "DropStmt", "GrantStmt", "RenameStmt", "ViewStmt", "AlterOwnerStmt", "DoStmt", "CreateFunctionStmt"]);
  const looseTexts = parsedFiles.filter((p) => !isAppliedPath(p.path)).flatMap((p) => p.statements.filter((st) => ACCESS.has(st.kind)).map((st) => st.text.toLowerCase()));
  const dropBlocks = parsedFiles.flatMap((p, order) => p.statements.filter((st) => st.kind === "DoStmt" && /\bdrop\s+policy\b/i.test(st.text) && doBlockMayChangeAccess(st.text)).map((st) => ({ text: st.text.toLowerCase(), order, line: st.line })));
  const fileOrder = new Map(parsedFiles.map((p, i) => [p.path, i]));
  const ctx = { dropBlocks, fileOrder, unreadSql, unparsedTexts, doTexts, looseTexts, applied: parsedFiles.some((p) => isAppliedPath(p.path)) };
  const blind = unreadSql.length > 0 || model.unknownEffects.some(anyTable);
  const named = (texts2, f) => texts2.some((t) => namesIt(t, f.name));
  ctx.proof = {
    model,
    trusted: (f) => !blind && !!f.where?.file && isAppliedPath(f.where.file) && !f.where.conditional && !f.where.via && !named(unparsedTexts, f) && !named(doTexts, f) && !named(looseTexts, f)
  };
  const tempOnly = tempOnlyTables(parsedFiles);
  const leftOut = { temp: tempOnly.size, test: 0 };
  const doTextsAll = parsedFiles.flatMap((p) => p.statements.filter((st) => st.kind === "DoStmt").map((st) => st.text.toLowerCase()));
  const locks = [...doTextsAll, ...unparsedTexts, ...looseTexts].filter((t) => /\brevoke\b/.test(t) && /\b(function|routine|procedure)s?\b/.test(t));
  const viaFunctions = functionReads(model, {
    doubt: (f) => !f.where?.file || ctx.applied && !isAppliedPath(f.where.file) || !!f.where.conditional || locks.some((t) => namesIt(t, f.name) || /%[is1]|\|\|/.test(t) || /\ball\s+(functions|routines)\b/.test(t))
  });
  const relations = [];
  for (const rel of [...model.tables.values(), ...model.views.values()]) {
    if (rel.external) continue;
    if (tempOnly.has(rel.name)) continue;
    if (rel.where?.file && SQL_TEST_PATH.test(rel.where.file)) {
      leftOut.test++;
      continue;
    }
    const exposed = rel.schema === "public";
    const columns = [...rel.columns?.entries() ?? []].map(([name, c]) => ({ name, type: c?.type ? `${c.type.name}${c.type.array ? "[]" : ""}` : null }));
    let r;
    if (!exposed) {
      r = { level: "unknown", why: [`it is in the ${rel.schema} schema; whether the API serves that schema is set in config.toml or the dashboard`], evidence: [] };
    } else {
      r = relationReach(model, rel, ctx);
    }
    relations.push({ kind: rel.kind === "view" ? "view" : "table", schema: rel.schema, name: rel.name, columns, at: where(rel.where), reach: r.level, why: r.why, evidence: r.evidence, viaFunctions: viaFunctions.get(`${rel.schema}\0${rel.name}`) ?? [] });
  }
  const objects = [...model.tables.values()].find((t) => t.schema === "storage" && t.name === "objects");
  const buckets = [];
  for (const b of bucketsFrom(parsedFiles)) {
    if (b.id == null) {
      buckets.push({ name: null, at: b.at, reach: "unknown", why: ["a bucket is created from a query Data Map couldn't read"], evidence: [] });
      continue;
    }
    const why = [];
    let level;
    const pr = objects ? policyReach([...objects.policies.values()], { anonSelect: true, authSelect: true, bucket: b.id, proof: ctx.proof }) : { level: null, evidence: [] };
    if (b.public === true) {
      level = "anyone";
      why.push("the bucket is public: anyone with a file's address can download it");
    } else if (b.public == null) {
      level = pr.level === "anyone" ? "anyone" : "unknown";
      why.push("whether the bucket is public is set in a way Data Map couldn't read");
    } else {
      level = pr.level ?? "service-role";
      why.push(pr.level == null ? "the bucket is private and no SELECT policy on storage.objects lets anon or authenticated read it" : "the bucket is private; read by the SELECT policies on storage.objects");
    }
    const unc = [];
    if (model.unknownEffects.some((u) => anyTable(u) || u.table === "objects")) unc.push("a statement Data Map couldn't model may change the storage policies");
    if (unreadSql.length) unc.push(`${unreadSql.length} SQL file${unreadSql.length > 1 ? "s" : ""} couldn't be read`);
    if (unc.length && level !== "anyone") {
      level = "unknown";
      why.push(...unc);
    }
    buckets.push({ name: b.id, at: b.at, reach: level, why, evidence: pr.evidence ?? [] });
  }
  const notes = [];
  const unparsed = parsedFiles.flatMap((p) => p.unparsed.map((u) => ({ file: p.path, line: u.line, code: u.code })));
  if (unparsed.length) notes.push({ code: "sql-unparsed", count: unparsed.length, where: unparsed.slice(0, 20) });
  if (leftOut.temp || leftOut.test) notes.push({ code: "left-out", temp: leftOut.temp, test: leftOut.test });
  if (fullModel.unknownEffects.length) notes.push({ code: "sql-unmodelled", count: fullModel.unknownEffects.length, setAside: fullModel.unknownEffects.length - model.unknownEffects.length, where: fullModel.unknownEffects.slice(0, 20).map((u) => ({ file: u.file, line: u.line, code: u.code })) });
  return { relations, buckets, notes, viaFunctions, hasStorageObjects: !!objects };
}
var where, TIMED, inMigrations, base, columnName, mentionsBucketId, comesAfter, namesIt, anyTable, rightsTaken, NESTED_FUNCTION, NOT_ABOUT_READING, SQL_TEST_PATH, isRevoke, blanketRevoke;
var init_supabase = __esm({
  "src/supabase.mjs"() {
    init_rolelock();
    init_reach();
    init_policy();
    init_unroll();
    init_functions();
    init_dynamic();
    init_policy();
    where = (p) => p && p.file ? { file: p.file, line: p.line || null } : null;
    TIMED = /^[0-9]{14}-[^/]*\.sql$/;
    inMigrations = (p) => /(^|\/)supabase\/migrations\/[^/]+$/.test(p);
    base = (p) => p.slice(p.lastIndexOf("/") + 1);
    columnName = (n) => {
      const c = n?.TypeCast ? n.TypeCast.arg : n;
      const f = c?.ColumnRef ? strings(c.ColumnRef.fields) : null;
      return f ? f[f.length - 1] : null;
    };
    mentionsBucketId = (node) => {
      let found = false;
      walk(node, (t, n) => {
        if (t === "ColumnRef" && strings(n.fields).at(-1) === "bucket_id") found = true;
        return !found;
      }, 2e4);
      return found;
    };
    comesAfter = (d, at, ctx) => {
      const f = ctx.fileOrder.get(at?.file);
      return f === void 0 || d.order > f || d.order === f && d.line > at.line;
    };
    namesIt = (text2, name) => {
      const n = name.toLowerCase();
      for (let i = text2.indexOf(n); i >= 0; i = text2.indexOf(n, i + 1)) {
        if (!/[a-z0-9_$]/.test(text2[i - 1] ?? " ") && !/[a-z0-9_$]/.test(text2[i + n.length] ?? " ")) return true;
      }
      return false;
    };
    anyTable = (u) => u.table == null && !u.grant && !u.rls;
    rightsTaken = (rel) => !canSelect(rel, "anon").granted || !canSelect(rel, "authenticated").granted;
    NESTED_FUNCTION = /^\s*create\s+(or\s+replace\s+)?function\b/i;
    NOT_ABOUT_READING = /* @__PURE__ */ new Set(["alter-unknown-function", "trigger-on-unknown-relation"]);
    SQL_TEST_PATH = /(^|\/)(tests?|__tests__|__mocks__|spec|specs|e2e|fixtures?|testdata)\//i;
    isRevoke = (n) => !!n && !n.is_grant;
    blanketRevoke = (st) => st.kind === "AlterDefaultPrivilegesStmt" && isRevoke(st.node?.action) || st.kind === "GrantStmt" && isRevoke(st.node) && (st.node.targtype === "ACL_TARGET_ALL_IN_SCHEMA" || st.node.objtype === "OBJECT_SCHEMA");
  }
});

// src/firebase.mjs
function stripComments(src) {
  let out = "";
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "/") {
      while (i < src.length && src[i] !== "\n") i++;
      continue;
    }
    if (c === "/" && src[i + 1] === "*") {
      const end = src.indexOf("*/", i + 2);
      const chunk = src.slice(i, end < 0 ? src.length : end + 2);
      out += chunk.replace(/[^\n]/g, " ");
      i = end < 0 ? src.length : end + 2;
      continue;
    }
    if (c === "'" || c === '"') {
      let j = i + 1;
      while (j < src.length && src[j] !== c && src[j] !== "\n") j += src[j] === "\\" ? 2 : 1;
      out += src.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    out += c;
    i++;
  }
  return out;
}
function splitTop(expr, op) {
  const parts = [];
  let depth = 0;
  let start = 0;
  let quote = null;
  for (let i = 0; i < expr.length; i++) {
    const c = expr[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === "'" || c === '"') quote = c;
    else if (c === "(" || c === "[") depth++;
    else if (c === ")" || c === "]") depth--;
    else if (depth === 0 && expr.startsWith(op, i)) {
      parts.push(expr.slice(start, i));
      start = i + op.length;
      i += op.length - 1;
    }
  }
  parts.push(expr.slice(start));
  return parts.map((p) => p.trim());
}
function classifyCondition(expr, { vars = /* @__PURE__ */ new Set(), fns = /* @__PURE__ */ new Map(), flavour = "rules" } = {}, depth = 0) {
  let e = String(expr ?? "").trim();
  if (depth > 30 || e.length > 4e3) return "unknown";
  while (wrapped(e)) e = e.slice(1, -1).trim();
  const ors = splitTop(e, "||");
  if (ors.length > 1) return anyOf(ors.map((p) => classifyCondition(p, { vars, fns, flavour }, depth + 1))) ?? "unknown";
  const ands = splitTop(e, "&&");
  if (ands.length > 1) return allOf(ands.map((p) => classifyCondition(p, { vars, fns, flavour }, depth + 1))) ?? "unknown";
  const s2 = e.replace(/\s+/g, "");
  if (s2 === "true") return "anyone";
  if (s2 === "false") return "service-role";
  const auth = flavour === "rtdb" ? "auth" : "request\\.auth";
  if (new RegExp(`^(${auth}|${auth}\\.uid)(!=|!==)null$`).test(s2) || new RegExp(`^null(!=|!==)(${auth}|${auth}\\.uid)$`).test(s2)) return "signed-in";
  const uid = flavour === "rtdb" ? "auth\\.uid" : "request\\.auth\\.uid";
  const m = new RegExp(`^${uid}(===|==)(.+)$`).exec(s2) ?? new RegExp(`^(.+?)(===|==)${uid}$`).exec(s2);
  if (m) {
    const other = m[1] === "==" || m[1] === "===" ? m[2] : m[1];
    if (flavour === "rtdb" && /^\$[A-Za-z0-9_]+$/.test(other)) return "owner";
    if (flavour === "rules" && (vars.has(other) || /^resource\.data\.[A-Za-z0-9_]+$/.test(other) || /^resource\.data\[['"][A-Za-z0-9_]+['"]\]$/.test(other))) return "owner";
    return "unknown";
  }
  const call = /^([A-Za-z_][A-Za-z0-9_]*)\(\)$/.exec(s2);
  if (call && fns.has(call[1]) && fns.get(call[1]) != null) return classifyCondition(fns.get(call[1]), { vars, fns, flavour }, depth + 1);
  return "unknown";
}
function flatten(block, { prefix: prefix2 = [], vars = /* @__PURE__ */ new Set(), fns = /* @__PURE__ */ new Map(), inherited = [] } = {}, out = []) {
  const scopeFns = new Map([...fns, ...block.functions]);
  for (const m of block.matches) {
    const segs = [...prefix2, ...m.segs];
    const v = new Set(vars);
    for (const s2 of m.segs) {
      const mm = /^\{([A-Za-z0-9_]+)(=\*\*)?\}$/.exec(s2);
      if (mm) v.add(mm[1]);
    }
    const fnsHere = new Map([...scopeFns, ...m.body.functions]);
    const reads = m.body.allows.filter((a) => a.methods.some((x) => READ_METHODS.has(x)));
    const own = reads.map((a) => ({ level: classifyCondition(a.cond, { vars: v, fns: fnsHere }), line: a.line, cond: a.cond }));
    const recursive = m.segs.some((s2) => /=\*\*\}$/.test(s2));
    const levelOwn = anyOf(own.map((o) => o.level));
    out.push({ segs, line: m.line, own: levelOwn, inherited: anyOf(inherited.map((x) => x.level)), rules: own, recursive });
    const nextInherited = recursive && levelOwn ? [...inherited, { level: levelOwn }] : inherited;
    flatten(m.body, { prefix: segs, vars: v, fns: fnsHere, inherited: nextInherited }, out);
  }
  return out;
}
function covers(P, E) {
  let i = 0;
  for (; i < P.length; i++) {
    if (/^\{[A-Za-z0-9_]+=\*\*\}$/.test(P[i])) return true;
    if (i >= E.length) return false;
    if (/^\{[A-Za-z0-9_]+\}$/.test(P[i])) continue;
    if (P[i] !== E[i]) return false;
  }
  return i === E.length;
}
function parseRulesFile(path4, text2, service) {
  if (text2.length > MAX_RULES_BYTES) return { entries: [], errors: 1, unread: true, levelFor: () => "unknown" };
  const p = new RulesParser(text2);
  const root = p.block();
  const flat = flatten(root);
  const strip = (segs) => {
    if (service === "firestore" && segs[0] === "databases" && segs[2] === "documents") return segs.slice(3);
    if (service === "storage" && segs[0] === "b" && segs[2] === "o") return segs.slice(3);
    return segs;
  };
  const patterns = flat.map((f) => ({ ...f, path: strip(f.segs) })).filter((f) => f.path.length);
  const levelFor = (E) => {
    const hits = patterns.filter((f) => f.own && covers(f.path, E));
    let level = anyOf(hits.map((f) => f.own));
    if (level == null) level = p.errors ? "unknown" : "service-role";
    else if (p.errors && level !== "anyone") level = "unknown";
    return { level, hits };
  };
  const entries = [];
  for (const f of patterns) {
    const segs = f.path;
    const named = segs.filter((x) => !x.startsWith("{")).length;
    const { level, hits } = levelFor(segs);
    const why = [];
    if (f.rules.length) why.push(...f.rules.map((r) => `allow read if ${r.cond.replace(/\s+/g, " ").slice(0, 160)}`));
    const others = hits.filter((h) => h !== f);
    if (others.length) why.push(`${others.length === 1 ? "a wider match also applies" : `${others.length} wider matches also apply`}: ${others.slice(0, 2).map((h) => `match /${h.path.join("/")} (line ${h.line})`).join(", ")}`);
    if (!hits.length) why.push(p.errors ? "part of the rules file couldn't be read" : "no rule allows reading it, so only your servers' admin access can");
    else if (p.errors && level === "unknown") why.push("part of the rules file couldn't be read");
    entries.push({
      kind: service === "storage" ? "storage-path" : "collection",
      name: f.recursive && !named && segs.length === 1 ? "every document" : segs.join("/"),
      firstSegment: segs[0]?.startsWith("{") ? null : segs[0],
      at: { file: path4, line: f.line },
      reach: level,
      why
    });
  }
  return { entries, errors: p.errors, unread: false, levelFor: (E) => levelFor(E).level };
}
function parseRtdbRules(path4, text2) {
  if (text2.length > MAX_RULES_BYTES) return { entries: [], errors: 1, unread: true };
  let json;
  try {
    json = JSON.parse(stripComments(text2).replace(/,(\s*[}\]])/g, "$1"));
  } catch {
    return { entries: [], errors: 1, unread: true };
  }
  const rules = json && typeof json === "object" ? json.rules : null;
  if (!rules || typeof rules !== "object") return { entries: [], errors: 1, unread: true };
  const entries = [];
  const levelOf = (v) => v === true ? "anyone" : v === false ? "service-role" : typeof v === "string" ? classifyCondition(v, { flavour: "rtdb" }) : "unknown";
  const visit = (node, segs, inherited, depth) => {
    if (!node || typeof node !== "object" || depth > 32) return;
    const own = Object.hasOwn(node, ".read") ? levelOf(node[".read"]) : null;
    const level = anyOf([own, inherited]);
    const named = segs.filter((s2) => !s2.startsWith("$")).length;
    if (segs.length === 0 && own || named) {
      const why = [];
      if (own) why.push(`.read is ${typeof node[".read"] === "string" ? JSON.stringify(node[".read"]).slice(0, 160) : String(node[".read"])}`);
      if (inherited) why.push("a .read rule above it applies to everything below");
      if (!level) why.push("no .read rule allows it, so only your servers' admin access can read it");
      entries.push({ kind: "rtdb-path", name: segs.length ? segs.join("/") : "/ (the whole database)", firstSegment: segs[0] && !segs[0].startsWith("$") ? segs[0] : null, at: { file: path4, line: null }, reach: level ?? "service-role", why });
    }
    for (const k of Object.keys(node)) if (!k.startsWith(".")) visit(node[k], [...segs, k], level, depth + 1);
  };
  visit(rules, [], null, 0);
  return { entries, errors: 0, unread: false };
}
var MAX_RULES_BYTES, RulesParser, wrapped, READ_METHODS;
var init_firebase = __esm({
  "src/firebase.mjs"() {
    init_reach();
    MAX_RULES_BYTES = 1024 * 1024;
    RulesParser = class {
      constructor(text2) {
        this.s = stripComments(text2);
        this.i = 0;
        this.errors = 0;
        this.steps = 0;
      }
      line(at = this.i) {
        let n = 1;
        for (let k = 0; k < at && k < this.s.length; k++) if (this.s.charCodeAt(k) === 10) n++;
        return n;
      }
      ws() {
        while (this.i < this.s.length && /\s/.test(this.s[this.i])) this.i++;
      }
      word() {
        this.ws();
        const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(this.s.slice(this.i, this.i + 100));
        if (!m) return null;
        this.i += m[0].length;
        return m[0];
      }
      // Text up to `;` or the `}` that closes the current block, at bracket depth 0, outside strings.
      until(stops) {
        let depth = 0;
        const start = this.i;
        while (this.i < this.s.length) {
          const c = this.s[this.i];
          if (c === "'" || c === '"') {
            let j = this.i + 1;
            while (j < this.s.length && this.s[j] !== c) j += this.s[j] === "\\" ? 2 : 1;
            this.i = j + 1;
            continue;
          }
          if (depth === 0 && stops.includes(c)) break;
          if (c === "(" || c === "[" || c === "{") depth++;
          else if (c === ")" || c === "]" || c === "}") depth = Math.max(0, depth - 1);
          this.i++;
        }
        return this.s.slice(start, this.i);
      }
      path() {
        this.ws();
        const segs = [];
        while (this.s[this.i] === "/") {
          this.i++;
          if (this.s[this.i] === "{") {
            const end = this.s.indexOf("}", this.i);
            if (end < 0) return null;
            segs.push(this.s.slice(this.i, end + 1));
            this.i = end + 1;
          } else {
            const m = /^[^/\s{]*/.exec(this.s.slice(this.i, this.i + 300));
            segs.push(m[0]);
            this.i += m[0].length;
          }
        }
        return segs;
      }
      // Parse statements until the closing `}` (or the end). Returns { matches, allows, functions }.
      block(depth = 0) {
        const out = { matches: [], allows: [], functions: /* @__PURE__ */ new Map() };
        while (this.i < this.s.length) {
          if (++this.steps > 2e5 || depth > 50) {
            this.errors++;
            this.i = this.s.length;
            break;
          }
          this.ws();
          const c = this.s[this.i];
          if (c === void 0) break;
          if (c === "}") {
            this.i++;
            return out;
          }
          if (c === ";") {
            this.i++;
            continue;
          }
          const at = this.i;
          const w = this.word();
          if (w === "match") {
            const segs = this.path();
            this.ws();
            if (!segs || this.s[this.i] !== "{") {
              this.errors++;
              this.until([";", "}"]);
              continue;
            }
            this.i++;
            const body = this.block(depth + 1);
            out.matches.push({ segs, line: this.line(at), body });
          } else if (w === "allow") {
            const head = this.until([":", ";", "}"]);
            const methods = head.split(",").map((m) => m.trim()).filter(Boolean);
            let cond = "true";
            if (this.s[this.i] === ":") {
              this.i++;
              const rest = this.until([";", "}"]).trim();
              cond = rest.replace(/^if\b/, "").trim();
            }
            if (this.s[this.i] === ";") this.i++;
            out.allows.push({ methods, cond, line: this.line(at) });
          } else if (w === "function") {
            const name = this.word();
            this.ws();
            const params = this.s[this.i] === "(" ? this.until(["{"]) : "";
            if (this.s[this.i] !== "{") {
              this.errors++;
              continue;
            }
            this.i++;
            const bodyStart = this.i;
            let d = 1;
            while (this.i < this.s.length && d > 0) {
              if (this.s[this.i] === "{") d++;
              else if (this.s[this.i] === "}") d--;
              this.i++;
            }
            const body = this.s.slice(bodyStart, this.i - 1);
            const m = /^\s*(?:let\s[^;]*;\s*)*return\s+([\s\S]*?);?\s*$/.exec(body);
            const noArgs = /^\(\s*\)$/.test(params.trim());
            if (name) out.functions.set(name, noArgs && m && !/\blet\b/.test(body) ? m[1].trim() : null);
          } else if (w === "service") {
            this.until(["{"]);
            if (this.s[this.i] === "{") {
              this.i++;
              const body = this.block(depth + 1);
              out.matches.push(...body.matches);
              out.allows.push(...body.allows);
              for (const [k, v] of body.functions) out.functions.set(k, v);
            }
          } else if (w === "rules_version") {
            this.until([";", "}"]);
          } else {
            this.errors++;
            this.until([";", "}"]);
            if (this.s[this.i] === ";") this.i++;
          }
        }
        return out;
      }
    };
    wrapped = (e) => {
      if (!(e.startsWith("(") && e.endsWith(")"))) return false;
      let d = 0;
      for (let i = 0; i < e.length; i++) {
        if (e[i] === "(") d++;
        else if (e[i] === ")") d--;
        if (d === 0 && i < e.length - 1) return false;
      }
      return true;
    };
    READ_METHODS = /* @__PURE__ */ new Set(["read", "get", "list"]);
  }
});

// src/orm.mjs
function withoutBlocks(text2) {
  let out = "", q = false;
  for (let i = 0; i < text2.length; i++) {
    const c = text2[i];
    if (c === "\n") q = false;
    else if (c === "\\" && q) {
      out += c + (text2[++i] ?? "");
      continue;
    } else if (c === '"') q = !q;
    else if (!q && c === "/" && text2[i + 1] === "/") {
      const e = text2.indexOf("\n", i);
      if (e < 0) break;
      out += "\n";
      i = e;
      continue;
    } else if (!q && c === "/" && text2[i + 1] === "*") {
      const e = text2.indexOf("*/", i + 2), end = e < 0 ? text2.length : e + 2;
      for (let k = i; k < end; k++) if (text2[k] === "\n") out += "\n";
      i = end - 1;
      continue;
    }
    out += c;
  }
  return out;
}
function blocksOf(text2) {
  const lines = withoutBlocks(text2).split("\n");
  const blocks = [];
  let cur = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!cur) {
      const m = /^(model|view|type|enum|datasource|generator)\s+([A-Za-z][A-Za-z0-9_]*)\s*\{(.*)$/.exec(line);
      if (!m) continue;
      cur = { kind: m[1], id: m[2], line: i + 1, body: [] };
      const rest = m[3].trim();
      if (rest.endsWith("}")) {
        cur.body.push(rest.slice(0, -1).trim());
        blocks.push(cur);
        cur = null;
      } else if (rest) cur.body.push(rest);
    } else if (line.startsWith("}")) {
      blocks.push(cur);
      cur = null;
    } else {
      cur.body.push(line);
    }
  }
  return blocks;
}
function parsePrismaFiles(files) {
  const parsed = files.map((f) => ({ path: f.path, blocks: blocksOf(f.text) }));
  const all = parsed.flatMap((p) => p.blocks);
  const relations = new Set(all.filter((b) => b.kind === "model" || b.kind === "view").map((b) => b.id));
  const embedded = new Set(all.filter((b) => b.kind === "type").map((b) => b.id));
  return parsed.map(({ path: path4, blocks }) => {
    const source = blocks.find((b) => b.kind === "datasource");
    const provider = source ? /\bprovider\s*=\s*"([^"]*)"/.exec(source.body.join("\n"))?.[1] ?? null : null;
    const tables = [];
    for (const b of blocks) {
      if (b.kind !== "model" && b.kind !== "view") continue;
      const text2 = b.body.filter((l) => l.startsWith("@@")).join("\n");
      const columns = [];
      for (const l of b.body) {
        const m = /^([A-Za-z][A-Za-z0-9_]*)\s+(Unsupported\("([^"]*)"\)|[A-Za-z][A-Za-z0-9_]*)(\[\])?(\?)?(\s.*)?$/.exec(l);
        if (!m || relations.has(m[2])) continue;
        const attrs = m[6] ?? "";
        const native = NATIVE.find(([re2]) => re2.test(attrs))?.[1];
        const base2 = m[3]?.replace(/\(.*$/, "").trim() ?? native ?? (embedded.has(m[2]) ? "jsonb" : typeOf2(m[2]));
        columns.push({ name: quoted(attrs, "(?<!@)@map") ?? m[1], type: `${base2}${m[4] ? "[]" : ""}` });
      }
      tables.push({ kind: b.kind === "view" ? "view" : "table", schema: quoted(text2, "@@schema") ?? "public", name: quoted(text2, "@@map") ?? b.id, columns, at: { file: path4, line: b.line } });
    }
    return { path: path4, provider, tables };
  });
}
function builderOf(node) {
  let cur = node;
  for (let i = 0; cur && i < 40; i++) {
    if (cur.type !== "CallExpression") return null;
    if (cur.callee?.type === "Identifier") return cur;
    if (cur.callee?.type !== "MemberExpression") return null;
    if (cur.callee.object?.type === "Identifier") return { ...cur, callee: cur.callee.property };
    cur = cur.callee.object;
  }
  return null;
}
function assigned(text2, call) {
  const out = [];
  for (const m of text2.matchAll(call)) {
    const left = /([A-Za-z_$][\w$]*)\s*=\s*$/.exec(text2.slice(Math.max(0, m.index - 120), m.index));
    if (left) out.push([left[1], m]);
  }
  return out;
}
function drizzleNames(files) {
  const schemas = /* @__PURE__ */ new Map(), makers = /* @__PURE__ */ new Map(), twice = /* @__PURE__ */ new Set();
  let snakeCase = false;
  for (const { text: text2 } of files) {
    if (!/drizzle/.test(text2)) continue;
    snakeCase ||= SNAKE.test(text2);
    for (const [name, m] of assigned(text2, /\b(pg|mysql)Schema\(\s*["'`]([^"'`\n]{1,63})["'`]\s*\)/g)) {
      const cur = schemas.get(name);
      if (cur && cur.name !== m[2]) twice.add(name);
      schemas.set(name, { name: m[2], provider: TABLE_CALL[`${m[1]}Table`] });
    }
    for (const [name, m] of assigned(text2, /\b(pg|mysql|sqlite)TableCreator\(/g)) makers.set(name, TABLE_CALL[`${m[1]}Table`]);
    for (const m of text2.matchAll(/\b(pg|mysql|sqlite)Table as ([A-Za-z_$][\w$]*)/g)) makers.set(m[2], TABLE_CALL[`${m[1]}Table`]);
  }
  for (const n of twice) schemas.delete(n);
  return { schemas, makers, snakeCase };
}
function drizzleTable(n, str, { schemas = /* @__PURE__ */ new Map(), makers = /* @__PURE__ */ new Map(), snakeCase = false } = {}) {
  const c = n.callee;
  let provider = c?.type !== "Identifier" ? null : Object.hasOwn(TABLE_CALL, c.name) ? TABLE_CALL[c.name] : makers.get(c.name);
  const viaSchema = !provider && c?.type === "MemberExpression" && !c.computed && c.property?.name === "table";
  if (!provider && !viaSchema) return null;
  const name = str(n.arguments[0]);
  let cols = n.arguments[1];
  if (cols?.type === "ArrowFunctionExpression") cols = cols.body;
  if (cols?.type === "BlockStatement") cols = cols.body.find((x) => x.type === "ReturnStatement")?.argument;
  if (name == null || cols?.type !== "ObjectExpression") return null;
  const columns = [];
  let spread = false;
  for (const p of cols.properties) {
    if (p.type === "SpreadElement") spread = true;
    if (p.type !== "ObjectProperty" || p.computed) continue;
    const key = p.key?.type === "Identifier" ? p.key.name : str(p.key);
    const b = builderOf(p.value);
    if (!key || !b) continue;
    columns.push({ name: str(b.arguments[0]) ?? (snakeCase ? snake(key) : key), type: Object.hasOwn(DRIZZLE_TYPES, b.callee?.name ?? "") ? DRIZZLE_TYPES[b.callee.name] : null });
  }
  const from = viaSchema && c.object?.type === "Identifier" ? schemas.get(c.object.name) : null;
  if (viaSchema && !from && (!columns.length || columns.some((x) => x.type == null))) return null;
  return { name, provider: provider ?? from?.provider ?? null, schema: viaSchema ? from?.name ?? null : "public", columns, spread };
}
function signOfSupabase(files) {
  return files.find((f) => WORD.test(f.path) || WORD.test(f.text) || f.kind === "sql" && IN_SQL.test(f.text))?.path ?? null;
}
var NATIVE, PRISMA_TYPES, quoted, typeOf2, TABLE_CALL, DRIZZLE_TYPES, SNAKE, snake, WORD, IN_SQL;
var init_orm = __esm({
  "src/orm.mjs"() {
    NATIVE = [[/@db\.Uuid\b/, "uuid"], [/@db\.Inet\b/, "inet"], [/@db\.Date\b/, "date"], [/@db\.(Time|Timetz)\b/, "time"]];
    PRISMA_TYPES = { String: "text", Int: "integer", BigInt: "bigint", Float: "double precision", Decimal: "numeric", Boolean: "boolean", DateTime: "timestamptz", Json: "jsonb", Bytes: "bytea" };
    quoted = (text2, attr) => new RegExp(`${attr}\\(\\s*(?:name\\s*:\\s*)?"((?:[^"\\\\]|\\\\.)*)"`).exec(text2)?.[1] ?? null;
    typeOf2 = (name) => Object.hasOwn(PRISMA_TYPES, name) ? PRISMA_TYPES[name] : "enum";
    TABLE_CALL = { pgTable: "postgresql", mysqlTable: "mysql", sqliteTable: "sqlite" };
    DRIZZLE_TYPES = { text: "text", varchar: "text", char: "text", citext: "text", uuid: "uuid", integer: "integer", int: "integer", serial: "integer", bigserial: "bigint", bigint: "bigint", smallint: "integer", real: "real", numeric: "numeric", decimal: "numeric", doublePrecision: "double precision", boolean: "boolean", timestamp: "timestamptz", datetime: "timestamptz", date: "date", time: "time", json: "jsonb", jsonb: "jsonb", inet: "inet", cidr: "inet", geometry: "geometry", point: "point" };
    SNAKE = /\bcasing: ?["']snake_case["']/;
    snake = (s2) => s2.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase();
    WORD = /supabase/i;
    IN_SQL = /\brow\s+level\s+security\b|\bcreate\s+policy\b|\bauth\s*\.\s*(uid|jwt|role|email|users)\b|\bstorage\s*\.\s*(buckets|objects)\b|\b(grant|revoke)\b[^;]{1,300}\b(to|from)\s[^;]{0,60}\b(anon|authenticated|service_role)\b/i;
  }
});

// src/appcode.mjs
function strVal(n) {
  if (!n) return null;
  if (n.type === "StringLiteral") return n.value;
  if (n.type === "TemplateLiteral" && n.expressions.length === 0 && n.quasis.length === 1) return n.quasis[0].value.cooked ?? null;
  return null;
}
function objectKeys(n) {
  if (!n) return [];
  if (n.type === "ArrayExpression") return n.elements.flatMap((e) => objectKeys(e));
  if (n.type !== "ObjectExpression") return [];
  const out = [];
  for (const p of n.properties) {
    if (p.type !== "ObjectProperty" && p.type !== "ObjectMethod") continue;
    if (p.computed) continue;
    const k = p.key?.type === "Identifier" ? p.key.name : strVal(p.key);
    if (k) out.push(k);
  }
  return out;
}
function selectColumns(text2) {
  const out = [];
  let depth = 0;
  let cur = "";
  for (const c of String(text2).slice(0, 4e3)) {
    if (c === "(") depth++;
    else if (c === ")") depth--;
    if (depth === 0 && c === ",") {
      out.push(cur);
      cur = "";
    } else if (depth === 0 && c !== ")") cur += c;
  }
  out.push(cur);
  return out.map((s2) => s2.trim()).filter((s2) => s2 && s2 !== "*" && !s2.endsWith("(")).map((s2) => s2.replace(/\(.*$/s, "").split("::")[0]).map((s2) => (s2.includes(":") ? s2.slice(s2.indexOf(":") + 1) : s2).replace(/^!?inner$/, "").replace(/!.*$/, "").trim()).filter((s2) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(s2));
}
function walkAst(root, visit) {
  const stack = [root];
  let n = 0;
  while (stack.length) {
    const cur = stack.pop();
    if (!cur || typeof cur !== "object") continue;
    if (++n > MAX_NODES) return false;
    if (Array.isArray(cur)) {
      for (let i = cur.length - 1; i >= 0; i--) stack.push(cur[i]);
      continue;
    }
    if (typeof cur.type === "string") visit(cur);
    for (const k of Object.keys(cur)) {
      if (k === "loc" || k === "start" || k === "end" || k === "extra" || k === "range") continue;
      const v = cur[k];
      if (v && typeof v === "object") stack.push(v);
    }
  }
  return true;
}
function fromCallBelow(node, depth = 0) {
  let cur = node;
  while (cur && depth++ < 50) {
    if (cur.type === "CallExpression" || cur.type === "OptionalCallExpression") {
      const callee = cur.callee;
      if (propName(callee) === "from" && strVal(cur.arguments[0]) != null) return { name: strVal(cur.arguments[0]), storage: propName(callee.object) === "storage", schema: schemaOf(callee.object) };
      cur = callee?.object ?? null;
    } else if (cur.type === "MemberExpression" || cur.type === "OptionalMemberExpression") cur = cur.object;
    else if (cur.type === "AwaitExpression" || cur.type === "TSNonNullExpression" || cur.type === "TSAsExpression") cur = cur.expression ?? cur.argument;
    else return null;
  }
  return null;
}
function schemaOf(obj) {
  if (obj && (obj.type === "CallExpression" || obj.type === "OptionalCallExpression") && propName(obj.callee) === "schema") return strVal(obj.arguments[0]);
  return null;
}
function readAppCode(files) {
  const out = { tables: /* @__PURE__ */ new Map(), buckets: /* @__PURE__ */ new Map(), firestore: /* @__PURE__ */ new Map(), rtdb: /* @__PURE__ */ new Map(), types: /* @__PURE__ */ new Map(), drizzle: [], unparsed: [] };
  const table = (schema, name, at) => {
    const key = `${schema ?? "public"}\0${name}`;
    if (!out.tables.has(key)) out.tables.set(key, { schema: schema ?? "public", name, columns: /* @__PURE__ */ new Set(), at });
    return out.tables.get(key);
  };
  const coll = (map, name, at) => {
    if (!map.has(name)) map.set(name, { name, columns: /* @__PURE__ */ new Set(), at });
    return map.get(name);
  };
  const names = drizzleNames(files);
  const maker = names.makers.size ? new RegExp(`(?<![\\w$])(${[...names.makers.keys()].map((n) => n.replace(/\$/g, "\\$")).join("|")})\\(`) : null;
  for (const f of files) {
    if (!/\.(m|c)?[jt]sx?$/.test(f.path)) continue;
    if (!/\.from\(|collection\(|\bdoc\(|\bref\(|Tables|\.collection\(|\b(pg|mysql|sqlite)Table(Creator)?\b|\.table\(/.test(f.text) && !maker?.test(f.text)) continue;
    const r = parseTs(f.path.replace(/\.cjs$/, ".js").replace(/\.cts$/, ".ts"), f.text);
    if (!r.ok) {
      out.unparsed.push({ file: f.path, line: r.line ?? null, code: r.code });
      continue;
    }
    const at = (n) => ({ file: f.path, line: n.loc?.start?.line ?? null });
    walkAst(r.ast, (n) => {
      if (n.type === "CallExpression" || n.type === "OptionalCallExpression") {
        const name = propName(n.callee);
        const callee = n.callee;
        const dz = drizzleTable(n, strVal, names);
        if (dz) out.drizzle.push({ kind: "table", ...dz, at: at(n) });
        if (name && (callee?.type === "MemberExpression" || callee?.type === "OptionalMemberExpression")) {
          if (name === "from" && strVal(n.arguments[0]) != null) {
            const tname = strVal(n.arguments[0]);
            if (propName(callee.object) === "storage") coll(out.buckets, tname, at(n));
            else if (/^[A-Za-z_][A-Za-z0-9_$ -]{0,62}$/.test(tname)) table(schemaOf(callee.object), tname, at(n));
          } else if (["select", "insert", "update", "upsert"].includes(name) || FILTERS.has(name)) {
            const from = fromCallBelow(callee.object);
            if (from && !from.storage) {
              const t = table(from.schema, from.name, at(n));
              if (name === "select") for (const c of selectColumns(strVal(n.arguments[0]) ?? "")) t.columns.add(c);
              else if (FILTERS.has(name)) {
                const c = strVal(n.arguments[0]);
                if (c && /^[A-Za-z_][A-Za-z0-9_]*$/.test(c)) t.columns.add(c);
              } else for (const k of objectKeys(n.arguments[0])) t.columns.add(k);
            }
          } else if (name === "collection" && strVal(n.arguments[0]) != null) {
            coll(out.firestore, strVal(n.arguments[0]).split("/")[0], at(n));
          }
        }
        if (callee?.type === "Identifier") {
          const fn = callee.name;
          if ((fn === "collection" || fn === "doc" || fn === "collectionGroup") && n.arguments.length >= 2) {
            const p = strVal(n.arguments[1]);
            if (p) coll(out.firestore, p.split("/").filter(Boolean)[0] ?? p, at(n));
          } else if (fn === "ref" && n.arguments.length >= 2) {
            const p = strVal(n.arguments[1]);
            if (p) coll(out.rtdb, p.split("/").filter(Boolean)[0] ?? p, at(n));
          } else if (FIRESTORE_WRITES.has(fn) && n.arguments.length >= 2) {
            const target = n.arguments[0];
            const tc = target?.type === "CallExpression" && target.callee?.type === "Identifier" && ["collection", "doc"].includes(target.callee.name) ? strVal(target.arguments[1]) : null;
            if (tc) {
              const c = coll(out.firestore, tc.split("/").filter(Boolean)[0] ?? tc, at(n));
              for (const k of objectKeys(n.arguments[1])) c.columns.add(k);
            }
          }
        }
      }
      if (n.type === "TSPropertySignature" && !n.computed && ["Tables", "Views"].includes(n.key?.name ?? strVal(n.key))) {
        const lit2 = n.typeAnnotation?.typeAnnotation;
        if (lit2?.type !== "TSTypeLiteral") return;
        for (const m of lit2.members) {
          if (m.type !== "TSPropertySignature") continue;
          const tname = m.key?.name ?? strVal(m.key);
          const body = m.typeAnnotation?.typeAnnotation;
          if (!tname || body?.type !== "TSTypeLiteral") continue;
          const row = body.members.find((x) => x.type === "TSPropertySignature" && (x.key?.name ?? strVal(x.key)) === "Row");
          const rowLit = row?.typeAnnotation?.typeAnnotation;
          if (rowLit?.type !== "TSTypeLiteral") continue;
          const cols = [];
          for (const c of rowLit.members) {
            if (c.type !== "TSPropertySignature") continue;
            const cname = c.key?.name ?? strVal(c.key);
            if (cname) cols.push({ name: cname, type: tsType(c.typeAnnotation?.typeAnnotation) });
          }
          const key = `${n.key?.name ?? strVal(n.key)}\0${tname}`;
          if (!out.types.has(key)) out.types.set(key, { kind: (n.key?.name ?? strVal(n.key)) === "Views" ? "view" : "table", name: tname, columns: cols, at: at(m) });
        }
      }
    });
  }
  return out;
}
function tsType(t) {
  if (!t) return null;
  if (t.type === "TSUnionType") {
    const parts = t.types.filter((x) => x.type !== "TSNullKeyword" && x.type !== "TSUndefinedKeyword");
    return parts.length === 1 ? tsType(parts[0]) : null;
  }
  if (t.type === "TSStringKeyword") return "string";
  if (t.type === "TSNumberKeyword") return "number";
  if (t.type === "TSBooleanKeyword") return "boolean";
  if (t.type === "TSArrayType") return `${tsType(t.elementType) ?? "unknown"}[]`;
  if (t.type === "TSTypeReference" && t.typeName?.type === "Identifier") return t.typeName.name === "Json" ? "json" : null;
  return null;
}
var MAX_NODES, propName, FIRESTORE_WRITES, FILTERS;
var init_appcode = __esm({
  "src/appcode.mjs"() {
    init_rolelock();
    init_orm();
    MAX_NODES = 4e5;
    propName = (m) => (m?.type === "MemberExpression" || m?.type === "OptionalMemberExpression") && !m.computed && m.property?.type === "Identifier" ? m.property.name : m?.computed ? strVal(m.property) : null;
    FIRESTORE_WRITES = /* @__PURE__ */ new Set(["setDoc", "addDoc", "updateDoc"]);
    FILTERS = /* @__PURE__ */ new Set(["eq", "neq", "gt", "gte", "lt", "lte", "like", "ilike", "is", "in", "contains", "match", "order"]);
  }
});

// src/prompts.mjs
function personalColumns(e, max = 6) {
  return e.columns.filter((c) => c.categories.some((x) => PERSONAL.has(x.confidence)));
}
function what(e) {
  const cols = personalColumns(e).map((c) => safeName(c.name));
  const cats = CATEGORY_ORDER.filter((c) => e.categories.some((x) => x.category === c && PERSONAL.has(x.confidence))).map((c) => CATEGORIES[c]);
  if (cols.length) return `columns that look like personal data (${[...new Set(cols)].slice(0, 8).join(", ")}${cols.length > 8 ? " and more" : ""})`;
  return `data that looks personal by its name (${cats.join(", ")})`;
}
function relName(e) {
  const parts = [e.schema ?? "public", e.name].map((p) => safeName(p));
  return parts.includes("an unusual name") ? "a table with an unusual name" : parts.join(".");
}
function fixPromptFor(e) {
  const at = e.at?.file ? ` (Data Map found it in ${safePathName(e.at.file)})` : "";
  let text2 = null;
  if (e.platform === "supabase" && (e.kind === "table" || e.kind === "view")) {
    const t = relName(e);
    const kindWord = e.kind === "view" ? "view" : "table";
    const head = `In my Supabase project, the ${kindWord} ${t}${at} has ${what(e)}.`;
    const ownerPolicy = `add a SELECT policy so each signed-in user reads only their own rows, for example using ((select auth.uid()) = user_id) with the column that holds the owner's id`;
    const pub = "If some columns really must be public, move only those into a separate table with Row Level Security on and one read-only policy, copy the rows you already have, leave the personal ones out, and grant select on it only to the roles that read it.";
    const end = "Write the change as a new migration, show it to me before applying it, and then list who can read this " + kindWord + " afterwards.";
    const policies = policyNames(e);
    const oldRules = "First list the policies the table already has. They do nothing now but start working once Row Level Security is on, so drop each one that lets in more people than it should. Keep any marked restrictive: they only tighten access.";
    const writes = "If the browser adds, changes or deletes rows in it, add policies for those too, limited to the user's own rows, or they stop working. If a form adds rows without signing in, let one policy allow only adding them. If admins need to see every row, give them their own policy, based on a role users can't change.";
    const orm = ["Prisma", "Drizzle"].find((x) => e.sources.includes(`${x} schema`));
    if (e.kind === "view" && e.why.some((w) => /owner's rights/.test(w))) {
      text2 = `${head} The view runs with its owner's rights, so Row Level Security on its tables doesn't apply, and ${e.reach === "anyone" ? "anyone with the public anon key" : "any signed-in user"} can read every row through it. First find who reads this view. If no browser code does, revoke select on it from anon and authenticated. If other people are meant to see its rows, keep it and take the personal columns out. If each user should see only their own rows, recreate it with (security_invoker = true) so the tables' own policies apply. Don't do that for a view that reads auth.users: it would stop working, so revoke select or take the personal columns out instead. ${end}`;
    } else if (e.reach === "anyone" && e.why.includes("Row Level Security is off") && orm && !e.sources.includes("app code")) {
      text2 = `${head} Row Level Security is off on it, so anyone with the public anon key can read every row. My app reads this table through ${orm} on the server, so the browser needs no way in. First check two things and tell me: that no browser code reads ${t} with the Supabase client, and that the database user in my server's connection string owns the table or can bypass Row Level Security (Supabase's own postgres user does). If both hold, drop any policy the table already has (it would start working), turn Row Level Security on for ${t} and add no policy: my server keeps working and the public key gets nothing. If either doesn't, stop and tell me. ${end}`;
    } else if (e.reach === "anyone" && e.why.includes("Row Level Security is off")) {
      text2 = `${head} Row Level Security is off on it, so anyone with the public anon key can read every row. ${oldRules} Then turn Row Level Security on for ${t} and ${ownerPolicy}. ${writes} Don't add a policy that lets anon read. ${pub} ${end}`;
    } else if (e.reach === "anyone") {
      text2 = `${head} A SELECT policy${policies.length ? ` (${policies.join(", ")})` : ""} lets anyone with the public anon key read every row. First list every policy on ${t}: one that lets everyone in keeps it open whatever you add. In one migration, drop each policy that lets in more people than it should and ${ownerPolicy}. Give anon no SELECT policy. If a policy you drop is written for all commands, it also let the app save. ${writes} ${pub} ${end}`;
    } else if (e.reach === "signed-in") {
      text2 = `${head} ${e.why.includes("Row Level Security is off") ? "Row Level Security is off and anon has no select grant, so any signed-in user can read every row. " + oldRules + " Then turn Row Level Security on. " + writes : `A SELECT policy${policies.length ? ` (${policies.join(", ")})` : ""} lets any signed-in user read every row, not only their own. First list every policy on ${t}, and in the same migration as the new one drop each that lets in more people than it should: while an old one is there, a new one closes nothing. If a policy you drop is written for all commands, it also let the app save. ` + writes} Anyone can sign up, so this is close to public. Change it: ${ownerPolicy}. If users must see each other's rows (a team or a shared list), limit it to members of the same team, and move personal columns they don't need out of reach. ${end}`;
    } else {
      text2 = `${head} Data Map couldn't work out from the migrations who can read it. Look at its grants, whether Row Level Security is on, and every SELECT policy on it (also any made in the Supabase dashboard). Tell me in plain words who can read which rows today: anyone with the anon key, any signed-in user, only the row's owner, or only the service role. If it is more than the row's owner, the fix is to drop every policy that lets in more people and ${ownerPolicy}. Don't change anything until you've shown me what you found.`;
    }
  } else if (e.platform === "supabase" && e.kind === "bucket") {
    const b = safePathName(e.name);
    if (e.reach === "anyone") text2 = `In my Supabase project, the storage bucket ${b}${at} has ${what(e)}, and anyone can download its files. If other people are meant to see these files (profile pictures, for example), leave the bucket public, tell me so, and stop there. Otherwise make the bucket private (public = false) in a new migration, drop each storage.objects policy that lets everyone, or every signed-in user, reach its files (while one is there, a new one closes nothing; if it also serves other buckets, narrow it to those instead, or their files disappear too), add policies so each signed-in user reads, and where the app needs it uploads, replaces and deletes, only files in their own folder (for example (storage.foldername(name))[1] = (select auth.uid())::text), and change the app to show files with signed URLs that expire. If the app saved public links in the database, save the file's path instead and make the link when it is shown. First look at the paths my app uploads to: a rule for each user's own folder hides every file stored under any other path, old ones included. If the paths are different, write the rule to fit them, or plan how to move the files. Show me the migration and the code changes before applying them.`;
    else if (e.reach === "signed-in") text2 = `In my Supabase project, any signed-in user can read every file in the storage bucket ${b}${at}, which has ${what(e)}. List every policy on storage.objects that reaches this bucket, because one open policy is enough. Drop each one that lets every signed-in user in (if it also serves other buckets, narrow it to those instead, or their files disappear too), and add one so each user reads only files in their own folder (for example (storage.foldername(name))[1] = (select auth.uid())::text). First look at the paths my app uploads to: a rule for each user's own folder hides every file stored under any other path, old ones included. If the paths are different, write the rule to fit them, or plan how to move the files. Show me the migration before applying it.`;
    else text2 = `In my Supabase project, Data Map couldn't tell who can read the storage bucket ${b}${at}, which has ${what(e)}. Check whether the bucket is public and list every policy on storage.objects that applies to it, then tell me in plain words who can download its files. Don't change anything until you've shown me what you found.`;
  } else if (e.platform === "database") {
    const t = e.schema ? relName(e) : safeName(e.name) === "an unusual name" ? "a table with an unusual name" : safeName(e.name);
    text2 = `In my app's database, the ${e.kind === "view" ? "view" : "table"} ${t}${at} has ${what(e)}. My own server's code decides who can read it, and Data Map doesn't work that out. Find every route, server action and API handler that reads this ${e.kind === "view" ? "view" : "table"}. For each one tell me in plain words who can call it (anyone, any signed-in user, or only the owner of the row), whether it checks that the row belongs to the caller, and which of these columns it sends back. Point out any that sends back a password, a token or another person's details. Don't change anything until you've shown me what you found.`;
  } else if (e.platform === "firebase") {
    const p = safePathName(e.name);
    const file = e.at?.file && /rules/.test(e.at.file) ? safePathName(e.at.file) : e.kind === "rtdb-path" ? "database.rules.json" : e.kind === "storage-path" ? "storage.rules" : "firestore.rules";
    const at2 = e.at?.file && !/rules/.test(e.at.file) ? ` (Data Map found it in ${safePathName(e.at.file)})` : "";
    const owner = e.kind === "rtdb-path" ? `".read": "auth != null && auth.uid === $uid" under a $uid key` : e.kind === "storage-path" ? "allow read: if request.auth != null && request.auth.uid == userId, with the user's id as a folder in the path" : "allow read: if request.auth != null && request.auth.uid == userId (or == resource.data.ownerId, with the field that holds the owner's id)";
    const cover = e.kind === "rtdb-path" ? "First find every .read rule on this path and on each path above it. A rule lower down can't take back what a higher one allows, so move the open one down to only the paths that must stay public." : `First find every rule that covers this path, wider ones such as {document=**} or {allPaths=**} included. Any one that allows the read is enough, so narrow or remove each open one: a stricter rule beside it changes nothing. If a wide rule also serves other paths, give those their own rules first, or they stop working. "allow read, write" also lets the app save, so keep a write rule for the owner.`;
    const lists = e.kind === "collection" ? " Every query that lists these documents must then filter on the owner's id, or it fails." : "";
    if (e.reach === "anyone") text2 = `In my Firebase project, ${file}${at2} lets anyone read ${p}, which has ${what(e)}. ${cover} Then let only the owner read their own data: ${owner}.${lists} Keep anything that must be public in a separate collection without personal fields. Show me the new rules and how to test them in the Firebase emulator before deploying.`;
    else if (e.reach === "signed-in") text2 = `In my Firebase project, ${file}${at2} lets any signed-in user read ${p}, which has ${what(e)}. Anyone can sign up, so this is close to public. ${cover} Then let only the owner read their own data: ${owner}.${lists} Show me the new rules and how to test them in the Firebase emulator before deploying.`;
    else text2 = `In my Firebase project, Data Map couldn't tell who can read ${p}${at2}, which has ${what(e)}. Find the rules that apply to it (${file}, or the Firebase console if the file isn't in the project) and tell me in plain words who can read it. Don't change anything until you've shown me what you found.`;
  }
  if (!text2) return null;
  const clean = stripUnsafe(text2);
  if (lintPrompt(clean).length) return null;
  return clean;
}
var PERSONAL, PATHISH, safePathName, policyNames;
var init_prompts2 = __esm({
  "src/prompts.mjs"() {
    init_rolelock();
    init_classify();
    PERSONAL = /* @__PURE__ */ new Set(["high", "medium"]);
    PATHISH = /^[A-Za-z0-9_$.{}=*/-]{1,120}$/;
    safePathName = (s2) => PATHISH.test(String(s2)) && !String(s2).includes("..") ? String(s2) : "an unusual name";
    policyNames = (e) => [...new Set(e.evidence.filter((x) => x.policy != null && (x.reads === "anyone" || x.reads === "signed-in" || x.reads === "unknown")).map((x) => safeName(x.policy)))];
  }
});

// src/map.mjs
var map_exports = {};
__export(map_exports, {
  PERSONAL: () => PERSONAL2,
  buildMap: () => buildMap,
  ensureParser: () => ensureParser,
  finalize: () => finalize
});
function mergeCats(list) {
  const m = /* @__PURE__ */ new Map();
  for (const c of list) {
    const cur = m.get(c.category);
    if (!cur || RANK2[c.confidence] > RANK2[cur.confidence]) m.set(c.category, { category: c.category, confidence: c.confidence });
  }
  return [...m.values()].sort((a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category));
}
function entry({ platform, kind, schema = null, name, columns = [], reach, why = [], at = null, evidence = [], sources = [], viaFunctions = [], tableName = null, tag = null }) {
  const cols = columns.map((c) => ({ name: c.name, type: c.type ?? null, categories: classifyColumn(c.name, c.type, tableName ?? name), from: c.from ?? sources }));
  const containerCats = ["bucket", "collection", "rtdb-path", "storage-path"].includes(kind) ? classifyContainerName(name) : [];
  const via = viaFunctions.filter((v) => reach !== "anyone" && !(reach === "signed-in" && v.by === "signed-in")).map(({ wholeRow, gives, ...v }) => ({ ...v, columns: cols.filter((c) => c.categories.some((x) => PERSONAL2.has(x.confidence)) && (wholeRow || gives.includes(c.name))).map((c) => c.name) })).filter((v) => v.columns.length);
  const categories = mergeCats([...cols.flatMap((c) => c.categories), ...containerCats]);
  return {
    id: `${platform}:${kind}:${schema ? `${schema}.` : ""}${name}${tag == null ? "" : `@${tag}`}`,
    platform,
    kind,
    schema,
    name,
    display: schema && schema !== "public" ? `${schema}.${name}` : name,
    columns: cols,
    nameHints: containerCats,
    categories,
    personal: categories.some((c) => PERSONAL2.has(c.confidence)),
    reach,
    reachText: reachText(reach, platform),
    basis: "code",
    why,
    at,
    evidence,
    viaFunctions: via,
    sources: [...new Set(sources)].sort(compareBytes),
    live: null
  };
}
async function ensureParser(wasm) {
  if (parserReady()) return;
  await initParser({ wasm: wasm ?? loadParserWasm().bytes });
}
function readPrisma(files) {
  const homes = files.filter((f) => /^\s*datasource\s/m.test(f.text)).map((f) => dirOf(f.path));
  const only = new Set(homes).size === 1 ? homes[0] : null;
  const groups = /* @__PURE__ */ new Map();
  for (const f of files) {
    const home = homes.filter((d) => f.path.startsWith(d)).sort((a, b) => b.length - a.length)[0] ?? only ?? dirOf(f.path);
    if (!groups.has(home)) groups.set(home, []);
    groups.get(home).push(f);
  }
  return [...groups.values()].flatMap((g) => {
    const read = parsePrismaFiles(g);
    const provider = read.find((p) => p.provider)?.provider ?? null;
    return read.map((p) => ({ ...p, provider: p.provider ?? provider }));
  });
}
async function buildMap({ files, unread = [], capped = null, dir = ".", root = null }, options = {}) {
  await ensureParser(options.wasm);
  const prisma = readPrisma(files.filter((f) => f.kind === "schema"));
  const other = prisma.filter((p) => p.provider && !maybePostgres(p.provider)).map((p) => dirOf(p.path));
  const otherDb = other.filter((d) => !prisma.some((p) => dirOf(p.path) === d && p.provider && maybePostgres(p.provider))).map((d) => `${d}migrations/`);
  const isOther = (p) => p.endsWith("/migration.sql") && otherDb.some((d) => p.startsWith(d));
  const sqlFiles = files.filter((f) => f.kind === "sql" && !isOther(f.path));
  const byPath = new Map(sqlFiles.map((f) => [f.path, f.text]));
  const notes = [];
  const unreadSql = unread.filter((u) => u.kind === "sql").map((u) => u.path);
  const hidden = files.filter((f) => f.kind !== "manifest").map((f) => ({ file: f.path, line: findBidi(f.text) })).filter((h) => h.line);
  if (hidden.length) notes.push({ code: "hidden-text", count: hidden.length, where: hidden.slice(0, 20) });
  const parsed = orderSqlFiles([...byPath.keys()]).map((p) => parseSqlFile(p, byPath.get(p)));
  const sb = supabaseFromCode(parsed, { unreadSql, texts: byPath });
  notes.push(...sb.notes);
  const app = readAppCode(files.filter((f) => f.kind === "code"));
  if (app.unparsed.length) notes.push({ code: "code-unparsed", count: app.unparsed.length, where: app.unparsed.slice(0, 20) });
  const entries = [];
  const seen = /* @__PURE__ */ new Map();
  for (const r of sb.relations) {
    const e = { platform: "supabase", kind: r.kind, schema: r.schema, name: r.name, columns: r.columns.map((c) => ({ ...c, from: ["migrations"] })), reach: r.reach, why: r.why, at: r.at, evidence: r.evidence, viaFunctions: r.viaFunctions, sources: ["migrations"] };
    seen.set(`${r.schema}\0${r.name}`, e);
  }
  const byName = /* @__PURE__ */ new Map();
  const columnsOf = (e) => {
    if (!byName.has(e)) byName.set(e, new Map(e.columns.map((c) => [c.name, c])));
    return byName.get(e);
  };
  const addCols = (e, cols, src) => {
    const has = columnsOf(e);
    for (const c of cols) {
      const cur = has.get(c.name);
      if (cur) {
        if (!cur.from.includes(src)) cur.from = [...cur.from, src];
        if (!cur.type && c.type) cur.type = c.type;
      } else {
        const col = { name: c.name, type: c.type ?? null, from: [src] };
        has.set(c.name, col);
        e.columns.push(col);
      }
    }
    if (!e.sources.includes(src)) e.sources.push(src);
  };
  const onlyFromCode = (kind, schema, name, at, src) => ({
    platform: "supabase",
    kind,
    schema,
    name,
    columns: [],
    reach: "unknown",
    at,
    evidence: [],
    sources: [],
    why: [sqlFiles.length ? `no SQL file creates it (it may have been made in the dashboard), so its rules aren't in the project` : "the project has no SQL files, so its rules aren't in the project"],
    viaFunctions: sb.viaFunctions.get(`${schema}\0${name}`) ?? [],
    _src: src
  });
  for (const t of app.types.values()) {
    const k = `public\0${t.name}`;
    if (!seen.has(k)) seen.set(k, onlyFromCode(t.kind, "public", t.name, t.at, "types"));
    addCols(seen.get(k), t.columns, "types");
  }
  for (const t of app.tables.values()) {
    const k = `${t.schema}\0${t.name}`;
    if (!seen.has(k)) seen.set(k, onlyFromCode("table", t.schema, t.name, t.at, "app code"));
    addCols(seen.get(k), [...t.columns].map((name) => ({ name })), "app code");
  }
  const orm = [
    ...prisma.flatMap((p) => p.tables.map((t) => ({ ...t, provider: p.provider, src: "Prisma schema" }))),
    ...app.drizzle.map((t) => ({ ...t, src: "Drizzle schema" }))
  ];
  for (const t of orm) {
    const pg2 = maybePostgres(t.provider);
    let k = !pg2 ? `\0${t.provider}\0${t.name}` : t.schema == null ? `${t.at.file}\0${t.name}` : `${t.schema}\0${t.name}`;
    let tag = !pg2 ? t.provider : t.schema == null ? t.at.file : null;
    const cur = seen.get(k);
    if (cur && cur.reach !== "unknown" && appRoot(cur.at?.file) !== appRoot(t.at.file)) {
      const has = columnsOf(cur);
      if (t.columns.some((c) => !has.has(c.name))) {
        tag = appRoot(t.at.file) || ".";
        k = `${tag}\0${k}`;
      }
    }
    if (!seen.has(k)) {
      const e = { ...onlyFromCode(t.kind, t.schema, t.name, t.at, t.src), tag, why: [`only the ${t.src} names it, and that doesn't say who can read it. On Supabase, a table made this way has Row Level Security off until someone turns it on`] };
      if (tag != null) e.viaFunctions = [];
      if (!pg2) Object.assign(e, { platform: "database", schema: null, why: [`it is in a ${t.provider} database, so your own server's code decides who can read it, and Data Map doesn't work that out`] });
      seen.set(k, e);
    }
    addCols(seen.get(k), t.columns, t.src);
  }
  const partial = app.drizzle.filter((t) => t.spread);
  if (partial.length) notes.push({ code: "schema-partial", count: partial.length, where: partial.slice(0, 20).map((t) => t.at) });
  const cut = capped || unread.some((u) => ["too-large", "total-size-cap", "too-many-files"].includes(u.reason));
  const named = String(root ?? "").split(/[\\/]/).slice(-2).some((x, i, a) => (i === a.length - 1 ? /supabase/i : /^supabase$/i).test(x));
  const supabase = options.supabase || cut || named || app.types.size || signOfSupabase(files);
  if (!supabase) {
    for (const e of seen.values()) if (e.platform === "supabase") Object.assign(e, { platform: "database", reach: "unknown", why: [NO_SUPABASE], evidence: [], viaFunctions: [] });
  }
  if ([...seen.values()].some((e) => e.platform === "database")) notes.push({ code: supabase ? "other-database" : "no-supabase", count: 1, where: [] });
  for (const e of seen.values()) {
    delete e._src;
    entries.push(entry({ ...e, tableName: e.name }));
  }
  const buckets = /* @__PURE__ */ new Map();
  for (const b of sb.buckets) if (b.name != null) buckets.set(b.name, entry({ platform: "supabase", kind: "bucket", name: b.name, reach: b.reach, why: b.why, at: b.at, evidence: b.evidence, sources: ["migrations"] }));
  for (const b of sb.buckets) if (b.name == null) notes.push({ code: "bucket-unreadable", count: 1, where: [b.at] });
  for (const b of app.buckets.values()) {
    if (buckets.has(b.name)) {
      const e = buckets.get(b.name);
      if (!e.sources.includes("app code")) e.sources = [...e.sources, "app code"].sort(compareBytes);
    } else buckets.set(b.name, entry({ platform: "supabase", kind: "bucket", name: b.name, reach: "unknown", why: ["no SQL file creates this bucket (it may have been made in the dashboard), so whether it is public isn't in the project"], at: b.at, sources: ["app code"] }));
  }
  entries.push(...buckets.values());
  const rulesFiles = files.filter((f) => f.kind === "rules");
  const firestoreRules = rulesFiles.filter((f) => /(^|\/)firestore\.rules$/.test(f.path) || /(^|\/)[^/]*firestore[^/]*\.rules$/i.test(f.path));
  const storageRules = rulesFiles.filter((f) => /(^|\/)storage\.rules$/.test(f.path));
  const rtdbRules = rulesFiles.filter((f) => /(^|\/)database\.rules\.json$/.test(f.path));
  const unreadRules = unread.filter((u) => u.kind === "rules").map((u) => u.path);
  const fsParsed = firestoreRules.map((f) => parseRulesFile(f.path, f.text, "firestore"));
  const fsEntries = fsParsed.flatMap((p) => p.entries);
  const fsErrors = fsParsed.some((p) => p.errors) || unreadRules.some((p) => /firestore/i.test(p));
  const fsLevelFor = (name) => fsParsed.length ? anyOf(fsParsed.map((p) => p.levelFor([name, "\0doc"]))) : null;
  for (const e of fsEntries) {
    const cols = [];
    const appColl = e.firstSegment ? app.firestore.get(e.firstSegment) : null;
    if (appColl && e.name.split("/").length <= 2) for (const c of appColl.columns) cols.push({ name: c });
    entries.push(entry({ platform: "firebase", kind: "collection", name: e.name, columns: cols, reach: e.reach, why: e.why, at: e.at, sources: appColl && cols.length ? ["firestore.rules", "app code"] : ["firestore.rules"], tableName: e.firstSegment }));
  }
  for (const c of app.firestore.values()) {
    if (fsEntries.some((e) => e.firstSegment === c.name)) continue;
    let reach = "unknown";
    const why = [];
    if (!firestoreRules.length) why.push("the project has no firestore.rules file; the rules may be set in the Firebase console");
    else {
      reach = fsErrors ? fsLevelFor(c.name) === "anyone" ? "anyone" : "unknown" : fsLevelFor(c.name);
      why.push(reach === "service-role" ? "no rule in firestore.rules covers it, and Firestore denies what no rule allows" : fsErrors && reach === "unknown" ? "part of firestore.rules couldn't be read" : "no rule names it; wildcard matches in firestore.rules cover it");
    }
    entries.push(entry({ platform: "firebase", kind: "collection", name: c.name, columns: [...c.columns].map((name) => ({ name })), reach, why, at: c.at, sources: ["app code"] }));
  }
  const rtParsed = rtdbRules.map((f) => parseRtdbRules(f.path, f.text));
  for (const [i, p] of rtParsed.entries()) if (p.unread) notes.push({ code: "rules-unparsed", count: 1, where: [{ file: rtdbRules[i].path, line: null }] });
  const rtEntries = rtParsed.flatMap((p) => p.entries);
  for (const e of rtEntries) entries.push(entry({ platform: "firebase", kind: "rtdb-path", name: e.name, reach: e.reach, why: e.why, at: e.at, sources: ["database.rules.json"] }));
  for (const c of app.rtdb.values()) {
    if (rtEntries.some((e) => e.firstSegment === c.name)) continue;
    const root2 = rtEntries.find((e) => e.name.startsWith("/ "));
    const reach = root2 && root2.reach !== "service-role" ? root2.reach : rtdbRules.length && !rtParsed.some((p) => p.unread) ? "service-role" : "unknown";
    const why = [rtdbRules.length ? reach === "service-role" ? "no .read rule in database.rules.json allows it" : "read through the root .read rule" : "the project has no database.rules.json; the rules may be set in the Firebase console"];
    entries.push(entry({ platform: "firebase", kind: "rtdb-path", name: c.name, reach, why, at: c.at, sources: ["app code"] }));
  }
  for (const f of storageRules) {
    const p = parseRulesFile(f.path, f.text, "storage");
    for (const e of p.entries) entries.push(entry({ platform: "firebase", kind: "storage-path", name: e.name, reach: e.reach, why: e.why, at: e.at, sources: ["storage.rules"] }));
  }
  for (const f of [...firestoreRules, ...storageRules]) {
    const p = parseRulesFile(f.path, f.text, "x");
    if (p.errors) notes.push({ code: "rules-unparsed", count: p.errors, where: [{ file: f.path, line: null }] });
  }
  entries.sort((a, b) => compareBytes(a.platform, b.platform) || KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || compareBytes(a.display, b.display));
  const result = {
    tool: "datamap",
    version: VERSION,
    mode: "code",
    dir,
    read: {
      files: files.filter((f) => f.kind !== "manifest").length,
      sql: files.filter((f) => f.kind === "sql").length,
      rules: rulesFiles.length,
      schema: prisma.length,
      code: files.filter((f) => f.kind === "code").length,
      unread: unread.filter((u) => u.kind !== "manifest").map((u) => ({ path: u.path, kind: u.kind, reason: u.reason })),
      capped
    },
    entries,
    notes,
    fixes: []
  };
  finalize(result);
  return result;
}
function finalize(result) {
  for (const e of result.entries) e.reachText = reachText(e.reach, e.platform);
  result.fixes = [];
  const worst = [...result.entries].filter((e) => e.personal && ["anyone", "signed-in", "unknown"].includes(e.reach)).sort((a, b) => REACH_ORDER.indexOf(a.reach) - REACH_ORDER.indexOf(b.reach) || compareBytes(a.id, b.id));
  let n = 0;
  for (const e of worst) {
    const prompt = fixPromptFor(e);
    if (!prompt) continue;
    e.fix = ++n;
    result.fixes.push({ n, id: e.id, prompt });
  }
  const personal = result.entries.filter((e) => e.personal);
  result.summary = {
    places: result.entries.length,
    personal: personal.length,
    byReach: Object.fromEntries(REACH_ORDER.map((r) => [r, personal.filter((e) => e.reach === r).length])),
    categories: CATEGORY_ORDER.filter((c) => personal.some((e) => e.categories.some((x) => x.category === c && PERSONAL2.has(x.confidence))))
  };
  return result;
}
var PERSONAL2, RANK2, KIND_ORDER, maybePostgres, NO_SUPABASE, DB_PARTS, appRoot, dirOf;
var init_map = __esm({
  "src/map.mjs"() {
    init_rolelock();
    init_classify();
    init_supabase();
    init_firebase();
    init_appcode();
    init_orm();
    init_reach();
    init_prompts2();
    init_version();
    PERSONAL2 = /* @__PURE__ */ new Set(["high", "medium"]);
    RANK2 = { high: 3, medium: 2, low: 1 };
    KIND_ORDER = ["table", "view", "bucket", "collection", "rtdb-path", "storage-path"];
    maybePostgres = (p) => p == null || /^(postgres(ql)?|cockroachdb)$/.test(p);
    NO_SUPABASE = "nothing in these files points to Supabase, so your own server's code decides who can read it, and Data Map doesn't work that out";
    DB_PARTS = /* @__PURE__ */ new Set(["supabase", "prisma", "drizzle", "migrations", "db", "database", "schema", "schemas", "sql", "src", "lib", "server", "app"]);
    appRoot = (p) => {
      const parts = String(p ?? "").split("/").slice(0, -1);
      const cut = parts.findIndex((x) => DB_PARTS.has(x));
      return (cut < 0 ? parts : parts.slice(0, cut)).join("/");
    };
    dirOf = (p) => p.includes("/") ? p.slice(0, p.lastIndexOf("/") + 1) : "";
  }
});

// src/law.mjs
function lawLinesFor(categories) {
  return categories.filter((c) => Object.hasOwn(LAW_LINES, c)).map((c) => ({ category: c, text: LAW_LINES[c] }));
}
var LAW_SOURCES, NOT_LEGAL_ADVICE, LAW_LINES;
var init_law = __esm({
  "src/law.mjs"() {
    LAW_SOURCES = Object.freeze({
      dpdp: "https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf",
      gdpr: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    });
    NOT_LEGAL_ADVICE = "Not legal advice. A general note on what each kind of data means under India's DPDP Act 2023 and the EU GDPR; the DPDP Act's duties start in phases under the DPDP Rules 2025, so check which apply to you today, and ask a lawyer about your own app.";
    LAW_LINES = Object.freeze({
      email: "Personal data under both laws. You need a lawful reason to keep it, must protect it with reasonable security safeguards (DPDP s.8(5); GDPR Art. 32) and must report a leak (DPDP s.8(6): the Data Protection Board and each person; GDPR Art. 33: the authority within 72 hours).",
      phone: "Personal data under both laws, with the same duties as email: a lawful reason, reasonable safeguards (DPDP s.8(5); GDPR Art. 32) and breach notice (DPDP s.8(6); GDPR Art. 33-34).",
      name: "Personal data under both laws once it identifies someone. On its own it is lower risk; next to an email, phone or address it is the core of a profile.",
      address: "Personal data under both laws. A leaked home address puts people at physical risk, which weighs in how a regulator sees the breach.",
      dob: "Personal data under both laws. It also tells you who is a child: DPDP s.9 needs verifiable parental consent for anyone under 18, and GDPR Art. 8 sets rules for children's consent online.",
      gov_id: "Personal data under both laws and among the most harmful to leak. Aadhaar numbers also fall under the Aadhaar Act's own rules on storing and showing them; GDPR Art. 87 lets EU countries set extra conditions for national ID numbers.",
      payment: "Personal data under both laws, and card numbers also fall under the card networks' PCI DSS rules. Keep only what a payment provider gives back (such as the last 4 digits), never full card numbers.",
      health: "Personal data under DPDP, which has no separate class for it. Under GDPR it is special category data (Art. 9): processing it is forbidden unless one of the listed conditions, such as explicit consent, applies.",
      location: "Personal data under both laws when it is tied to a person; precise location shows where someone lives, works and goes.",
      credential: "Passwords and tokens let someone take over accounts, so a leak of them is a personal data breach under both laws (DPDP s.8(6); GDPR Art. 33). Store passwords only as strong hashes, and never let the browser read tokens of other users.",
      api_key: "API keys are not personal data, but a leaked key can open everything else, including personal data, and leaves you with the bill. Treat it like a password: rotate it if anyone could read it.",
      message: "Chat messages are personal data under both laws and often hold more (health, money, other people). Under GDPR their content may include special category data (Art. 9).",
      photo: "Photos of people are personal data under both laws. Under GDPR, photos processed to identify someone by their face are biometric data, a special category (Art. 9).",
      ip: "Personal data under GDPR (an online identifier, Recital 30 and Art. 4(1)) and under DPDP when it can identify someone. Keep it only as long as you need it."
    });
  }
});

// src/report.mjs
var report_exports = {};
__export(report_exports, {
  CATEGORY_ORDER: () => CATEGORY_ORDER,
  cantSee: () => cantSee,
  functionLine: () => functionLine,
  headline: () => headline,
  md: () => md,
  personalColumnNames: () => personalColumnNames,
  render: () => render,
  toJson: () => toJson,
  toMarkdown: () => toMarkdown,
  toSarif: () => toSarif
});
function listKinds(entries) {
  const counts = /* @__PURE__ */ new Map();
  for (const e of entries) counts.set(e.kind, (counts.get(e.kind) ?? 0) + 1);
  const parts = Object.keys(KIND_WORD).filter((k) => counts.has(k)).map((k) => plural(counts.get(k), k));
  return parts.length <= 1 ? parts.join("") : `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
}
function personalColumnNames(e) {
  const cols = e.columns.filter((c) => c.categories.some((x) => PERSONAL3.has(x.confidence))).map((c) => c.name);
  if (cols.length) return cols;
  return e.nameHints.filter((h) => PERSONAL3.has(h.confidence)).map((h) => CATEGORIES[h.category]);
}
function functionLine(e) {
  const v = e.viaFunctions ?? [];
  if (!v.length || e.reach === "anyone") return null;
  const by = v.some((x) => x.by === "anyone") ? "anyone" : "any signed-in user";
  const hit = v.filter((x) => by === "anyone" === (x.by === "anyone"));
  const names = [...new Set(hit.map((x) => `${s(x.function)}()`))];
  const cols = [...new Set(hit.flatMap((x) => x.columns))];
  return `${by} can call ${names.slice(0, 3).join(", ")}${names.length > 3 ? ` and ${names.length - 3} more` : ""}, which can hand back ${cols.slice(0, 4).map(s).join(", ")}${cols.length > 4 ? ", ..." : ""} past these rules and never ${names.length > 1 ? "look" : "looks"} at who is calling. Check that this is meant.`;
}
function headline(result) {
  const personal = result.entries.filter((e) => e.personal);
  const lines = [];
  if (!result.entries.length) {
    lines.push("Data Map found no tables, buckets or Firebase paths in this folder.");
    return lines;
  }
  if (!personal.length) {
    lines.push(`Nothing here looks like personal data by its name (${listKinds(result.entries)} read). Names can mislead: this is a guess.`);
    return lines;
  }
  const verb = personal.length === 1 ? "holds" : "hold";
  lines.push(`${listKinds(personal)} ${verb} what looks like personal data.`);
  const groups = [
    ["anyone", (n, hit) => `${n} can be read by anyone${hit.every((e) => e.platform === "supabase") ? " with the public key" : ""}`],
    ["signed-in", (n) => `${n} can be read by any signed-in user`],
    ["unknown", (n) => `For ${n}, who can read ${n === 1 ? "it" : "them"} is unknown`]
  ];
  for (const [level, words2] of groups) {
    const hit = personal.filter((e) => e.reach === level);
    if (!hit.length) continue;
    const sentence = `${words2(hit.length, hit)}: ${hit.slice(0, 6).map(short).join(", ")}${hit.length > 6 ? `, and ${hit.length - 6} more` : ""}.`;
    lines.push(sentence);
  }
  const narrow = personal.filter((e) => e.reach === "owner" || e.reach === "service-role").length;
  const checked = personal.filter((e) => e.reach === "members").length;
  if (checked) lines.push(`${checked} can be read only by signed-in users who pass a check in the files, such as a role or a team.`);
  const via = personal.filter(functionLine).length;
  if (narrow) lines.push(`${narrow} ${narrow === 1 ? "is" : "are"} limited to the owner or the service role in the files.`);
  if (via) lines.push(`${via} of these ${via === 1 ? "has" : "have"} a side door: a database function outsiders can call that can hand back personal data past the rules. See "also" in the map.`);
  return lines;
}
function render(result, { color = false } = {}) {
  const b = (t) => color ? `\x1B[1m${t}\x1B[22m` : t;
  const d = (t) => color ? `\x1B[2m${t}\x1B[22m` : t;
  const L2 = [];
  const r = result.read;
  L2.push(b(`Data Map ${VERSION}`) + d(` \xB7 ${s(result.dir)} \xB7 read ${r.files} file${r.files === 1 ? "" : "s"} (${r.sql} SQL, ${r.rules} rules, ${r.schema ? `${r.schema} Prisma, ` : ""}${r.code} code); ran none of it`));
  if (result.live) L2.push(d(`Live: asked ${result.live.asked} table${result.live.asked === 1 ? "" : "s"} for a row count with the public key; no rows were requested.`));
  L2.push("");
  for (const line of headline(result)) L2.push(line);
  if (result.fixes.length) L2.push(`Fix prompt${result.fixes.length > 1 ? "s" : ""}: ${result.fixes.length} below, one per place, worst first.`);
  L2.push("");
  L2.push(b("The map"));
  if (!result.entries.length) L2.push("  (empty)");
  for (const e of result.entries) {
    const kind = KIND_WORD[e.kind][0];
    const at = e.at?.file ? ` \xB7 ${s(e.at.file)}${e.at.line ? `:${e.at.line}` : ""}` : "";
    L2.push(`  ${b(s(e.display))}  ${kind} \xB7 read by: ${e.reachText} \xB7 from ${e.basis === "code" ? "code" : "code and the live project"}${at}${e.fix ? ` \xB7 fix ${e.fix}` : ""}`);
    const cols = e.columns.filter((c) => c.categories.length);
    for (const c of cols) L2.push(`      ${s(c.name)}: ${c.categories.map((x) => `${CATEGORIES[x.category]} (${confWord(x)})`).join(", ")}`);
    for (const h of e.nameHints) L2.push(`      name suggests ${CATEGORIES[h.category]} (${confWord(h)})`);
    if (e.live) L2.push(d(`      live: ${s(e.live.text)}`));
    for (const w of e.why.slice(0, 4)) L2.push(d(`      why: ${s(w)}`));
    const also = functionLine(e);
    if (also) L2.push(`      also: ${also}`);
  }
  if (result.fixes.length) {
    L2.push("");
    L2.push(b("Fix prompts") + d(" (paste one into your coding agent)"));
    for (const f of result.fixes) L2.push(`  ${f.n}. ${s(f.prompt)}`);
  }
  const cats = result.summary.categories;
  if (cats.length) {
    L2.push("");
    L2.push(b("What this means") + d(` (${NOT_LEGAL_ADVICE})`));
    for (const l of lawLinesFor(cats)) L2.push(`  ${CATEGORIES[l.category]}: ${l.text}`);
    L2.push(d(`  DPDP Act 2023 (official text): ${LAW_SOURCES.dpdp}`));
    L2.push(d(`  GDPR (official text): ${LAW_SOURCES.gdpr}`));
  }
  L2.push("");
  L2.push(b("What Data Map can't see"));
  for (const line of cantSee(result)) L2.push(`  ${line}`);
  return L2.join("\n") + "\n";
}
function cantSee(result) {
  const out = [];
  out.push("Every data label is a guess from a column or folder name. Data Map never reads a value.");
  const hosted = result.entries.some((e) => e.platform !== "database") || !result.entries.length;
  if (hosted) out.push(result.live ? "Rules changed in the dashboard show up only for the tables live mode asked about." : "Rules changed in the Supabase or Firebase dashboard aren't in your files: run live mode on your own project (--live --mine) for Supabase tables.");
  if (result.entries.some((e) => e.reach === "members")) out.push("Who passes a check: Data Map sees that the rule looks the caller up, not who is on the list or whether someone can add themselves to it.");
  const unread = result.read.unread.filter((u) => !["code", "manifest"].includes(u.kind));
  if (unread.length) out.push(`${unread.length} SQL or rules file${unread.length > 1 ? "s" : ""} couldn't be read (${unread.slice(0, 4).map((u) => `${s(u.path)}: ${u.reason}`).join("; ")}${unread.length > 4 ? "; ..." : ""}). Anything they could change is shown as unknown.`);
  const codeUnread = result.read.unread.filter((u) => u.kind === "code").length;
  if (codeUnread) out.push(`${codeUnread} code file${codeUnread > 1 ? "s were" : " was"} not read (too large, not text, or past the caps).`);
  if (result.read.capped) out.push(`Stopped at a limit (${s(result.read.capped)}): not every file was read.`);
  for (const n of result.notes) {
    const where2 = (n.where ?? []).slice(0, 3).map((w) => `${s(w.file)}${w.line ? `:${w.line}` : ""}`).join(", ");
    const text2 = {
      "sql-unparsed": `${n.count} SQL statement${n.count > 1 ? "s" : ""} couldn't be parsed (${where2}). Tables they name are shown as unknown.`,
      "sql-unmodelled": `${n.count} SQL statement${n.count > 1 ? "s" : ""} could change access in ways Data Map doesn't model (${where2}). Tables they could touch are shown as unknown.`,
      "code-unparsed": `${n.count} code file${n.count > 1 ? "s" : ""} couldn't be parsed (${where2}); table names in them weren't collected.`,
      "rules-unparsed": `Part of a rules file couldn't be read (${where2}). Paths it could change are shown as unknown.`,
      "hidden-text": `Hidden characters (bidi controls or invisible text) are in ${n.count} file${n.count > 1 ? "s" : ""} (${where2}). They can make code read differently from how it runs.`,
      "no-supabase": "Nothing in this folder points to Supabase, so Data Map gives no answer about who can read its tables. If the database is on Supabase, run it again with --supabase.",
      "schema-partial": `${n.count === 1 ? "A Drizzle table takes" : `${n.count} Drizzle tables take`} some columns from another object, which Data Map doesn't follow, so those columns are missing here (${where2}).`,
      "other-database": "Tables in a database that isn't Postgres are listed with their columns only: who can read them is up to your server's code.",
      "bucket-unreadable": `A storage bucket is created from a query Data Map couldn't read (${where2}).`,
      "left-out": [n.temp ? `${n.temp} TEMP table${n.temp > 1 ? "s" : ""} (from one-off scripts; they last one session and the API never serves them)` : "", n.test ? `${n.test} table${n.test > 1 ? "s" : ""} first created in a test folder` : ""].filter(Boolean).join(" and ") + " left out of the map."
    }[n.code];
    if (text2) out.push(text2);
  }
  out.push("Tables, buckets and paths named only in code built at run time aren't found.");
  return out;
}
function toJson(result) {
  return JSON.stringify(deepClean(result), null, 2) + "\n";
}
function deepClean(v) {
  if (typeof v === "string") return stripUnsafe(v);
  if (Array.isArray(v)) return v.map(deepClean);
  if (v && typeof v === "object") {
    const o = {};
    for (const k of Object.keys(v)) o[stripUnsafe(k)] = deepClean(v[k]);
    return o;
  }
  return v;
}
function md(text2) {
  return s(text2).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/([\\`*_{}[\]()#+!|~-])/g, "\\$1");
}
function toMarkdown(result) {
  const L2 = [];
  L2.push(`# Data Map report`);
  L2.push("");
  L2.push(`Data Map ${VERSION}. Folder: ${md(result.dir)}. Read ${result.read.files} file${result.read.files === 1 ? "" : "s"} (${result.read.sql} SQL, ${result.read.rules} rules, ${result.read.schema ? `${result.read.schema} Prisma, ` : ""}${result.read.code} code). No code was run.${result.live ? ` Live: ${result.live.asked} tables asked for a row count with the public key; no rows were requested.` : ""}`);
  L2.push("");
  for (const line of headline(result)) L2.push(md(line));
  L2.push("");
  L2.push("## The map");
  L2.push("");
  L2.push("| Place | Kind | Who can read it | Personal data (guesses) | Learned from | Where |");
  L2.push("|---|---|---|---|---|---|");
  for (const e of result.entries) {
    const cats = e.columns.filter((c) => c.categories.length).map((c) => `${md(c.name)}: ${c.categories.map((x) => `${CATEGORIES[x.category]} (${x.confidence})`).join(", ")}`);
    for (const h of e.nameHints) cats.push(`name suggests ${CATEGORIES[h.category]} (${h.confidence})`);
    const where2 = e.at?.file ? `${md(e.at.file)}${e.at.line ? `:${e.at.line}` : ""}` : "";
    L2.push(`| ${md(e.display)} | ${KIND_WORD[e.kind][0]} | ${e.reachText}${e.live ? `; live: ${md(e.live.text)}` : ""}${functionLine(e) ? `<br>also: ${md(functionLine(e))}` : ""} | ${cats.join("<br>") || "none found"} | ${e.basis === "code" ? "code" : "code and live project"} | ${where2} |`);
  }
  if (result.fixes.length) {
    L2.push("");
    L2.push("## Fix prompts");
    L2.push("");
    L2.push("Paste one into your coding agent.");
    for (const f of result.fixes) {
      L2.push("");
      L2.push(`### ${f.n}`);
      L2.push("");
      L2.push("```text");
      L2.push(s(f.prompt).replace(/`{3,}/g, "'''"));
      L2.push("```");
    }
  }
  if (result.summary.categories.length) {
    L2.push("");
    L2.push("## What this means");
    L2.push("");
    L2.push(`_${NOT_LEGAL_ADVICE}_`);
    L2.push("");
    for (const l of lawLinesFor(result.summary.categories)) L2.push(`- **${CATEGORIES[l.category]}**: ${l.text}`);
    L2.push("");
    L2.push(`Official texts: [DPDP Act 2023](${LAW_SOURCES.dpdp}), [GDPR](${LAW_SOURCES.gdpr}).`);
  }
  L2.push("");
  L2.push("## What Data Map can't see");
  L2.push("");
  for (const line of cantSee(result)) L2.push(`- ${md(line)}`);
  return L2.join("\n") + "\n";
}
function toSarif(result) {
  const results = [];
  for (const e of result.entries) {
    if (!e.personal || !Object.hasOwn(RULE_FOR, e.reach)) continue;
    const rule = SARIF_RULES[RULE_FOR[e.reach]];
    const cols = personalColumnNames(e).map(s).join(", ");
    const r = {
      ruleId: rule.id,
      ruleIndex: RULE_FOR[e.reach],
      level: rule.level,
      message: { text: `${s(e.display)} (${KIND_WORD[e.kind][0]}) holds what looks like personal data (${cols}); read by: ${e.reachText}.${e.fix ? ` Fix prompt ${e.fix} in the report.` : ""}` },
      partialFingerprints: { datamapId: s(e.id) },
      properties: { reach: e.reach, categories: e.categories.map((c) => c.category), basis: e.basis }
    };
    if (e.at?.file) r.locations = [{ physicalLocation: { artifactLocation: { uri: uriOf(e.at.file), uriBaseId: "%SRCROOT%" }, ...e.at.line ? { region: { startLine: e.at.line } } : {} } }];
    results.push(r);
  }
  const sarif = {
    $schema: "https://json.schemastore.org/sarif-2.1.0.json",
    version: "2.1.0",
    runs: [
      {
        tool: { driver: { name: "Data Map", version: VERSION, informationUri: "https://priberry.com", rules: SARIF_RULES.map((x) => ({ id: x.id, name: x.name, shortDescription: { text: x.text }, defaultConfiguration: { level: x.level } })) } },
        results
      }
    ]
  };
  return JSON.stringify(sarif, null, 2) + "\n";
}
var PERSONAL3, s, KIND_WORD, plural, short, confWord, SARIF_RULES, RULE_FOR, uriOf;
var init_report = __esm({
  "src/report.mjs"() {
    init_rolelock();
    init_classify();
    init_law();
    init_version();
    PERSONAL3 = /* @__PURE__ */ new Set(["high", "medium"]);
    s = (x) => stripUnsafe(x).replace(/[\r\n\t]+/g, " ");
    KIND_WORD = { table: ["table", "tables"], view: ["view", "views"], bucket: ["storage bucket", "storage buckets"], collection: ["Firestore collection", "Firestore collections"], "rtdb-path": ["Realtime Database path", "Realtime Database paths"], "storage-path": ["Firebase Storage path", "Firebase Storage paths"] };
    plural = (n, kind) => `${n} ${KIND_WORD[kind][n === 1 ? 0 : 1]}`;
    short = (e) => `${s(e.display)} (${personalColumnNames(e).slice(0, 5).map(s).join(", ")}${personalColumnNames(e).length > 5 ? ", ..." : ""})`;
    confWord = (c) => `${c.confidence} guess`;
    SARIF_RULES = [
      { id: "datamap/personal-data-anyone", name: "PersonalDataReadableByAnyone", text: "Personal data anyone with the public key can read", level: "error" },
      { id: "datamap/personal-data-signed-in", name: "PersonalDataReadableBySignedInUsers", text: "Personal data any signed-in user can read", level: "warning" },
      { id: "datamap/personal-data-reach-unknown", name: "PersonalDataReachUnknown", text: "Personal data whose readers Data Map couldn't work out", level: "warning" }
    ];
    RULE_FOR = { anyone: 0, "signed-in": 1, unknown: 2 };
    uriOf = (p) => String(p).split("/").map((seg) => encodeURIComponent(stripUnsafe(seg))).join("/");
  }
});

// src/live.mjs
var live_exports = {};
__export(live_exports, {
  KEY_REFUSALS: () => KEY_REFUSALS,
  LIVE_TEXT: () => LIVE_TEXT,
  MINE_REQUIRED: () => MINE_REQUIRED,
  checkKey: () => checkKey,
  checkUrl: () => checkUrl,
  liveCheck: () => liveCheck,
  mergeLive: () => mergeLive
});
function jwtRole(key) {
  const parts = key.split(".");
  if (parts.length !== 3) return { ok: false };
  try {
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    if (!payload || typeof payload !== "object") return { ok: false };
    return { ok: true, role: typeof payload.role === "string" ? payload.role : null };
  } catch {
    return { ok: false };
  }
}
function checkKey(key) {
  const k = String(key ?? "").trim();
  if (!k) return { ok: false, reason: "missing" };
  if (k.length > 4096 || /\s/.test(k)) return { ok: false, reason: "not-a-public-key" };
  if (/^sb_secret_/i.test(k)) return { ok: false, reason: "secret-key" };
  if (/^sb_publishable_[A-Za-z0-9_-]{8,}$/.test(k)) return { ok: true, kind: "publishable" };
  if (k.startsWith("eyJ")) {
    const r = jwtRole(k);
    if (!r.ok) return { ok: false, reason: "not-a-public-key" };
    if (r.role === "service_role" || r.role === "supabase_admin" || r.role === "postgres") return { ok: false, reason: "secret-key" };
    if (r.role !== "anon") return { ok: false, reason: "not-anon" };
    return { ok: true, kind: "jwt-anon" };
  }
  return { ok: false, reason: "not-a-public-key" };
}
function checkUrl(u) {
  let url;
  try {
    url = new URL(String(u ?? "").trim());
  } catch {
    return { ok: false, reason: "That isn't a web address. Use your project's address, like https://<project>.supabase.co" };
  }
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) return { ok: false, reason: "The project address must start with https://" };
  if (url.username || url.password) return { ok: false, reason: "The project address must not hold a user name or password." };
  if (url.pathname !== "/" && url.pathname !== "" || url.search || url.hash) return { ok: false, reason: "Use the project address only, like https://<project>.supabase.co, with no path." };
  return { ok: true, origin: url.origin };
}
async function liveCheck({ url, key, tables, fetcher = globalThis.fetch, timeoutMs = TIMEOUT_MS }) {
  const k = checkKey(key);
  if (!k.ok) throw Object.assign(new Error(KEY_REFUSALS[k.reason]), { code: "key-refused", reason: k.reason });
  const u = checkUrl(url);
  if (!u.ok) throw Object.assign(new Error(u.reason), { code: "url-refused" });
  const headers = { apikey: key.trim(), prefer: "count=exact", accept: "application/json" };
  if (k.kind === "jwt-anon") headers.authorization = `Bearer ${key.trim()}`;
  const names = [...new Set(tables.filter((t) => (t.schema ?? "public") === "public").map((t) => t.name))].sort();
  const notAsked = tables.filter((t) => (t.schema ?? "public") !== "public").map((t) => `${t.schema}.${t.name}`);
  const asked = names.slice(0, MAX_TABLES);
  if (names.length > MAX_TABLES) notAsked.push(`${names.length - MAX_TABLES} more tables (cap ${MAX_TABLES})`);
  const results = /* @__PURE__ */ new Map();
  for (const name of asked) {
    const target = `${u.origin}/rest/v1/${encodeURIComponent(name)}?limit=0`;
    let status = 0;
    let range = "";
    try {
      const res = await fetcher(target, { method: "HEAD", headers, redirect: "manual", signal: AbortSignal.timeout(timeoutMs) });
      status = res.status;
      range = res.headers?.get?.("content-range") ?? "";
    } catch {
      status = 0;
    }
    const m = /\/(\d+)$/.exec(range);
    const rows = m ? Number(m[1]) : null;
    let answer;
    if (status >= 200 && status < 300) answer = rows == null ? "answered-no-count" : rows > 0 ? "rows-visible" : "no-rows-visible";
    else if (status === 401 || status === 403) answer = "refused";
    else if (status === 404) answer = "not-found";
    else if (status >= 300 && status < 400) answer = "redirect-not-followed";
    else answer = "no-answer";
    results.set(name, { status, rows: answer === "rows-visible" || answer === "no-rows-visible" ? rows : null, answer });
  }
  const keyRejected = asked.length > 0 && [...results.values()].every((r) => r.answer === "refused");
  return { asked: asked.length, results, notAsked, keyRejected };
}
function mergeLive(result, live) {
  result.mode = "code+live";
  for (const e of result.entries) {
    if (e.platform !== "supabase" || e.kind !== "table" && e.kind !== "view" || (e.schema ?? "public") !== "public") continue;
    const r = live.results.get(e.name);
    if (!r) continue;
    e.live = { answer: r.answer, rows: r.rows, text: LIVE_TEXT[r.answer](r) };
    if (live.keyRejected) continue;
    if (r.answer === "rows-visible") {
      if (e.reach !== "anyone") e.why = [...e.why, `live: the public key can read ${r.rows} row${r.rows === 1 ? "" : "s"}`];
      e.reach = "anyone";
      e.basis = e.basis === "code" ? "code+live" : e.basis;
    } else if (r.answer === "refused" && e.reach === "anyone") {
      e.reach = "unknown";
      e.why = [...e.why, "live: the project refused the public key, unlike what the files say (a change made outside the migrations?)"];
      e.basis = "code+live";
    } else e.basis = "code+live";
  }
  result.live = { asked: live.asked, notAsked: live.notAsked, keyRejected: live.keyRejected };
  return result;
}
var MAX_TABLES, TIMEOUT_MS, KEY_REFUSALS, MINE_REQUIRED, LIVE_TEXT;
var init_live = __esm({
  "src/live.mjs"() {
    MAX_TABLES = 200;
    TIMEOUT_MS = 15e3;
    KEY_REFUSALS = Object.freeze({
      missing: "Live mode needs your project's public (anon or publishable) key: pass --key or set DATAMAP_SUPABASE_KEY.",
      "secret-key": "That is a secret key (service_role or sb_secret_). Data Map never takes one: it skips every security rule. Use the public anon or publishable key. If the secret key was pasted somewhere it shouldn't be, rotate it in Supabase.",
      "not-anon": "That key's role isn't anon. Data Map takes only the public anon or publishable key.",
      "not-a-public-key": "That doesn't look like a Supabase public key (an anon JWT or an sb_publishable_ key)."
    });
    MINE_REQUIRED = "Live mode runs only on your own app. Add --mine to say this project is yours: checking someone else's database without permission isn't OK.";
    LIVE_TEXT = Object.freeze({
      "rows-visible": (r) => `answered the public key with ${r.rows.toLocaleString("en-US")} row${r.rows === 1 ? "" : "s"} it can read`,
      "no-rows-visible": () => "answered the public key with 0 rows: the table is empty, or its rules hide every row (not proof either way)",
      "answered-no-count": () => "answered the public key, without a row count",
      refused: () => "refused the public key (no select grant for anon)",
      "not-found": () => "not found: no such table, or the API doesn't serve it",
      "redirect-not-followed": () => "answered with a redirect, which Data Map doesn't follow",
      "no-answer": () => "no answer (timeout or server error): not tested"
    });
  }
});

// bin/datamap.mjs
init_version();
import fs4 from "node:fs";
import path3 from "node:path";
import { parseArgs } from "node:util";
var walkProject2;
var WalkError2;
var buildMap2;
var finalize2;
var render2;
var toJson2;
var toSarif2;
var toMarkdown2;
var liveCheck2;
var mergeLive2;
var checkKey2;
var checkUrl2;
var KEY_REFUSALS2;
var MINE_REQUIRED2;
async function load() {
  try {
    ({ walkProject: walkProject2, WalkError: WalkError2 } = await Promise.resolve().then(() => (init_walk2(), walk_exports)));
    ({ buildMap: buildMap2, finalize: finalize2 } = await Promise.resolve().then(() => (init_map(), map_exports)));
    ({ render: render2, toJson: toJson2, toSarif: toSarif2, toMarkdown: toMarkdown2 } = await Promise.resolve().then(() => (init_report(), report_exports)));
    ({ liveCheck: liveCheck2, mergeLive: mergeLive2, checkKey: checkKey2, checkUrl: checkUrl2, KEY_REFUSALS: KEY_REFUSALS2, MINE_REQUIRED: MINE_REQUIRED2 } = await Promise.resolve().then(() => (init_live(), live_exports)));
  } catch (e) {
    if (e?.code === "ERR_MODULE_NOT_FOUND") fail("the parser isn't installed. Run npm ci --ignore-scripts in Data Map's folder, then try again.");
    throw e;
  }
}
var HELP = `Data Map ${VERSION}: what personal data your app holds, where, and who can read it.

Usage
  datamap [folder]                       map a project from its files (default: this folder). Runs nothing.
  datamap [folder] --json                the full result as JSON
  datamap [folder] --sarif               findings as SARIF 2.1.0 (for code scanning)
  datamap [folder] --md report.md        write a Markdown report
  datamap [folder] --fail-on <level>     exit 1 if personal data is readable by: anyone, signed-in or unknown (and wider)
  datamap [folder] --supabase            the database is on Supabase, though nothing in the folder says so
  datamap [folder] --live --mine --url https://<project>.supabase.co --key <public anon or publishable key>
                                         your own Supabase project only: ask each table the code names for a row
                                         count with the public key (never rows). The key can also come from
                                         DATAMAP_SUPABASE_KEY, the address from DATAMAP_SUPABASE_URL.

Reads supabase/migrations and other .sql files, Prisma and Drizzle schemas, firestore.rules, storage.rules,
database.rules.json, generated Supabase types and the app's own code. Every data label is a guess from a name; Data Map never reads a value.
Secret keys (service_role, sb_secret_) are refused.

Exit codes: 0 map made; 1 --fail-on matched; 2 usage error, refused input, or a folder that
can't be read or has nothing to map.
`;
var LEVELS2 = { anyone: ["anyone"], "signed-in": ["anyone", "signed-in"], unknown: ["anyone", "signed-in", "unknown"] };
function fail(msg) {
  process.stderr.write(`datamap: ${msg}
`);
  process.exit(2);
}
async function main() {
  let args;
  try {
    args = parseArgs({
      allowPositionals: true,
      options: {
        json: { type: "boolean" },
        sarif: { type: "boolean" },
        md: { type: "string" },
        live: { type: "boolean" },
        mine: { type: "boolean" },
        supabase: { type: "boolean" },
        url: { type: "string" },
        key: { type: "string" },
        "fail-on": { type: "string" },
        "no-color": { type: "boolean" },
        help: { type: "boolean", short: "h" },
        version: { type: "boolean", short: "v" }
      }
    });
  } catch (e) {
    fail(`${String(e.message).split("\n")[0]}. Try datamap --help`);
  }
  const o = args.values;
  if (o.help) return process.stdout.write(HELP);
  if (o.version) return process.stdout.write(`${VERSION}
`);
  await load();
  if (args.positionals.length > 1) fail("give one folder at most");
  if (o.json && o.sarif) fail("choose --json or --sarif, not both");
  if (o["fail-on"] && !Object.hasOwn(LEVELS2, o["fail-on"])) fail("--fail-on takes anyone, signed-in or unknown");
  const dirArg = args.positionals[0] ?? ".";
  let liveUrl = null;
  let liveKey = null;
  if (o.live) {
    if (!o.mine) fail(MINE_REQUIRED2);
    liveUrl = o.url ?? process.env.DATAMAP_SUPABASE_URL ?? "";
    liveKey = o.key ?? process.env.DATAMAP_SUPABASE_KEY ?? "";
    const k = checkKey2(liveKey);
    if (!k.ok) fail(KEY_REFUSALS2[k.reason]);
    const u = checkUrl2(liveUrl);
    if (!u.ok) fail(u.reason);
  } else if (o.url || o.key || o.mine) {
    fail("--url, --key and --mine are for live mode: add --live");
  }
  let walked;
  try {
    walked = walkProject2(dirArg);
  } catch (e) {
    fail(`can't read the folder (${e instanceof WalkError2 ? e.code : "walk-failed"})`);
  }
  if (walked.nested?.length) {
    const shown = walked.nested.slice(0, 5).join(", ") + (walked.nested.length > 5 ? `, and ${walked.nested.length - 5} more` : "");
    process.stderr.write(`Skipped ${walked.nested.length} folder${walked.nested.length === 1 ? "" : "s"} with their own git checkout (separate projects or worktrees): ${shown}. Run Data Map on one directly to map it.
`);
  }
  if (![...walked.files, ...walked.unread ?? []].some((f) => f.kind !== "manifest")) fail("no SQL, rules, Prisma or code files were found in this folder, so nothing was mapped. Give the folder that holds your app");
  const display = path3.isAbsolute(dirArg) ? path3.basename(walked.root) || "." : dirArg.split(path3.sep).join("/");
  const result = await buildMap2({ files: walked.files, unread: walked.unread, capped: walked.capped, dir: display, root: walked.root }, { supabase: !!(o.supabase || o.live) });
  if (o.live) {
    const tables = result.entries.filter((e) => e.platform === "supabase" && (e.kind === "table" || e.kind === "view")).map((e) => ({ schema: e.schema ?? "public", name: e.name }));
    let live;
    try {
      live = await liveCheck2({ url: liveUrl, key: liveKey, tables });
    } catch (e) {
      fail(e.code === "key-refused" || e.code === "url-refused" ? e.message : "live check failed");
    }
    mergeLive2(result, live);
    finalize2(result);
  }
  if (o.md) {
    try {
      fs4.writeFileSync(o.md, toMarkdown2(result));
    } catch {
      fail("couldn't write the Markdown report");
    }
  }
  if (o.json) process.stdout.write(toJson2(result));
  else if (o.sarif) process.stdout.write(toSarif2(result));
  else process.stdout.write(render2(result, { color: !o["no-color"] && process.stdout.isTTY && !process.env.NO_COLOR }));
  if (o["fail-on"]) {
    const hit = result.entries.some((e) => e.personal && LEVELS2[o["fail-on"]].includes(e.reach));
    if (hit) process.exitCode = 1;
  }
}
main().catch(() => fail("internal error"));

// Custom WASM loader for ES modules to handle Go WASM runtime
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Polyfill for browser APIs that Go WASM expects
global.window = global.window || {};
global.document = global.document || {};
global.navigator = global.navigator || {};

// Mock browser APIs for Go WASM
if (!global.window.crypto) {
  global.window.crypto = global.crypto;
}

if (!global.window.location) {
  global.window.location = { href: 'http://localhost' };
}

if (!global.window.performance) {
  global.window.performance = global.performance;
}

// Mock syscall/js functions that Go WASM needs
global.syscall = global.syscall || {};
global.syscall.js = global.syscall.js || {
  copyBytesToGo: () => {},
  copyBytesToJS: () => {},
  valueGet: () => {},
  valueSet: () => {},
  valueIndex: () => {},
  valueSetIndex: () => {},
  valueCall: () => {},
  valueInvoke: () => {},
  valueNew: () => {},
  valueLength: () => {},
  valuePrepareString: () => {},
  valueLoadString: () => {},
  valueInstanceOf: () => {},
  copyStringToGo: () => {},
  ref: () => {},
  unref: () => {},
  typeAssert: () => {},
  null: () => {},
  undefined: () => {},
  isNull: () => {},
  isUndefined: () => {},
  isBoolean: () => {},
  isNumber: () => {},
  isString: () => {},
  isSymbol: () => {},
  isFunction: () => {},
  isObject: () => {},
  isArray: () => {},
  isTypedArray: () => {},
  isPromise: () => {},
  isError: () => {},
  typeOf: () => {},
  valuePrepareRef: () => {},
  valueLoadRef: () => {},
  valueDelete: () => {},
  valueClear: () => {},
  valueClone: () => {},
  valueEqual: () => {},
  valueIsNaN: () => {},
  valueIsFinite: () => {},
  valueIsInteger: () => {},
  valueIsSafeInteger: () => {},
  valueParseFloat: () => {},
  valueParseInt: () => {},
  valueToString: () => {},
  valueToNumber: () => {},
  valueToBoolean: () => {},
  valueToObject: () => {},
  valueToFunction: () => {},
  valueToArray: () => {},
  valueToTypedArray: () => {},
  valueToPromise: () => {},
  valueToError: () => {},
  valueToDate: () => {},
  valueToRegExp: () => {},
  valueToMap: () => {},
  valueToSet: () => {},
  valueToWeakMap: () => {},
  valueToWeakSet: () => {},
  valueToArrayBuffer: () => {},
  valueToSharedArrayBuffer: () => {},
  valueToDataView: () => {},
  valueToJSON: () => {},
  valueToGoString: () => {},
  valueToGoBytes: () => {},
  valueToGoTypedArray: () => {},
  valueToGoArrayBuffer: () => {},
  valueToGoSharedArrayBuffer: () => {},
  valueToGoDataView: () => {},
  valueToGoJSON: () => {},
  valueToGoValue: () => {},
  valueToGoInterface: () => {},
  valueToGoSlice: () => {},
  valueToGoMap: () => {},
  valueToGoStruct: () => {},
  valueToGoChan: () => {},
  valueToGoFunc: () => {},
  valueToGoPtr: () => {},
  valueToGoUnsafePtr: () => {},
  valueToGoUintptr: () => {},
  valueToGoUint: () => {},
  valueToGoInt: () => {},
  valueToGoUint8: () => {},
  valueToGoInt8: () => {},
  valueToGoUint16: () => {},
  valueToGoInt16: () => {},
  valueToGoUint32: () => {},
  valueToGoInt32: () => {},
  valueToGoUint64: () => {},
  valueToGoInt64: () => {},
  valueToGoFloat32: () => {},
  valueToGoFloat64: () => {},
  valueToGoComplex64: () => {},
  valueToGoComplex128: () => {},
  valueToGoBool: () => {},
  valueToGoString: () => {},
  valueToGoBytes: () => {},
  valueToGoRune: () => {},
  valueToGoByte: () => {},
  valueToGoRune: () => {},
  valueToGoInt: () => {},
  valueToGoUint: () => {},
  valueToGoUintptr: () => {},
  valueToGoPtr: () => {},
  valueToGoUnsafePtr: () => {},
  valueToGoSlice: () => {},
  valueToGoMap: () => {},
  valueToGoChan: () => {},
  valueToGoFunc: () => {},
  valueToGoInterface: () => {},
  valueToGoStruct: () => {},
  valueToGoArray: () => {},
  valueToGoPointer: () => {},
  valueToGoUnsafePointer: () => {},
  valueToGoUintptr: () => {},
  valueToGoInt: () => {},
  valueToGoUint: () => {},
  valueToGoInt8: () => {},
  valueToGoUint8: () => {},
  valueToGoInt16: () => {},
  valueToGoUint16: () => {},
  valueToGoInt32: () => {},
  valueToGoUint32: () => {},
  valueToGoInt64: () => {},
  valueToGoUint64: () => {},
  valueToGoFloat32: () => {},
  valueToGoFloat64: () => {},
  valueToGoComplex64: () => {},
  valueToGoComplex128: () => {},
  valueToGoBool: () => {},
  valueToGoString: () => {},
  valueToGoBytes: () => {},
  valueToGoRune: () => {},
  valueToGoByte: () => {},
  valueToGoRune: () => {},
  valueToGoInt: () => {},
  valueToGoUint: () => {},
  valueToGoUintptr: () => {},
  valueToGoPtr: () => {},
  valueToGoUnsafePtr: () => {},
  valueToGoSlice: () => {},
  valueToGoMap: () => {},
  valueToGoChan: () => {},
  valueToGoFunc: () => {},
  valueToGoInterface: () => {},
  valueToGoStruct: () => {},
  valueToGoArray: () => {},
  valueToGoPointer: () => {},
  valueToGoUnsafePointer: () => {},
  valueToGoUintptr: () => {}
};

export async function resolve(specifier, context, defaultResolve) {
  // Handle WASM files
  if (specifier.endsWith('.wasm')) {
    return {
      url: new URL(specifier, context.parentURL).href,
      format: 'module'
    };
  }
  
  return defaultResolve(specifier, context);
}

export async function load(url, context, defaultLoad) {
  // Handle WASM files
  if (url.endsWith('.wasm')) {
    try {
      const wasmPath = fileURLToPath(url);
      const wasmBuffer = readFileSync(wasmPath);
      
      return {
        format: 'module',
        source: `
          const wasmBytes = new Uint8Array([${Array.from(wasmBuffer).join(',')}]);
          export default wasmBytes;
        `
      };
    } catch (error) {
      console.error('Error loading WASM file:', error);
      throw error;
    }
  }
  
  return defaultLoad(url, context);
}

# Lighter SDK Test Package

This package demonstrates how to use the Lighter TypeScript SDK to interact with the Lighter trading platform, with support for both CommonJS and ES modules.

## 🚀 Quick Start

1. **Install dependencies:**
```bash
npm install
```

2. **Setup environment variables:**
Create a `.env` file with your configuration:
```bash
ETH_PRIVATE_KEY=your_eth_private_key_here
API_PRIVATE_KEY=your_api_private_key_here
L1_ADDRESS=your_l1_address_here
ACCOUNT_INDEX=your_account_index_here
API_KEY_INDEX=your_api_key_index_here
```

3. **View available examples:**
```bash
npm run docs:examples
```

This command will display all available example scripts and their descriptions.

## 📖 Documentation Command

### View All Available Examples
```bash
npm run docs:examples
```

This command provides a quick reference of all available example scripts:
- `npm run lighter:simple` - Simple ES module version
- `npm run lighter:es` - Advanced ES module with fallbacks  
- `npm run lighter:fixed` - Trading bot compatible version
- `npm run dev` - TypeScript CommonJS version

## 📋 Available Examples

### ES Module Examples (Recommended for modern projects)

#### 1. Simple ES Module Version
```bash
npm run lighter:simple
```
- Clean, straightforward implementation
- Minimal error handling
- Best for learning the basics

#### 2. Advanced ES Module with Fallbacks
```bash
npm run lighter:es
```
- Multiple initialization strategies
- Comprehensive error handling
- Fallback mechanisms for different environments

#### 3. Trading Bot Compatible Version
```bash
npm run lighter:fixed
```
- Designed for integration into larger projects
- Production-ready error handling
- Compatible with trading bot architectures

### CommonJS Examples

#### 4. TypeScript CommonJS Version
```bash
npm run dev
```
- TypeScript with CommonJS modules
- Full type safety
- Traditional Node.js approach

#### 5. Built JavaScript Version
```bash
npm run build
npm start
```
- Compiled TypeScript to JavaScript
- Production-ready build

## 🔧 Configuration

### Environment Variables
Required environment variables:
- `ETH_PRIVATE_KEY`: Your Ethereum private key
- `API_PRIVATE_KEY`: Your API private key from Lighter
- `L1_ADDRESS`: Your L1 address (Ethereum address)
- `ACCOUNT_INDEX`: Your account index from Lighter
- `API_KEY_INDEX`: Your API key index

### Package.json Scripts
```json
{
  "scripts": {
    "lighter:simple": "node --experimental-wasm-modules lighter-simple-es.mjs",
    "lighter:es": "node --experimental-wasm-modules lighter-es-module.mjs", 
    "lighter:fixed": "node --experimental-wasm-modules test_lighter_fixed.mjs",
    "dev": "ts-node --experimental-wasm-modules index.ts",
    "docs:examples": "echo 'Available examples...'"
  }
}
```

## 🛠️ Troubleshooting

### WebAssembly Issues

If you encounter WebAssembly initialization errors:

1. **Node.js Version**: Ensure you're using Node.js 16+ with WASM support
2. **WASM Module Flag**: All scripts include `--experimental-wasm-modules` flag
3. **File Permissions**: Ensure the WASM file is accessible
4. **ES Module Path Resolution**: ES modules use `createRequire()` for WASM path resolution

### Common Errors

| Error | Solution |
|-------|----------|
| `"function requires a callable"` | Use `--experimental-wasm-modules` flag and proper initialization sequence |
| `"WASM file not found"` | Ensure lighter-ts-sdk is properly installed |
| `"client is not created, call createClient() first"` | Add `await client.ensureWasmClient()` after initialization |
| ES module import errors | Use `createRequire()` for WASM path resolution |

### ES Module vs CommonJS

| Feature | ES Modules | CommonJS |
|---------|------------|----------|
| Import syntax | `import` | `require()` |
| WASM path resolution | `createRequire()` | `require.resolve()` |
| File extension | `.mjs` | `.js` |
| Package.json type | `"module"` | `"commonjs"` |

## 📁 Project Structure

```
├── index.ts                    # TypeScript CommonJS version
├── lighter-simple-es.mjs       # Simple ES module version
├── lighter-es-module.mjs       # Advanced ES module version
├── test_lighter_fixed.mjs      # Trading bot compatible version
├── package.json               # Package configuration with examples
├── tsconfig.json              # TypeScript configuration
└── README.md                  # This documentation
```

## 🎯 Features

- ✅ **Account information retrieval**
- ✅ **Market order creation**
- ✅ **Multiple module system support** (ES modules + CommonJS)
- ✅ **Comprehensive error handling**
- ✅ **Fallback initialization strategies**
- ✅ **Environment variable validation**
- ✅ **Production-ready examples**

## 🔗 Integration Examples

### For Trading Bots
Use `test_lighter_fixed.mjs` - designed for integration into larger trading bot projects.

### For New Projects
Use `lighter-simple-es.mjs` - clean, modern ES module implementation.

### For Existing CommonJS Projects
Use the TypeScript version (`index.ts`) or build the JavaScript version.

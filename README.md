# Lighter SDK Test Package

This package demonstrates how to use the Lighter TypeScript SDK to interact with the Lighter trading platform.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with your configuration:
```bash
# Copy the example and fill in your values
cp .env.example .env
```

Required environment variables:
- `ETH_PRIVATE_KEY`: Your Ethereum private key
- `API_PRIVATE_KEY`: Your API private key from Lighter
- `L1_ADDRESS`: Your L1 address (Ethereum address)
- `ACCOUNT_INDEX`: Your account index from Lighter
- `API_KEY_INDEX`: Your API key index

## Running the Application

### Development mode:
```bash
npm run dev
```

### Build and run:
```bash
npm run build
npm start
```

## Troubleshooting WebAssembly Issues

If you encounter WebAssembly initialization errors:

1. **Node.js Version**: Ensure you're using Node.js 16+ with WASM support
2. **WASM Module Flag**: The package includes `--experimental-wasm-modules` flag in scripts
3. **File Permissions**: Ensure the WASM file is accessible
4. **Network Issues**: Check if the WASM file can be loaded from the package

## Common Errors

- **"function requires a callable"**: This is typically resolved by using the correct Node.js version and WASM flags
- **"WASM file not found"**: Ensure the lighter-ts-sdk package is properly installed
- **Network errors**: Check your internet connection and API endpoints

## Features

- Account information retrieval
- Market order creation
- Error handling and fallback mechanisms
- Environment variable validation

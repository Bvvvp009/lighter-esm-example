import { SignerClient, ApiClient, AccountApi } from 'lighter-ts-sdk';
import dotenv from 'dotenv';
import { createRequire } from 'module';
import fs from 'fs';

// Load environment variables
dotenv.config();

// Create require function for ES modules
const require = createRequire(import.meta.url);

// Environment variables
const API_PRIVATE_KEY = process.env["API_PRIVATE_KEY"];
const L1_ADDRESS = process.env["L1_ADDRESS"];
const ACCOUNT_INDEX = process.env["ACCOUNT_INDEX"];
const API_KEY_INDEX = process.env["API_KEY_INDEX"];

// Validate required environment variables
if (!API_PRIVATE_KEY || !L1_ADDRESS || !ACCOUNT_INDEX || !API_KEY_INDEX) {
  console.error('Missing required environment variables. Please check your .env file.');
  process.exit(1);
}

console.log('Environment variables loaded successfully');

async function getAccountInfo() {
  try {
    const client = new ApiClient({ host: 'https://mainnet.zklighter.elliot.ai/' });
    const accountApi = new AccountApi(client);

    const account = await accountApi.getAccount({ by: 'l1_address', value: L1_ADDRESS });
    console.log('Account Info:', JSON.stringify(account, null, 2));
    return account;
  } catch (error) {
    console.error('Failed to get account info:', error);
    throw error;
  }
}

async function createMarketOrder() {
  try {
    console.log('Initializing SignerClient...');
    
    // Get WASM path
    const wasmPath = require.resolve('lighter-ts-sdk/wasm/lighter-signer.wasm');
    console.log('WASM path resolved:', wasmPath);
    
    // Verify WASM file exists
    if (!fs.existsSync(wasmPath)) {
      throw new Error(`WASM file not found at: ${wasmPath}`);
    }
    
    // Create SignerClient with proper configuration
    const client = new SignerClient({
      url: 'https://mainnet.zklighter.elliot.ai/',
      privateKey: API_PRIVATE_KEY,
      accountIndex: Number(ACCOUNT_INDEX),
      apiKeyIndex: Number(API_KEY_INDEX),
      wasmConfig: { 
        wasmPath: wasmPath
      }
    });

    console.log('Initializing WASM client...');
    await client.initialize();
    console.log('WASM client initialized successfully');
    
    console.log('Ensuring WASM client is ready...');
    await client.ensureWasmClient();
    console.log('WASM client ready');

    console.log('Creating market order...');
    const [tx, txHash, err] = await client.createMarketOrder({
      marketIndex: 1,
      clientOrderIndex: Date.now(),
      baseAmount: 100, // 100 satoshis
      avgExecutionPrice: 1100000000, // $30,000 in cents
      isAsk: true // Sell order
    });

    if (err) {
      console.error('Order failed:', err);
      return { success: false, error: err };
    } else {
      console.log('Market order created successfully:', { tx, txHash });
      return { success: true, tx, txHash };
    }
  } catch (error) {
    console.error('Error in createMarketOrder:', error);
    throw error;
  }
}

async function main() {
  try {
    console.log('Starting Lighter SDK test with ES modules...');
    
    // Get account info first
    await getAccountInfo();
    
    // Then attempt to create market order
    const result = await createMarketOrder();
    
    if (result.success) {
      console.log('✅ All operations completed successfully');
    } else {
      console.log('❌ Market order creation failed');
    }
    
  } catch (error) {
    console.error('❌ Application failed:', error);
    process.exit(1);
  }
}

// Run the main function
main().catch(console.error);

# SAMPLED

**Sampled** The Decentralized Sample Marketplace Where Producers Get Paid Instantly on Stellar

![alt text](images/screenshot.png)

Sampled showcases why Stellar beats Ethereum for marketplaces: instant payments, negligible fees, and real-time settlement. I chose samples because producers feel the pain of slow payments most acutely. But this same architecture works for any digital commerce. Sampled isn't just a marketplace - it's a movement. Every interaction should feel like you're part of the culture. Getting Sampled isn't just selling a beat, it's validation. It's success. It's making it.

Sampled leverages Stellar's speed and low costs to create a peer-to-peer sample marketplace with:

### Core Features Implemented:

✅ **Instant Payments**: 5-second finality with Stellar, producers get paid immediately  
✅ **90/10 Revenue Split**: Only 10% platform fee vs. industry standard 30-50%  
✅ **Smart Contract Automation**: No intermediaries, no lawyers, no waiting  
✅ **IPFS Storage**: Decentralized file storage ensures content permanence  
✅ **Commercial Licensing**: Automatic license generation with each purchase  
✅ **Freighter Wallet Integration**: Seamless Web3 experience using Stellar Wallet Kit

### Technical Implementation:

- **Smart Contract**: Rust-based Soroban contract handling listings, purchases, and withdrawals
- **Frontend**: React + TypeScript with Vite, showcasing Scaffold Stellar's rapid development
- **Storage**: IPFS integration for audio files with on-chain metadata
- **Payments**: Native XLM transactions with automatic fee splitting

## 🏗️ Scaffold Stellar Integration

Our submission demonstrates the three key requirements:

### 1. Deployed Smart Contract

```rust
 pub fn __constructor(env: Env, platform_fee: u32, platform_address: Address) {
        let storage = env.storage().instance();
        if storage.has(&PLATFORM_ADDRESS_KEY) {
            panic!("Contract already exists");
        }

        storage.set(&PLATFORM_ADDRESS_KEY, &platform_address);
        storage.set(&PLATFORM_FEE_KEY, &platform_fee);
        storage.set(&TOTAL_SAMPLES_KEY, &0u32);
        storage.set(&TOTAL_VOLUME_KEY, &0i128);

        log!(
            &env,
            "Sample contract deployed with {}% plaform fee",
            platform_fee
        );
    }
```

- Contract Address: `CA7DGEWWS3VH5J2I4I7FFEB5UHK2MJSYWDKDQKXQM7GDNLI2IRATDTLG`
- Network: Stellar Testnet
- Written in Rust, compiled to WASM

### 2. Modern Frontend

- Built with Scaffold Stellar's TypeScript + React template
- Responsive UI with real-time wallet balance updates
- Glassmorphism design inspired by modern Web3 aesthetics
- Component-based architecture for scalability

### 3. Stellar Wallet Kit Integration

- Freighter wallet connection
- Transaction signing
- Balance display
- Network status indicators

## 🔧 Technical Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│                 │     │                  │     │                 │
│  React Frontend │────▶│ Soroban Contract │────▶│   IPFS Storage  │
│   (TypeScript)  │     │     (Rust)       │     │    (Pinata)     │
│                 │     │                  │     │                 │
└─────────────────┘     └──────────────────┘     └─────────────────┘
        │                        │                         │
        └────────────────────────┴─────────────────────────┘
                                 │
                        ┌────────▼────────┐
                        │                 │
                        │ Stellar Network │
                        │   (Testnet)     │
                        │                 │
                        └─────────────────┘
```

### Smart Contract Functions:

- `upload_sample()` - List new samples with metadata
- `purchase_sample()` - Buy samples with automatic payment splitting
- `withdraw_earnings()` - Producers withdraw accumulated earnings
- `get_sample()` - View sample details
- `get_earnings()` - Check withdrawable balance
- `get_stats()` - Platform statistics

### Tech Stack:

- **Blockchain**: Stellar (Soroban smart contracts)
- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Custom CSS with animations
- **Wallet**: Freighter via Stellar Wallet Kit
- **Storage**: IPFS (Pinata gateway)
- **Framework**: Scaffold Stellar

# Development

Sampled is a pnpm workspace with three parts:

```
sampled/
├── apps/
│   ├── web/          # React + Vite dashboard and landing page (@sampled/web)
│   └── api/          # NestJS backend: metadata, event indexer, REST API (@sampled/api)
├── contracts/        # Soroban smart contracts (Rust, Cargo workspace in Cargo.toml)
├── packages/         # Shared and generated TypeScript packages (contract clients)
├── pnpm-workspace.yaml
└── package.json      # Workspace scripts
```

Sampled runs on Stellar Testnet only.

## Requirements

- Node.js 20 or later and [pnpm](https://pnpm.io/installation) 10
- [Rust](https://www.rust-lang.org/tools/install) with the `wasm32v1-none` target (`rustup target add wasm32v1-none`)
- [Stellar CLI](https://developers.stellar.org/docs/tools/cli/install-cli)

## Getting started

```bash
pnpm install
cp apps/web/.env.example apps/web/.env
cp apps/api/.env.example apps/api/.env
pnpm dev            # web on http://localhost:5173, API on http://localhost:4000
```

## Workspace scripts

| Command                         | What it does                                           |
| ------------------------------- | ------------------------------------------------------ |
| `pnpm dev`                      | Runs the web app and the API together                  |
| `pnpm dev:web` / `pnpm dev:api` | Runs one app                                           |
| `pnpm build`                    | Builds every package                                   |
| `pnpm lint`                     | Lints every package                                    |
| `pnpm test`                     | Runs every package's tests                             |
| `pnpm contracts:build`          | Builds the contracts to `target/wasm32v1-none/release` |
| `pnpm contracts:test`           | Runs the contract unit tests                           |
| `pnpm contracts:deploy:sampled` | Deploys the current `sampled` contract to testnet      |

Run a script in one package with `pnpm --filter @sampled/web <script>` or `pnpm --filter @sampled/api <script>`.

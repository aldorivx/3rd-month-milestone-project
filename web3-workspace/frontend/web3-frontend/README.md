# Full-Stack Web3 Credential & Token dApp

An end-to-end decentralized application featuring production-grade ERC-20 and ERC-721 smart contracts deployed on Ethereum Sepolia, tested with Foundry, and integrated into a responsive Next.js 14 frontend using Viem.

## Architecture & Tech Stack

- **Smart Contracts**: Solidity 0.8.20, OpenZeppelin Contracts v5.x
- **Testing & Deployment Toolchain**: Foundry (Forge, Cast, Anvil) with Fuzz Testing
- **Frontend Client**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Viem
- **Network**: Ethereum Sepolia Testnet (Chain ID: 11155111)

## Verified Deployments

- **ProtocolToken (ERC-20)**: [`0xAlamatToken...`](https://sepolia.etherscan.io/address/0xAlamatToken...)
- **Web3DeveloperNFT (ERC-721)**: [`0xAlamatNFT...`](https://sepolia.etherscan.io/address/0xAlamatNFT...)

## Key Technical Highlights

- **Fuzz Testing**: 256 automated property-based test runs verifying invariant balances.
- **Simulate-Before-Write Pattern**: Client-side execution simulation via Viem preventing failed transactions and wasted gas.
- **Unidirectional State Flow**: Strict separation between data containers and presentational UI components.

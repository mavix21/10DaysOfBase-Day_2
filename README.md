# Base Batches Day 2 - OnchainKit Greeter dApp

A Next.js decentralized application built for Base Batches Day 2 that demonstrates wallet connectivity, message signing, and smart contract interactions on Base Sepolia testnet using Coinbase's OnchainKit.

## Features

- 🔗 **Wallet Connection**: Connect to your Ethereum wallet using OnchainKit
- ✍️ **Message Signing**: Sign messages gaslessly with your connected wallet
- 📝 **Smart Contract Interaction**: Read and update greetings on a deployed Greeter contract
- 🌐 **Base Sepolia Network**: Built specifically for Base Sepolia testnet
- 💰 **Balance Display**: View your ETH balance on Base Sepolia
- 🔄 **Real-time Updates**: Automatic updates when transactions are confirmed
- 📱 **Responsive Design**: Modern UI built with Tailwind CSS and shadcn/ui components

## Tech Stack

- **Framework**: Next.js 15.3.4 with TypeScript
- **Blockchain**: Base Sepolia testnet
- **Wallet Integration**: OnchainKit by Coinbase
- **Ethereum Interaction**: Wagmi v2 + Viem v2
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui with Radix UI primitives
- **State Management**: TanStack React Query

## Prerequisites

Before running this application, you'll need:

1. **Node.js** (version 18 or higher)
2. **A crypto wallet** (MetaMask, Coinbase Wallet, etc.)
3. **Base Sepolia testnet ETH** for contract interactions
4. **OnchainKit API Key** from Coinbase Developer Platform

## Environment Setup

1. Clone the repository and navigate to the project directory

2. Copy the environment example file:
   ```bash
   cp env.example .env.local
   ```

3. Configure the following environment variables in `.env.local`:

   ```env
   # Project identifier
   NEXT_PUBLIC_PROJECT_NAME="base-batches-day-2"

   # Get your API key from https://portal.cdp.coinbase.com/
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key_here

   # Deployed Greeter contract address on Base Sepolia
   NEXT_PUBLIC_GREETER_CONTRACT_ADDRESS=0x_your_contract_address_here
   ```

### Getting Required Keys

- **OnchainKit API Key**:
  1. Visit [Coinbase Developer Platform](https://portal.cdp.coinbase.com/)
  2. Create an account or sign in
  3. Create a new project
  4. Copy your API key

- **Greeter Contract**: Deploy your own Greeter contract to Base Sepolia or use an existing one

## Installation & Setup

1. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Wallet Connection
1. Click the wallet connection button in the top-right corner
2. Connect your preferred wallet (MetaMask, Coinbase Wallet, etc.)
3. Switch to Base Sepolia network when prompted

### Message Signing
1. Enter any message in the "Sign a Message" section
2. Click "Sign Message" to create a gasless signature
3. View the generated signature below

### Contract Interaction
1. View the current greeting from the smart contract
2. Enter a new greeting message
3. Click "Update Greeting" to send a transaction
4. Confirm the transaction in your wallet
5. Wait for confirmation and view the transaction on BaseScan

## Troubleshooting

### Common Issues

**"Wrong Network" Warning**
- Solution: Switch your wallet to Base Sepolia testnet

**Contract Read Errors**
- Verify `NEXT_PUBLIC_GREETER_CONTRACT_ADDRESS` is set correctly
- Ensure the contract is deployed on Base Sepolia

**OnchainKit Errors**
- Verify `NEXT_PUBLIC_ONCHAINKIT_API_KEY` is valid
- Check API key permissions in Coinbase Developer Portal

**Transaction Failures**
- Ensure you have sufficient ETH for gas fees
- Check Base Sepolia network status

## Learn More

- [OnchainKit Documentation](https://docs.base.org/onchainkit)
- [Next.js Documentation](https://nextjs.org/docs)
- [Base Documentation](https://docs.base.org)
- [Wagmi Documentation](https://wagmi.sh)
- [Viem Documentation](https://viem.sh)

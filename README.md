# Blockchain System with Next.js

A simple blockchain proof-of-concept built entirely in a **Next.js** application. This system demonstrates basic trade handling, mining (Proof of Work), and a frontend for user interaction.

## Table of Contents
- [Introduction](#introduction)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage](#usage)
    - [1. Add a Transaction](#1-add-a-transaction)
    - [2. Mine Pending Transactions](#2-mine-pending-transactions)
    - [3. View the Blockchain](#3-view-the-blockchain)
- [Deployment](#deployment)
- [Further Enhancements](#further-enhancements)
- [License](#license)

---

## Introduction

This project demonstrates how a blockchain can be integrated into a single **Next.js** application, serving both as the backend (via API routes) and a React-based frontend. The blockchain implements:
- **Transactions** (trade handling)
- **Proof of Work** for mining
- **Blocks** that contain a list of transactions
- **Rewards** for mining blocks

## Features

1. **Single Next.js App**: All logic — from backend APIs to frontend — is contained in one repository.
2. **Blockchain Classes**: A `Blockchain` class that holds the chain, performs validation, and handles pending transactions.
3. **API Routes**:
    - `/api/transaction` to add transactions
    - `/api/mine` to mine a new block
    - `/api/chain` to retrieve the entire blockchain
4. **Frontend**: A simple React interface (in `pages/index.tsx`) for interacting with the blockchain.

## Project Structure

```
blockchain-nextjs/
├─ pages/
│  ├─ api/
│  │  ├─ blockchain.js   // Blockchain logic (Block, Transaction, Blockchain classes)
│  │  ├─ transaction.js  // POST endpoint to add transactions
│  │  ├─ mine.js         // GET endpoint to mine pending transactions
│  │  └─ chain.js        // GET endpoint to fetch the current chain
│  ├─ _app.tsx           // Next.js app configuration
│  └─ index.tsx          // Frontend UI for interacting with the blockchain
├─ public/
├─ package.json
├─ tsconfig.json
└─ ...
```

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/blockchain-nextjs.git
   cd blockchain-nextjs
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```
   *Or use `yarn install`, depending on your preference.*

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### 1. Add a Transaction
- Go to `http://localhost:3000`.
- Enter a sender address, receiver address, and amount.
- Click **Add Transaction**.
  This calls the `/api/transaction` endpoint and saves the transaction in the `pendingTransactions` array.

### 2. Mine Pending Transactions
- Enter a **Miner Address** (where mining rewards will be sent).
- Click **Mine Block**.
  The server attempts to mine a new block (solving the Proof of Work puzzle). Once complete, it’s added to the chain, and the pending transactions are cleared and replaced with a reward transaction for the miner.

### 3. View the Blockchain
- The homepage displays the current chain:
    - **Block Index**
    - **Hash** and **Previous Hash**
    - **Transaction Details** within each block

## Deployment

Deploying to production is straightforward using **Vercel**:
1. Install the **Vercel CLI** if you haven't already:
   ```bash
   npm install -g vercel
   ```
2. Run the deployment command:
   ```bash
   vercel
   ```
3. Follow the prompts to deploy your Next.js application. Once complete, Vercel provides a unique domain where your blockchain app is accessible.

## Further Enhancements

- **Real-Time P2P**: Add WebSocket connections among multiple nodes to broadcast newly mined blocks or transactions in real time.
- **Advanced Consensus**: Experiment with other algorithms like **Proof of Stake** or **Raft**.
- **Smart Contracts**: Implement code-based contracts that execute automatically when conditions are met.
- **Security**: Add input validations, additional checks, and cryptographic signatures to ensure only authorized parties can modify the chain.

## License

This project is provided under the [MIT License](LICENSE). Feel free to fork, modify, and share as needed!


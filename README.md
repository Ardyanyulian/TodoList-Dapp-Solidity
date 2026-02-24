# Decentralized To-Do List dApp

[Versi Bahasa Indonesia](./README_ID.md) | [Live Demo](https://todo-list-dapp-solidity.vercel.app/)

A fullstack Web3 project designed for practicing Solidity development, frontend integration, and secure deployment. This repository is structured as a monorepo with Foundry at the root for smart contract management and Next.js in the `frontend/` directory for the user interface.

## Foundry

**Foundry is a blazing fast, portable and modular toolkit for Ethereum application development written in Rust.**

Foundry consists of:

* **Forge**: Ethereum testing framework (like Truffle, Hardhat and DappTools).
* **Cast**: Swiss army knife for interacting with EVM smart contracts, sending transactions and getting chain data.
* **Anvil**: Local Ethereum node, akin to Ganache, Hardhat Network.
* **Chisel**: Fast, utilitarian, and verbose solidity REPL.

## Project Structure

```text
.
├── src/                # TodoList.sol (Smart Contract Logic)
├── script/             # Deployment and Interaction Scripts
├── test/               # Foundry Security and Logic Tests
├── lib/                # Smart Contract Libraries (Automatically Managed)
├── foundry.toml        # Foundry Configuration File
└── frontend/           # Next.js 14 + Wagmi + Viem + Tailwind CSS

```

## Documentation

For detailed guides on the toolkit, visit: [https://book.getfoundry.sh/](https://book.getfoundry.sh/)

---

## Library Management

This project uses Git submodules for library management. To automatically detect and install all necessary dependencies (e.g., OpenZeppelin), run:

```shell
$ forge install

```

To manually add a new library:

```shell
$ forge install <GitHub_Username>/<Repository_Name>

```

---

## Usage

### Build

Compile the smart contracts:

```shell
$ forge build

```

### Test

Run the test suite with detailed traces:

```shell
$ forge test -vvv

```

### Gas Snapshots

Generate a report of gas costs for each function:

```shell
$ forge snapshot

```

### Local Development (Anvil)

Start a local Ethereum node:

```shell
$ anvil

```

### Deploy

Deploy to Sepolia Testnet and verify on Etherscan:

```shell
$ forge script script/Deploy.s.sol:DeployScript --rpc-url <your_rpc_url> --private-key <your_private_key> --verify

```

---

## Technical Specifications (MVP)

### 1. Smart Contract (TodoList.sol)

* **Compiler**: `^0.8.20`
* **Architecture**: Implements `struct Task { string content; bool completed; }` and `mapping(address => Task[])`.
* **Key Functions**: `addTask`, `toggleCompleted`, and `getMyTasks`.
* **Security**: Utilizes `require` statements to ensure only task owners can modify their respective data.

### 2. Frontend (Next.js + Tailwind)

* **Integration**: Powered by Wagmi hooks and Viem for low-level EVM interactions.
* **Environment**: Built with Next.js 14 App Router.
* **Features**:
* Real-time wallet connection (MetaMask/WalletConnect).
* Transaction lifecycle management (Waiting for signature -> Mining -> Success).
* Automatic network switching/validation for Sepolia Testnet.



---

## Local Setup Guide

### Environment Preparation

1. **WSL2 (Windows Users)**: It is highly recommended to use Ubuntu on WSL2 to run Foundry and Rust-based binaries to avoid path errors.
2. **VS Code Extensions**:
* **Hardhat Solidity**: For professional syntax highlighting, formatting, and linting.
* **Solidity Snippets**: Ensure all snippets are installed to accelerate development workflow.



### Execution Flow

1. **Backend**:
* Run `forge install` to download all dependencies.
* Run `forge build` to compile the contract.


2. **Frontend**:
```shell
cd frontend
npm install
npm run dev

```



---

## License

Licensed under the MIT License. Developed with a focus on clean fullstack Web3 architecture and auditing readiness. No third-party data tracking or backdoors included.

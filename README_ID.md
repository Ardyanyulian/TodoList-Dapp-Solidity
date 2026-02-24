# Decentralized To-Do List dApp (Bahasa Indonesia)

[English Version](./README.md) | [Live Demo](https://todo-list-dapp-solidity.vercel.app/)

Proyek Web3 fullstack yang dirancang untuk melatih pengembangan Solidity, integrasi frontend, dan deployment yang aman. Repositori ini terstruktur sebagai monorepo dengan Foundry di root untuk manajemen smart contract dan direktori `frontend/` untuk antarmuka pengguna menggunakan Next.js.

## Foundry

**Foundry adalah toolkit pengembangan aplikasi Ethereum yang sangat cepat, portable, dan modular yang ditulis dalam bahasa Rust.**

Foundry terdiri dari:

* **Forge**: Framework pengujian Ethereum (seperti Truffle, Hardhat, dan DappTools).
* **Cast**: Alat serbaguna untuk berinteraksi dengan smart contract EVM, mengirim transaksi, dan mengambil data chain.
* **Anvil**: Node Ethereum lokal, mirip dengan Ganache atau Hardhat Network.
* **Chisel**: Solidity REPL yang cepat dan berguna.

## Struktur Proyek

```text
.
├── src/                # Logika Smart Contract (TodoList.sol)
├── script/             # Script Deployment dan Interaksi
├── test/               # Pengujian Keamanan dan Logika Foundry
├── lib/                # Library Smart Contract (Dikelola Otomatis)
├── foundry.toml        # File Konfigurasi Foundry
└── frontend/           # Next.js 14 + Wagmi + Viem + Tailwind CSS

```

## Dokumentasi

Untuk panduan lengkap mengenai toolkit ini, kunjungi: [https://book.getfoundry.sh/](https://book.getfoundry.sh/)

---

## Manajemen Library

Proyek ini menggunakan Git submodules untuk manajemen library. Untuk mendeteksi dan menginstal semua dependensi yang diperlukan secara otomatis (misalnya: OpenZeppelin), jalankan:

```shell
$ forge install

```

Untuk menambahkan library baru secara manual:

```shell
$ forge install <GitHub_Username>/<Repository_Name>

```

---

## Penggunaan

### Build

Kompilasi smart contract:

```shell
$ forge build

```

### Test

Jalankan rangkaian pengujian dengan trace detail:

```shell
$ forge test -vvv

```

### Gas Snapshots

Buat laporan biaya gas untuk setiap fungsi:

```shell
$ forge snapshot

```

### Pengembangan Lokal (Anvil)

Jalankan node Ethereum lokal:

```shell
$ anvil

```

### Deploy

Deploy ke Sepolia Testnet dan verifikasi di Etherscan:

```shell
$ forge script script/Deploy.s.sol:DeployScript --rpc-url <your_rpc_url> --private-key <your_private_key> --verify

```

---

## Spesifikasi Teknis (MVP)

### 1. Smart Contract (TodoList.sol)

* **Compiler**: `^0.8.20`
* **Arsitektur**: Mengimplementasikan `struct Task { string content; bool completed; }` dan `mapping(address => Task[])`.
* **Fungsi Utama**: `addTask`, `toggleCompleted`, dan `getMyTasks`.
* **Keamanan**: Menggunakan pernyataan `require` untuk memastikan hanya pemilik tugas yang dapat mengubah data mereka masing-masing.

### 2. Frontend (Next.js + Tailwind)

* **Integrasi**: Didukung oleh Wagmi hooks dan Viem untuk interaksi EVM tingkat rendah.
* **Environment**: Dibangun dengan Next.js 14 App Router.
* **Fitur**:
* Koneksi wallet real-time (MetaMask/WalletConnect).
* Manajemen siklus transaksi (Menunggu tanda tangan -> Mining -> Berhasil).
* Validasi/perpindahan jaringan otomatis untuk Sepolia Testnet.



---

## Panduan Setup Lokal

### Persiapan Lingkungan

1. **WSL2 (Pengguna Windows)**: Sangat disarankan menggunakan Ubuntu di WSL2 untuk menjalankan Foundry dan binary berbasis Rust guna menghindari error pada path file.
2. **Ekstensi VS Code**:
* **Hardhat Solidity**: Untuk syntax highlighting, formatting, dan linting profesional.
* **Solidity Snippets**: Pastikan semua snippet terinstal untuk mempercepat alur kerja pengembangan.



### Alur Eksekusi

1. **Backend**:
* Jalankan `forge install` untuk mengunduh semua dependensi.
* Jalankan `forge build` untuk kompilasi contract.


2. **Frontend**:

```shell
cd frontend
npm install
npm run dev

```

---

## Lisensi

Dilisensikan di bawah Lisensi MIT. Dikembangkan dengan fokus pada arsitektur Web3 fullstack yang bersih dan kesiapan audit. Tidak ada pelacakan data pihak ketiga atau backdoor yang disertakan.

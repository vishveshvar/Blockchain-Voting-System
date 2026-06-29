# Blockchain Voting System

## Overview

Blockchain Voting System is a secure web application that combines Firebase Authentication with Ethereum blockchain technology. The application allows users to register, log in, cast votes securely, and view live election results stored on a smart contract.

---

## Technologies Used

### Frontend

- React.js
- Vite
- Tailwind CSS
- Firebase Authentication
- Firestore
- Ethers.js

### Backend

- Solidity
- Hardhat
- Node.js

### Blockchain

- Ethereum
- Hardhat Local Network

---

## Features

- User Registration
- User Login
- Password Reset
- Firebase Authentication
- Election Dashboard
- Candidate List
- Blockchain Voting
- Smart Contract
- Live Election Results
- Vote History
- Winner Calculation

---

## Smart Contract

Location:

backend/contracts/Election.sol

Functions:

- addCandidate()
- vote()
- getCandidate()
- getWinner()
- getVoteHistoryCount()
- getVoteRecord()

---

## Database

Firestore Collections

users

- uid
- name
- email
- role

candidate

- name
- party
- votes

votes

- userId
- candidateId
- transactionHash

---

## Installation

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

---

## Running the Project

### Start Blockchain

```bash
cd backend
npx hardhat node
```

### Deploy Contract

```bash
cd backend
npx hardhat run scripts/deploy.js --network localhost
```

### Start React

```bash
cd frontend
npm run dev
```

---

## Project Workflow

1. User Registration
2. User Login
3. View Elections
4. Select Candidate
5. Cast Vote
6. Vote Stored on Blockchain
7. Live Result Display
8. View Vote History

---

## Folder Structure

```
backend
│
├── contracts
├── scripts
├── artifacts

frontend
│
├── src
│   ├── components
│   ├── features
│   ├── services
│   ├── contracts
│   └── firebase
```

---

## Future Enhancements

- MetaMask Wallet Integration
- Public Ethereum Testnet Deployment
- Admin Dashboard for Election Management
- Multi-Election Support
- Blockchain Transaction Explorer

---

## Developed By

Vishvashvar K


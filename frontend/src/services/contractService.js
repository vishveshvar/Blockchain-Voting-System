import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ElectionABI } from "../contracts/ElectionABI";

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

// Hardhat first account private key
const PRIVATE_KEY =
  "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

const contract = new ethers.Contract(
  CONTRACT_ADDRESS,
  ElectionABI,
  wallet
);

export default contract;
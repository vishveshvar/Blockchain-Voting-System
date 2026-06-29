import { BrowserProvider, Contract } from "ethers";
import { CONTRACT_ADDRESS, ElectionABI } from "../contracts/ElectionABI";

let provider;
let signer;
let contract;

export async function connectWallet() {
  if (!window.ethereum) {
    throw new Error("Please install MetaMask.");
  }

  await window.ethereum.request({
    method: "eth_requestAccounts",
  });

  provider = new BrowserProvider(window.ethereum);
  signer = await provider.getSigner();

  contract = new Contract(
    CONTRACT_ADDRESS,
    ElectionABI,
    signer
  );

  return signer.getAddress();
}

export async function vote(candidateId) {
  if (!contract) {
    await connectWallet();
  }

  const tx = await contract.vote(candidateId);

  await tx.wait();

  return tx.hash;
}

export async function getWinner() {
  if (!contract) {
    await connectWallet();
  }

  return await contract.getWinner();
}

export async function getCandidate(id) {
  if (!contract) {
    await connectWallet();
  }

  return await contract.getCandidate(id);
}
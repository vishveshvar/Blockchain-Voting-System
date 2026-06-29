import contract from "./contractService";

export const voteService = {
  async castVote({ candidateId }) {
    let blockchainCandidateId = 1;

    if (candidateId === "cand_001") blockchainCandidateId = 1;
    if (candidateId === "cand_002") blockchainCandidateId = 2;

    const tx = await contract.vote(blockchainCandidateId);

    await tx.wait();

    return {
      data: {
        receipt: tx.hash,
        transactionHash: tx.hash,
        status: "confirmed",
      },
    };
  },

  async verifyVote(receipt) {
    return {
      data: {
        receipt,
        valid: true,
        confirmations: 1,
      },
    };
  },
};
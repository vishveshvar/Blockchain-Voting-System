import contract from "./contractService";

export const resultService = {
  async getResults() {
    try {
      const count = Number(await contract.candidateCount());

      const candidates = [];

      for (let i = 1; i <= count; i++) {
        const candidate = await contract.getCandidate(i);

        candidates.push({
          id: Number(candidate[0]),
          name: candidate[1],
          votes: Number(candidate[2]),
          party: "Blockchain Candidate",
          color: "#2563eb",
        });
      }

      candidates.sort((a, b) => b.votes - a.votes);

      return {
        data: candidates,
      };
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
};
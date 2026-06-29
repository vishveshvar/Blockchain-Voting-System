export const electionService = {
  async getElections() {
    return {
      data: [
        {
          id: "election-1",
          title: "Student Council Election 2026",
          status: "active",
          blockchainNetwork: "Firebase (Blockchain Coming Soon)",
          startsAt: new Date(),
          endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      ],
    };
  },

  async createElection() {
    throw new Error("Election creation disabled.");
  },
};
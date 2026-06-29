import contract from "./contractService";

export const historyService = {
  async getVoteHistory() {
    const count = Number(await contract.getVoteHistoryCount());

    const history = [];

    for (let i = 0; i < count; i++) {
      const record = await contract.getVoteRecord(i);

      history.push({
        id: i + 1,
        voter: record[0],
        candidateId: Number(record[1]),
        timestamp: new Date(
          Number(record[2]) * 1000
        ).toLocaleString(),
      });
    }

    return {
      data: history.reverse(),
    };
  },
};
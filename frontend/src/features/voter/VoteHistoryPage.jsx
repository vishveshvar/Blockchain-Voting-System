import { useEffect, useState } from "react";

import { Card, CardHeader } from "../../components/common/Card.jsx";
import { DataTable } from "../../components/common/DataTable.jsx";
import { PageHeader } from "../../components/common/PageHeader.jsx";

import { historyService } from "../../services/historyService.js";

export default function VoteHistoryPage() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    try {
      const response = await historyService.getVoteHistory();
      setHistory(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <PageHeader
        title="Vote History"
        description="Live blockchain voting history."
      />

      <Card>
        <CardHeader
          title="Blockchain Vote Records"
          description="All votes recorded on the blockchain."
        />

        <DataTable
          data={history}
          columns={[
            {
              key: "id",
              header: "#",
            },
            {
              key: "voter",
              header: "Wallet Address",
              render: (row) => (
                <span className="font-mono text-xs">
                  {row.voter.slice(0, 8)}...
                  {row.voter.slice(-6)}
                </span>
              ),
            },
            {
              key: "candidateId",
              header: "Candidate",
              render: (row) => (
                <span>
                  Candidate {row.candidateId}
                </span>
              ),
            },
            {
              key: "timestamp",
              header: "Voted At",
            },
          ]}
        />
      </Card>
    </>
  );
}
import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";

import { Card, CardHeader } from "../../components/common/Card.jsx";
import { PageHeader } from "../../components/common/PageHeader.jsx";
import { TransactionList } from "../../components/domain/TransactionList.jsx";

import { resultService } from "../../services/resultService.js";

import { formatNumber, percentage } from "../../utils/formatters.js";

export default function ResultsPage() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResults();
  }, []);

  async function loadResults() {
    try {
      const response = await resultService.getResults();
      setCandidates(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <PageHeader
        title="Results"
        description="Loading election results..."
      />
    );
  }

  const total = candidates.reduce(
    (sum, candidate) => sum + candidate.votes,
    0
  );

  const ranked = [...candidates].sort(
    (a, b) => b.votes - a.votes
  );

  const winner = ranked[0];

  return (
    <>
      <PageHeader
        title="Results"
        description="Live election results from the Blockchain."
      />

      <Card className="mb-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <Trophy className="h-8 w-8 text-warning" />

            <p className="mt-3 text-sm font-bold uppercase tracking-widest text-slate-500">
              Winner
            </p>

            <h2 className="mt-1 text-3xl font-extrabold">
              {winner?.name}
            </h2>

            <p className="text-primary">
              {winner?.party}
            </p>
          </div>

          <div className="text-left md:text-right">
            <p className="text-4xl font-extrabold">
              {percentage(winner?.votes || 0, total)}%
            </p>

            <p className="text-sm text-slate-500">
              {formatNumber(winner?.votes || 0)} Votes
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader
          title="Candidate Rankings"
          description="Live vote count from the Smart Contract"
        />

        <div className="space-y-4">
          {ranked.map((candidate) => (
            <div key={candidate.id}>
              <div className="mb-2 flex justify-between text-sm">
                <strong>{candidate.name}</strong>

                <span>
                  {percentage(candidate.votes, total)}%
                  {" • "}
                  {candidate.votes} Votes
                </span>
              </div>

              <div className="h-3 rounded-full bg-slate-200">
                <div
                  className="h-3 rounded-full bg-blue-600"
                  style={{
                    width: `${percentage(
                      candidate.votes,
                      total
                    )}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-6">
        <CardHeader
          title="Blockchain Transactions"
          description="Blockchain integration coming in the next module."
        />

        <TransactionList transactions={[]} />
      </Card>
    </>
  );
}
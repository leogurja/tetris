import { connection } from "next/server";
import { Suspense } from "react";
import { getScores } from "@/lib/data/scores";

export default function LeaderboardPage() {
  return (
    <div>
      <h1>Leaderboard</h1>
      <Suspense>
        <ScoreList />
      </Suspense>
    </div>
  );
}

async function ScoreList() {
  // Defer to request time so `next build` never queries the database.
  // getScores() is still cached across requests ("use cache" + "scores" tag).
  await connection();
  const scores = await getScores();

  return (
    <ul>
      {scores.map((score) => (
        <li key={score.id}>
          {score.player} - {score.score}
        </li>
      ))}
    </ul>
  );
}

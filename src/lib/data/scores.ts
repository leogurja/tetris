import type { Score } from "@prisma/client";
import { cacheTag, updateTag } from "next/cache";
import { prisma } from "./prisma";

const PAGE_SIZE = 50;

export async function getScores(page = 1) {
  "use cache";
  cacheTag("scores");

  return await prisma.score.findMany({
    orderBy: {
      score: "desc",
    },
    take: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
  });
}

export async function getPlayerScores(player: string, page = 1) {
  "use cache";
  cacheTag("scores");

  return await prisma.score.findMany({
    where: {
      player,
    },
    orderBy: {
      score: "desc",
    },
    take: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
  });
}

// Only callable from a Server Action (updateTag requirement)
export async function createScore(score: Omit<Score, "id" | "createdAt">) {
  const created = await prisma.score.create({
    data: score,
  });
  // Expire "scores" immediately so the player sees their score right away
  updateTag("scores");
  return created;
}

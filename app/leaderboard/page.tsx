"use client";

import React, { useState, useEffect } from "react";
import Leaderboard from "../../components/Leaderboard";
import { useAccount } from "wagmi";

// Dummy data for demonstration
interface LeaderboardEntry {
  arenaId: string;
  pixelsPainted: number;
  avaxSpent: number;
  rankWeightedContribution: number;
  tipsReceived: number;
}

const dummyLeaderboardData: LeaderboardEntry[] = [
  { arenaId: "arena_user_1", pixelsPainted: 1200, avaxSpent: 0.05, rankWeightedContribution: 120, tipsReceived: 100 },
  { arenaId: "arena_user_2", pixelsPainted: 900, avaxSpent: 0.03, rankWeightedContribution: 90, tipsReceived: 75 },
  { arenaId: "arena_user_3", pixelsPainted: 750, avaxSpent: 0.025, rankWeightedContribution: 75, tipsReceived: 60 },
  { arenaId: "arena_user_4", pixelsPainted: 600, avaxSpent: 0.02, rankWeightedContribution: 60, tipsReceived: 50 },
  { arenaId: "arena_user_5", pixelsPainted: 500, avaxSpent: 0.015, rankWeightedContribution: 50, tipsReceived: 40 },
];

export default function LeaderboardPage() {
  const { isConnected } = useAccount();
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    // In a real application, fetch leaderboard data from Supabase or a backend API
    setLeaderboardData(dummyLeaderboardData);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-24 bg-gray-50">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">ArenaPaint Leaderboard</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          See who's dominating the canvas! Rankings by pixels painted, AVAX spent, rank-weighted contribution, and most tipped.
        </p>
      </div>

      <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-8">
        {isConnected ? (
          <Leaderboard
            title="Top Contributors"
            description="Current rankings across all canvases."
            data={leaderboardData}
          />
        ) : (
          <p className="text-center text-red-600 font-semibold">
            Connect your wallet to view the full leaderboard.
          </p>
        )}
      </div>
    </main>
  );
}
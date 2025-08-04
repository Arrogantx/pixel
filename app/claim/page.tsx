"use client";

import React, { useState, useEffect } from "react";
import { useAccount, useReadContract } from "wagmi";
import { formatEther } from "viem";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ClaimFunds from "../../components/ClaimFunds";
import { ARENA_REWARDS_SPLITTER_ADDRESS, ARENA_REWARDS_SPLITTER_ABI } from "../../constants/contracts";

interface EarningsData {
  canvasId: number;
  pixelsContributed: number;
  avaxEarned: number;
  status: "claimable" | "claimed" | "pending";
}

// Dummy data for demonstration
const dummyEarnings: EarningsData[] = [
  { canvasId: 101, pixelsContributed: 50, avaxEarned: 0.001, status: "claimable" },
  { canvasId: 100, pixelsContributed: 120, avaxEarned: 0.0025, status: "claimed" },
  { canvasId: 99, pixelsContributed: 80, avaxEarned: 0.0015, status: "pending" },
];

export default function ClaimPage() {
  const { address, isConnected } = useAccount();
  const [earnings, setEarnings] = useState<EarningsData[]>([]);

  // Fetch claimable balance from contract (already in ClaimFunds component)
  const { data: claimableContractBalance } = useReadContract({
    address: ARENA_REWARDS_SPLITTER_ADDRESS,
    abi: ARENA_REWARDS_SPLITTER_ABI,
    functionName: 'getClaimableBalance',
    args: [address as `0x${string}`],
    query: {
      enabled: isConnected && !!address,
      select: (data) => formatEther(data as bigint),
    },
  });

  useEffect(() => {
    // In a real application, fetch detailed earnings history from Supabase or a backend API
    setEarnings(dummyEarnings);
  }, [address]);

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-24 bg-gray-50">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Claim Your Rewards</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Claim your AVAX earnings from contributing to ArenaPaint canvases.
        </p>
      </div>

      <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-8">
        <ClaimFunds />

        <div className="mt-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Earnings History</h2>
          <Card>
            <CardHeader>
              <CardTitle>Your Canvas Contributions</CardTitle>
              <CardDescription>Overview of your earnings from past canvases.</CardDescription>
            </CardHeader>
            <CardContent>
              {earnings.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Canvas ID</TableHead>
                      <TableHead>Pixels Contributed</TableHead>
                      <TableHead>AVAX Earned</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {earnings.map((entry) => (
                      <TableRow key={entry.canvasId}>
                        <TableCell className="font-medium">{entry.canvasId}</TableCell>
                        <TableCell>{entry.pixelsContributed}</TableCell>
                        <TableCell>{entry.avaxEarned} AVAX</TableCell>
                        <TableCell>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              entry.status === "claimable" ? "bg-green-100 text-green-800" :
                              entry.status === "claimed" ? "bg-blue-100 text-blue-800" :
                              "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {entry.status.charAt(0).toUpperCase() + entry.status.slice(1)}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-gray-600">No earnings history found.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
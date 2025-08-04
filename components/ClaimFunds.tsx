"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { ARENA_REWARDS_SPLITTER_ADDRESS, ARENA_REWARDS_SPLITTER_ABI } from "../constants/contracts";
import { formatEther } from "viem";

const ClaimFunds: React.FC = () => {
  const { address, isConnected } = useAccount();
  const [claimAmount, setClaimAmount] = useState("0");

  const { data: claimableBalance, refetch: refetchClaimableBalance } = useReadContract({
    address: ARENA_REWARDS_SPLITTER_ADDRESS,
    abi: ARENA_REWARDS_SPLITTER_ABI,
    functionName: 'getClaimableBalance',
    args: [address as `0x${string}`],
    query: {
      enabled: isConnected && !!address,
      select: (data) => formatEther(data as bigint),
    },
  });

  const { data: hash, writeContract } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash,
    });

  useEffect(() => {
    if (claimableBalance) {
      setClaimAmount(claimableBalance);
    }
  }, [claimableBalance]);

  useEffect(() => {
    if (isConfirmed) {
      console.log("Funds claimed successfully! Transaction hash:", hash);
      refetchClaimableBalance(); // Refetch balance after successful claim
    }
  }, [isConfirmed, hash, refetchClaimableBalance]);

  const handleClaim = async () => {
    if (!address || parseFloat(claimAmount) <= 0) return;

    try {
      await writeContract({
        address: ARENA_REWARDS_SPLITTER_ADDRESS,
        abi: ARENA_REWARDS_SPLITTER_ABI,
        functionName: 'claimFunds',
      });
    } catch (error) {
      console.error("Error claiming funds:", error);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4 border rounded-lg shadow-sm">
      <h2 className="text-2xl font-semibold">Your Claimable Rewards</h2>
      <p className="text-lg">
        Available to Claim: <span className="font-bold">{claimAmount} AVAX</span>
      </p>
      <Button
        onClick={handleClaim}
        disabled={!isConnected || parseFloat(claimAmount) <= 0 || isConfirming}
      >
        {isConfirming ? "Claiming..." : "Claim AVAX"}
      </Button>
      {hash && (
        <p className="text-sm text-gray-500">
          Transaction Hash: <a href={`https://snowtrace.io/tx/${hash}`} target="_blank" rel="noopener noreferrer" className="underline">
            {hash}
          </a>
        </p>
      )}
      {isConfirmed && <p className="text-green-500">Funds Claimed Successfully!</p>}
      {!isConnected && <p className="text-red-500">Connect your wallet to see claimable funds.</p>}
    </div>
  );
};

export default ClaimFunds;
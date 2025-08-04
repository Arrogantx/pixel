"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { ARENA_NFT_ADDRESS, ARENA_NFT_ABI } from "../constants/contracts";
import NFTMintPreview from "./NFTMintPreview";

interface NFTMintingProps {
  canvasId: number;
  imageUrl: string;
  contributors: string[]; // Array of Arena IDs
  totalPixels: number;
}

const NFTMinting: React.FC<NFTMintingProps> = ({
  canvasId,
  imageUrl,
  contributors,
  totalPixels,
}) => {
  const [isMinting, setIsMinting] = useState(false);
  const { data: hash, writeContract } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash,
    });

  const handleMint = async () => {
    setIsMinting(true);
    try {
      // Placeholder for off-chain storage (Arweave/IPFS)
      const ipfsHash = "QmW... (placeholder)"; // Replace with actual IPFS hash after upload
      const date = new Date().toISOString();
      const contributorPixelCounts = contributors.map(() => 1); // Placeholder: assuming 1 pixel per contributor for now
      const contributorAvaxSpent = contributors.map(() => 10000000000000); // Placeholder: assuming 0.00001 AVAX spent per contributor

      await writeContract({
        address: ARENA_NFT_ADDRESS,
        abi: ARENA_NFT_ABI,
        functionName: 'mintToContributors',
        args: [
          BigInt(canvasId),
          ipfsHash,
          date,
          contributors as `0x${string}`[], // Cast to Address[]
          contributorPixelCounts.map(BigInt),
          contributorAvaxSpent.map(BigInt),
          "Default Palette", // Placeholder for color palette
          BigInt(totalPixels),
        ],
      });
    } catch (error) {
      console.error("Error minting NFT:", error);
      setIsMinting(false);
    }
  };

  useEffect(() => {
    if (isConfirmed) {
      setIsMinting(false);
      console.log("NFT Minted successfully! Transaction hash:", hash);
      // Optionally, navigate to gallery or show success message
    }
  }, [isConfirmed, hash]);

  return (
    <div className="flex flex-col items-center gap-4">
      <NFTMintPreview
        imageUrl={imageUrl}
        canvasId={canvasId}
        contributors={contributors}
        totalPixels={totalPixels}
        onMint={handleMint}
      >
        <Button disabled={isMinting || isConfirming}>
          {isMinting ? "Minting..." : isConfirming ? "Confirming..." : "Preview & Mint NFT"}
        </Button>
      </NFTMintPreview>
      {hash && (
        <p className="text-sm text-gray-500">
          Transaction Hash: <a href={`https://snowtrace.io/tx/${hash}`} target="_blank" rel="noopener noreferrer" className="underline">
            {hash}
          </a>
        </p>
      )}
      {isConfirmed && <p className="text-green-500">NFT Minted Successfully!</p>}
    </div>
  );
};

export default NFTMinting;
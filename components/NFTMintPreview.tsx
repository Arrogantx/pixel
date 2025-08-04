"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface NFTMintPreviewProps {
  children: React.ReactNode;
  imageUrl: string;
  canvasId: number;
  contributors: string[];
  totalPixels: number;
  onMint: () => void;
}

const NFTMintPreview: React.FC<NFTMintPreviewProps> = ({
  children,
  imageUrl,
  canvasId,
  contributors,
  totalPixels,
  onMint,
}) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>NFT Mint Preview for Canvas #{canvasId}</DialogTitle>
          <DialogDescription>
            Review the final canvas and mint your NFT.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex justify-center">
            <Image src={imageUrl} alt={`Canvas ${canvasId}`} width={400} height={400} className="border border-gray-200" />
          </div>
          <div className="text-sm text-gray-500">
            <p><strong>Contributors:</strong> {contributors.length} unique artists</p>
            <p><strong>Total Pixels Painted:</strong> {totalPixels}</p>
            {/* Add more metadata here as needed */}
          </div>
        </div>
        <Button onClick={onMint}>Mint NFT</Button>
      </DialogContent>
    </Dialog>
  );
};

export default NFTMintPreview;
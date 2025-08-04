"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface NFTData {
  id: number;
  canvasId: number;
  imageUrl: string;
  date: string;
  contributors: string[];
  totalPixels: number;
}

// Dummy data for demonstration
const dummyNFTs: NFTData[] = [
  {
    id: 1,
    canvasId: 101,
    imageUrl: "/placeholder-canvas.png", // Placeholder image
    date: "2025-07-20",
    contributors: ["0xabc...123", "0xdef...456"],
    totalPixels: 1024,
  },
  {
    id: 2,
    canvasId: 102,
    imageUrl: "/placeholder-canvas.png",
    date: "2025-07-21",
    contributors: ["0xghi...789", "0xjkl...012", "0xabc...123"],
    totalPixels: 980,
  },
];

export default function GalleryPage() {
  const [nfts, setNfts] = useState<NFTData[]>([]);

  useEffect(() => {
    // In a real application, fetch NFT data from Supabase or a backend API
    setNfts(dummyNFTs);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-24 bg-gray-50">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Minted Canvases Gallery</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Explore the history of collaborative art on ArenaPaint. Each NFT represents a unique canvas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {nfts.map((nft) => (
          <Card key={nft.id} className="flex flex-col">
            <CardHeader>
              <CardTitle>Canvas #{nft.canvasId}</CardTitle>
              <CardDescription>Minted on {nft.date}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="relative w-full h-48 bg-gray-200 flex items-center justify-center overflow-hidden rounded-md">
                <Image
                  src={nft.imageUrl}
                  alt={`Canvas ${nft.canvasId}`}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-md"
                />
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Contributors: {nft.contributors.length}
              </p>
              <p className="text-sm text-gray-600">
                Total Pixels: {nft.totalPixels}
              </p>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Link href={`/profile/${nft.contributors[0]}`} passHref>
                <Button variant="outline">View Artist</Button>
              </Link>
              {/* Add a link to view NFT details or external explorer */}
            </CardFooter>
          </Card>
        ))}
        {nfts.length === 0 && (
          <p className="text-center text-gray-600 col-span-full">No NFTs minted yet.</p>
        )}
      </div>
    </main>
  );
}
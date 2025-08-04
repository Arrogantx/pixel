"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link"; // Import Link
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAccount } from "wagmi";
import { formatEther } from "viem";

// Dummy data for demonstration
interface UserProfile {
  arenaId: string;
  arenaHandle: string;
  arenaRank: number;
  pixelsPainted: number;
  avaxSpent: number;
  nftsOwned: number[]; // Array of NFT IDs
  tipsReceived: number;
  bio: string;
  avatarUrl: string;
}

const dummyUserProfile: Record<string, UserProfile> = {
  "arena_user_1": {
    arenaId: "arena_user_1",
    arenaHandle: "@ArtistOne",
    arenaRank: 5,
    pixelsPainted: 1200,
    avaxSpent: 0.05,
    nftsOwned: [1, 3],
    tipsReceived: 100,
    bio: "Passionate pixel artist and blockchain enthusiast. Love contributing to the digital canvas!",
    avatarUrl: "https://github.com/shadcn.png",
  },
  "0xabc...123": { // Example for a wallet address as ID
    arenaId: "0xabc...123",
    arenaHandle: "@CryptoPainter",
    arenaRank: 3,
    pixelsPainted: 800,
    avaxSpent: 0.03,
    nftsOwned: [2],
    tipsReceived: 50,
    bio: "Exploring the intersection of art and decentralized finance.",
    avatarUrl: "https://github.com/shadcn.png",
  },
};

export default function ProfilePage() {
  const params = useParams();
  const { id } = params;
  const { address } = useAccount();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    // In a real application, fetch user profile data from Supabase or The Arena protocol
    const profile = dummyUserProfile[id as string] || dummyUserProfile[address as string] || null;
    setUserProfile(profile);
  }, [id, address]);

  if (!userProfile) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <p className="text-gray-500">Loading profile or profile not found...</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-24 bg-gray-50">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-8">
        <div className="flex items-center space-x-6 mb-8">
          <Avatar className="w-24 h-24">
            <AvatarImage src={userProfile.avatarUrl} alt={userProfile.arenaHandle} />
            <AvatarFallback>{userProfile.arenaHandle.substring(1, 3).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">{userProfile.arenaHandle}</h1>
            <p className="text-lg text-gray-600">Arena ID: {userProfile.arenaId}</p>
            <p className="text-md text-gray-700">Rank: {userProfile.arenaRank}</p>
          </div>
        </div>

        <p className="text-gray-800 mb-8">{userProfile.bio}</p>

        <Separator className="my-8" />

        <Tabs defaultValue="contributions" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="contributions">Contributions</TabsTrigger>
            <TabsTrigger value="nfts">NFTs Owned</TabsTrigger>
            <TabsTrigger value="tips">Tips</TabsTrigger>
          </TabsList>
          <TabsContent value="contributions" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Contribution Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Metric</TableHead>
                      <TableHead>Value</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Pixels Painted</TableCell>
                      <TableCell>{userProfile.pixelsPainted}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>AVAX Spent</TableCell>
                      <TableCell>{formatEther(BigInt(userProfile.avaxSpent * 1e18))} AVAX</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="nfts" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>NFTs Owned</CardTitle>
              </CardHeader>
              <CardContent>
                {userProfile.nftsOwned.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {userProfile.nftsOwned.map((nftId) => (
                      <Card key={nftId}>
                        <CardContent className="p-4">
                          <p className="font-semibold">NFT #{nftId}</p>
                          {/* Placeholder for NFT image/details */}
                          <div className="w-full h-32 bg-gray-200 flex items-center justify-center mt-2 rounded-md">
                            <p className="text-sm text-gray-500">NFT Image</p>
                          </div>
                          <Link href={`/gallery`} passHref>
                            <Button variant="link" className="mt-2 p-0 h-auto">View in Gallery</Button>
                          </Link>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600">No NFTs owned yet.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="tips" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Tips Received</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg">Total Tips: {userProfile.tipsReceived} $ARENA</p>
                {/* More detailed tip history could go here */}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
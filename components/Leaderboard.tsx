"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface LeaderboardEntry {
  arenaId: string;
  pixelsPainted: number;
  avaxSpent: number;
  rankWeightedContribution: number;
  tipsReceived: number;
}

interface LeaderboardProps {
  title: string;
  description: string;
  data: LeaderboardEntry[];
}

const Leaderboard: React.FC<LeaderboardProps> = ({ title, description, data }) => {
  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableCaption>A list of top ArenaPaint contributors.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Arena ID</TableHead>
              <TableHead>Pixels Painted</TableHead>
              <TableHead>AVAX Spent</TableHead>
              <TableHead>Rank-Weighted Contribution</TableHead>
              <TableHead>Tips Received ($ARENA)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((entry, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{entry.arenaId}</TableCell>
                <TableCell>{entry.pixelsPainted}</TableCell>
                <TableCell>{entry.avaxSpent}</TableCell>
                <TableCell>{entry.rankWeightedContribution}</TableCell>
                <TableCell>{entry.tipsReceived}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default Leaderboard;
"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAccount } from "wagmi";

interface ArenaEvent {
  id: number;
  type: "pixel_painted" | "nft_minted" | "canvas_locked" | "tipped";
  timestamp: string;
  message: string;
  details?: any; // Flexible for event-specific data
}

// Dummy data for demonstration
const dummyArenaEvents: ArenaEvent[] = [
  {
    id: 1,
    type: "pixel_painted",
    timestamp: "2025-07-22T10:00:00Z",
    message: "Artist @PixelPusher painted a pixel on Canvas #103.",
    details: { canvasId: 103, x: 15, y: 20, color: "#FF0000", artist: "@PixelPusher" },
  },
  {
    id: 2,
    type: "nft_minted",
    timestamp: "2025-07-22T11:30:00Z",
    message: "Canvas #102 NFT was minted by @NFTCreator.",
    details: { canvasId: 102, minter: "@NFTCreator", tokenId: 5 },
  },
  {
    id: 3,
    type: "canvas_locked",
    timestamp: "2025-07-22T09:00:00Z",
    message: "Canvas #103 has been locked for minting.",
    details: { canvasId: 103 },
  },
  {
    id: 4,
    type: "tipped",
    timestamp: "2025-07-22T12:15:00Z",
    message: "@FanSupporter tipped @ArtistOne 5 $ARENA tokens.",
    details: { from: "@FanSupporter", to: "@ArtistOne", amount: 5, token: "$ARENA" },
  },
];

export default function ArenaFeedPage() {
  const { isConnected } = useAccount();
  const [events, setEvents] = useState<ArenaEvent[]>([]);

  useEffect(() => {
    // In a real application, fetch events from The Arena protocol or a dedicated API/WebSocket
    setEvents(dummyArenaEvents.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
  }, []);

  const getEventIcon = (type: ArenaEvent["type"]) => {
    switch (type) {
      case "pixel_painted": return "🎨";
      case "nft_minted": return "🖼️";
      case "canvas_locked": return "🔒";
      case "tipped": return "💸";
      default: return "✨";
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-24 bg-gray-50">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">The Arena Social Feed</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Stay updated with real-time events from ArenaPaint and The Arena protocol.
        </p>
      </div>

      <div className="w-full max-w-3xl bg-white shadow-lg rounded-lg p-8">
        {isConnected ? (
          events.length > 0 ? (
            <div className="space-y-6">
              {events.map((event) => (
                <Card key={event.id}>
                  <CardHeader className="flex flex-row items-center space-x-4">
                    <div className="text-3xl">{getEventIcon(event.type)}</div>
                    <div>
                      <CardTitle>{event.message}</CardTitle>
                      <CardDescription>{new Date(event.timestamp).toLocaleString()}</CardDescription>
                    </div>
                  </CardHeader>
                  {event.details && (
                    <CardContent className="text-sm text-gray-600">
                      <pre className="bg-gray-100 p-2 rounded-md overflow-auto">
                        {JSON.stringify(event.details, null, 2)}
                      </pre>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600">No recent Arena events.</p>
          )
        ) : (
          <p className="text-center text-red-600 font-semibold">
            Connect your wallet to view the Arena social feed.
          </p>
        )}
      </div>
    </main>
  );
}
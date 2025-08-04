"use client";

import React, { useState } from "react";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther } from "viem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ARENA_CANVAS_MANAGER_ADDRESS, ARENA_CANVAS_MANAGER_ABI } from "../../constants/contracts";

export default function AdminPage() {
  const { address, isConnected } = useAccount();
  const [canvasWidth, setCanvasWidth] = useState("32");
  const [canvasHeight, setCanvasHeight] = useState("32");
  const [pixelCost, setPixelCost] = useState("0.00001");
  const [canvasToEnd, setCanvasToEnd] = useState("");

  const { data: startCanvasHash, writeContract: startCanvas } = useWriteContract();
  const { isLoading: isStartingCanvas, isSuccess: isCanvasStarted } =
    useWaitForTransactionReceipt({ hash: startCanvasHash });

  const { data: endCanvasHash, writeContract: endCanvas } = useWriteContract();
  const { isLoading: isEndingCanvas, isSuccess: isCanvasEnded } =
    useWaitForTransactionReceipt({ hash: endCanvasHash });

  const handleStartCanvas = async () => {
    if (!address) {
      console.log("Connect wallet to start canvas.");
      return;
    }
    try {
      await startCanvas({
        address: ARENA_CANVAS_MANAGER_ADDRESS,
        abi: ARENA_CANVAS_MANAGER_ABI,
        functionName: 'startCanvas',
        args: [BigInt(canvasWidth), BigInt(canvasHeight), parseEther(pixelCost)],
      });
    } catch (error) {
      console.error("Error starting canvas:", error);
    }
  };

  const handleEndCanvas = async () => {
    if (!address) {
      console.log("Connect wallet to end canvas.");
      return;
    }
    try {
      await endCanvas({
        address: ARENA_CANVAS_MANAGER_ADDRESS,
        abi: ARENA_CANVAS_MANAGER_ABI,
        functionName: 'endCanvas',
        args: [BigInt(canvasToEnd)],
      });
    } catch (error) {
      console.error("Error ending canvas:", error);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-24 bg-gray-50">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Admin Panel</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Manage canvases and moderation tools for ArenaPaint.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle>Start New Canvas</CardTitle>
            <CardDescription>Configure and launch a new collaborative canvas.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="canvasWidth" className="text-right">
                Width
              </Label>
              <Input
                id="canvasWidth"
                type="number"
                value={canvasWidth}
                onChange={(e) => setCanvasWidth(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="canvasHeight" className="text-right">
                Height
              </Label>
              <Input
                id="canvasHeight"
                type="number"
                value={canvasHeight}
                onChange={(e) => setCanvasHeight(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="pixelCost" className="text-right">
                Pixel Cost (AVAX)
              </Label>
              <Input
                id="pixelCost"
                type="number"
                step="0.000001"
                value={pixelCost}
                onChange={(e) => setPixelCost(e.target.value)}
                className="col-span-3"
              />
            </div>
            <Button
              onClick={handleStartCanvas}
              disabled={!isConnected || isStartingCanvas}
            >
              {isStartingCanvas ? "Starting Canvas..." : "Start Canvas"}
            </Button>
            {isCanvasStarted && <p className="text-green-500 text-sm mt-2">Canvas started! Hash: {startCanvasHash}</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>End Current Canvas</CardTitle>
            <CardDescription>Lock a canvas for NFT minting.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="canvasToEnd" className="text-right">
                Canvas ID
              </Label>
              <Input
                id="canvasToEnd"
                type="number"
                value={canvasToEnd}
                onChange={(e) => setCanvasToEnd(e.target.value)}
                className="col-span-3"
              />
            </div>
            <Button
              onClick={handleEndCanvas}
              disabled={!isConnected || isEndingCanvas || !canvasToEnd}
            >
              {isEndingCanvas ? "Ending Canvas..." : "End Canvas"}
            </Button>
            {isCanvasEnded && <p className="text-green-500 text-sm mt-2">Canvas ended! Hash: {endCanvasHash}</p>}
          </CardContent>
        </Card>
      </div>

      {/* Placeholder for other moderation tools */}
      <div className="mt-12 w-full max-w-4xl">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Other Moderation Tools</h2>
        <Card>
          <CardContent className="p-6">
            <p className="text-gray-700">
              Additional moderation features like user banning, content review, etc., will be implemented here.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
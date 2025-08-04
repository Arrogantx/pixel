"use client";

import { useEffect } from "react";
import { useAccount } from "wagmi";
import { toast } from "sonner";

import Canvas from "../components/Canvas";

export default function Home() {
  const { isConnected } = useAccount();

  useEffect(() => {
    if (isConnected) {
      toast.success("Wallet Connected!", {
        description: "You can now start painting by selecting pixels on the canvas.",
        duration: 3000,
      });
    }
  }, [isConnected]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 md:p-24 bg-gray-50">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">ArenaPaint Canvas</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Collaboratively paint a daily canvas and earn rewards on the Avalanche C-Chain!
          Each pixel costs 0.00001 AVAX.
        </p>
      </div>

      <div className="relative">
        <Canvas width={32} height={32} pixelSize={16} />
      </div>

      <div className="mt-12 text-center">
        {!isConnected && (
          <p className="text-lg text-red-600 font-semibold">
            Connect your wallet to start painting!
          </p>
        )}
      </div>
    </main>
  );
}
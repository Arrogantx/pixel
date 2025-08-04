"use client";

import React from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ArenaConnectModalProps {
  children: React.ReactNode;
}

const ArenaConnectModal: React.FC<ArenaConnectModalProps> = ({ children }) => {
  const { isConnected, address } = useAccount();

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Connect to ArenaPaint</DialogTitle>
          <DialogDescription>
            Connect your wallet and verify your Arena ID to start painting.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex items-center justify-center">
            <ConnectButton />
          </div>
          {isConnected && address && (
            <div className="text-center">
              <p>Connected as: {address}</p>
              {/* Placeholder for Arena ID verification */}
              <Button className="mt-4">Verify Arena ID</Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ArenaConnectModal;
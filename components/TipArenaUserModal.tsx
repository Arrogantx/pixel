"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface TipArenaUserModalProps {
  children: React.ReactNode;
}

const TipArenaUserModal: React.FC<TipArenaUserModalProps> = ({ children }) => {
  const [arenaId, setArenaId] = useState("");
  const [amount, setAmount] = useState("");

  const handleTip = () => {
    console.log(`Tipping ${amount} $ARENA to ${arenaId}`);
    // Implement actual tipping logic here using wagmi/ethers.js
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Tip Arena User</DialogTitle>
          <DialogDescription>
            Send $ARENA tokens to your favorite artist.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="arenaId" className="text-right">
              Arena ID
            </Label>
            <Input
              id="arenaId"
              value={arenaId}
              onChange={(e) => setArenaId(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="amount" className="text-right">
              Amount ($ARENA)
            </Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="col-span-3"
            />
          </div>
        </div>
        <Button onClick={handleTip}>Tip</Button>
      </DialogContent>
    </Dialog>
  );
};

export default TipArenaUserModal;
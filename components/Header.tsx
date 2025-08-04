"use client";

import React from "react";
import Link from "next/link";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Button } from "@/components/ui/button";
import ArenaConnectModal from "./ArenaConnectModal";

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 border-b border-gray-200">
      <Link href="/" className="text-2xl font-bold text-blue-600">
        ArenaPaint
      </Link>
      <nav className="flex items-center space-x-4">
        <Link href="/gallery" className="text-gray-700 hover:text-blue-600">
          Gallery
        </Link>
        <Link href="/leaderboard" className="text-gray-700 hover:text-blue-600">
          Leaderboard
        </Link>
        <Link href="/claim" className="text-gray-700 hover:text-blue-600">
          Claim
        </Link>
        <Link href="/admin" className="text-gray-700 hover:text-blue-600">
          Admin
        </Link>
        <Link href="/arena" className="text-gray-700 hover:text-blue-600">
          Arena Feed
        </Link>
        <ConnectButton />
      </nav>
    </header>
  );
};

export default Header;
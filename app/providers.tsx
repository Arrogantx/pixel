"use client";

import * as React from "react";
import {
  RainbowKitProvider,
  getDefaultWallets,
  getDefaultConfig,
} from "@rainbow-me/rainbowkit";
import {
  argentWallet,
  trustWallet,
  ledgerWallet,
} from "@rainbow-me/rainbowkit/wallets";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { avalanche, avalancheFuji } from "wagmi/chains";

const config = getDefaultConfig({
  appName: "ArenaPaint",
  projectId: "a734d3fd0bae4d4957c1ce7a4bdb32a9",
  wallets: [
    ...getDefaultWallets().wallets, // This already returns an array of wallet groups
    // argentWallet, // These are already included in getDefaultWallets()
    // trustWallet,
    // ledgerWallet,
  ],
  chains: [
    avalanche,
    avalancheFuji,
  ],
  ssr: true,
});

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>{children}</RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
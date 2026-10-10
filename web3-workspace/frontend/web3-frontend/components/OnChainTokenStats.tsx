"use client";

import { useEffect, useState } from "react";
import { formatEther } from "viem";
import { publicClient } from "@/lib/viemClient";
import {
  PROTOCOL_TOKEN_ADDRESS,
  PROTOCOL_TOKEN_ABI,
} from "../constants/contracts";

interface TokenMetrics {
  name: string;
  symbol: string;
  totalSupply: string;
  maxSupply: string;
}

export function OnChainTokenStats() {
  const [metrics, setMetrics] = useState<TokenMetrics | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOnChainData() {
      try {
        setIsLoading(true);
        setError(null);

        const [name, symbol, totalSupply, maxSupply] = await Promise.all([
          publicClient.readContract({
            address: PROTOCOL_TOKEN_ADDRESS,
            abi: PROTOCOL_TOKEN_ABI,
            functionName: "name",
          }),
          publicClient.readContract({
            address: PROTOCOL_TOKEN_ADDRESS,
            abi: PROTOCOL_TOKEN_ABI,
            functionName: "symbol",
          }),
          publicClient.readContract({
            address: PROTOCOL_TOKEN_ADDRESS,
            abi: PROTOCOL_TOKEN_ABI,
            functionName: "totalSupply",
          }),
          publicClient.readContract({
            address: PROTOCOL_TOKEN_ADDRESS,
            abi: PROTOCOL_TOKEN_ABI,
            functionName: "maxSupply",
          }),
        ]);

        setMetrics({
          name,
          symbol,
          totalSupply: formatEther(totalSupply),
          maxSupply: formatEther(maxSupply),
        });
      } catch (err: unknown) {
        setError(
          err instanceof Error ? err.message : "Gagal membaca data on-chain",
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchOnChainData();
  }, []);

  if (isLoading)
    return (
      <div className="animate-pulse p-4 bg-gray-800 rounded-lg text-white">
        Memuat metrik on-chain dari Sepolia...
      </div>
    );
  if (error)
    return (
      <div className="p-4 bg-red-900/50 text-red-200 rounded-lg">
        Error: {error}
      </div>
    );
  if (!metrics) return null;

  return (
    <div className="p-6 bg-gray-900 border border-gray-800 rounded-xl text-white">
      <h2 className="text-xl font-bold mb-4">
        {metrics.name} ({metrics.symbol})
      </h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-400">Total Pasokan Beredar</p>
          <p className="text-lg font-semibold">
            {metrics.totalSupply} {metrics.symbol}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Batas Suplai Maksimum</p>
          <p className="text-lg font-semibold">
            {metrics.maxSupply} {metrics.symbol}
          </p>
        </div>
      </div>
    </div>
  );
}

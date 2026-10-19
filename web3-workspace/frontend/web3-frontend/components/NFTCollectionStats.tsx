"use client";

import { useState, useEffect } from "react";
import {
  WEB3_DEVELOPER_NFT_ADDRESS,
  WEB3_DEVELOPER_NFT_ABI,
} from "@/constants/contracts";
import { publicClient } from "@/lib/viemClient";

interface NFTMetrics {
  name: string;
  totalSupply: number;
}

export function NFTCollectionStats() {
  const [metrics, setMetrics] = useState<NFTMetrics | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOnChainData() {
      try {
        setIsLoading(true);
        setError(null);

        const [name, totalSupply] = await Promise.all([
          publicClient.readContract({
            address: WEB3_DEVELOPER_NFT_ADDRESS,
            abi: WEB3_DEVELOPER_NFT_ABI,
            functionName: "name",
          }),
          publicClient.readContract({
            address: WEB3_DEVELOPER_NFT_ADDRESS,
            abi: WEB3_DEVELOPER_NFT_ABI,
            functionName: "totalSupply",
          }),
        ]);

        setMetrics({
          name,
          totalSupply: Number(totalSupply),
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
      <small>Koleksi Terverifikasi di Sepolia Testnet</small>
      <h2 className="text-xl font-bold mb-4">{metrics.name}</h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-400">Total Pasokan Beredar</p>
          <p className="text-lg font-semibold">{metrics.totalSupply}</p>
        </div>
      </div>
    </div>
  );
}

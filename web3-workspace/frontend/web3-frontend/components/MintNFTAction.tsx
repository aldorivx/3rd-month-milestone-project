"use client";

import { useState } from "react";
import { parseEther, createWalletClient, custom } from "viem";
import "viem/window";
import { sepolia } from "viem/chains";
import { publicClient } from "@/lib/viemClient";
import {
  WEB3_DEVELOPER_NFT_ADDRESS,
  WEB3_DEVELOPER_NFT_ABI,
} from "@/constants/contracts";

export function MintNFTAction() {
  const [account, setAccount] = useState<string | null>(null);
  const [status, setStatus] = useState<string>("idle");
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function connectWallet() {
    if (typeof window === "undefined" || !window.ethereum) {
      setErrorMessage(
        "MetaMask tidak terdeteksi. Silakan pasang ekstensi dompet.",
      );
      return;
    }

    try {
      const walletClient = createWalletClient({
        chain: sepolia,
        transport: custom(window.ethereum),
      });
      const [connectedAccount] = await walletClient.requestAddresses();
      setAccount(connectedAccount);
      setErrorMessage(null);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : "Gagal menghubungkan dompet",
      );
    }
  }

  async function handleMintNFT() {
    if (!account || !window.ethereum) return;

    try {
      setStatus("simulating");
      setErrorMessage(null);
      setTxHash(null);

      const walletClient = createWalletClient({
        chain: sepolia,
        transport: custom(window.ethereum),
      });

      const { request } = await publicClient.simulateContract({
        account: account as `0x${string}`,
        address: WEB3_DEVELOPER_NFT_ADDRESS,
        abi: WEB3_DEVELOPER_NFT_ABI,
        functionName: "mintNFT",
        value: parseEther("0.05"),
      });

      setStatus("signing");
      const hash = await walletClient.writeContract(request);
      setTxHash(hash);

      setStatus("mining");
      const receipt = await publicClient.waitForTransactionReceipt({ hash });

      if (receipt.status == "success") {
        setStatus("success");
      } else {
        throw new Error("Transaksi gagal dieksekusi di blockchain.");
      }
    } catch (err: any) {
      setStatus("idle");
      if (err.code == 4001) {
        setErrorMessage("Transaksi dibatalkan oleh pengguna di MetaMask.");
      } else {
        setErrorMessage(
          err.message || "Terjadi kesalahan saat memproses transaksi.",
        );
      }
    }
  }

  return (
    <div className="p-6 bg-gray-900 border border-gray-800 rounded-xl text-white mt-6">
      <h3 className="text-xl font-bold mb-2">
        Klaim Sertifikat On-Chain (NFT)
      </h3>
      <p className="text-sm text-gray-400 mb-4">
        Biaya pencetakan resmi: 0.05 Sepolia ETH
      </p>

      {!account ? (
        <button
          onClick={connectWallet}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 font-medium rounded-lg transition"
        >
          Hubungkan MetaMask
        </button>
      ) : (
        <div>
          <p className="text-xs text-gray-400 mb-4 font-mono">
            Terhubung: {account.slice(0, 6)}...{account.slice(-4)}
          </p>
          <button
            onClick={handleMintNFT}
            disabled={
              status === "simulating" ||
              status === "signing" ||
              status === "mining"
            }
            className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-700 font-medium rounded-lg transition"
          >
            {status === "simulating" && "Memvalidasi..."}
            {status === "signing" && "Menunggu Konfirmasi Dompet..."}
            {status === "mining" && "Memproses di Blockchain..."}
            {status === "idle" && "Mint NFT Sekarang"}
            {status === "success" && "Mint Selesai!"}
          </button>
        </div>
      )}

      {errorMessage && (
        <p className="mt-4 text-sm text-red-400">{errorMessage}</p>
      )}

      {txHash && (
        <div className="mt-4 p-3 bg-gray-800 rounded-lg text-xs">
          <p className="text-gray-300">Transaction Hash:</p>
          <a
            href={`https://sepolia.etherscan.io/tx/${txHash}`}
            target="_blank"
            rel="noreferrer"
            className="text-blue-400 hover:underline break-all font-mono"
          >
            {txHash} (Lihat di Sepolia Etherscan)
          </a>
        </div>
      )}
    </div>
  );
}

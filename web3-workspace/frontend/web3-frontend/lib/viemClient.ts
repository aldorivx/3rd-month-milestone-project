import { createPublicClient, http } from "viem";
import { sepolia } from "viem/chains";

export const publicClient = createPublicClient({
  chain: sepolia,
  transport: http(
    "https://sepolia.infura.io/v3/9cb56b07727c4937bbede323af49a23b",
  ),
});

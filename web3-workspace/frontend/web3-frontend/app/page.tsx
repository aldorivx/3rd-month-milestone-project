import { OnChainTokenStats } from "@/components/OnChainTokenStats";
import { NFTCollectionStats } from "@/components/NFTCollectionStats";
import { MintNFTAction } from "@/components/MintNFTAction";

export default function Home() {
  return (
    <div className="grid gap-4">
      <OnChainTokenStats />
      <NFTCollectionStats />
      <MintNFTAction />
    </div>
  );
}

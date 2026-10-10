import Image from "next/image";
import { OnChainTokenStats } from "@/components/OnChainTokenStats";

export default function Home() {
  return (
    <div>
      <OnChainTokenStats />
    </div>
  );
}

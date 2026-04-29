import { EWalletAssetAccent } from "@/api/rest/wallet/types"

export const WALLET_ASSET_ACCENT_CLASSES: Record<EWalletAssetAccent, string> = {
  [EWalletAssetAccent.ORANGE]: "bg-main-1 text-main-4",
  [EWalletAssetAccent.GREEN]: "bg-main-8 text-main-11",
  [EWalletAssetAccent.BLUE]: "bg-[#627EEA] text-main-4",
  [EWalletAssetAccent.PURPLE]: "bg-[#9945FF] text-main-4",
  [EWalletAssetAccent.YELLOW]: "bg-main-10 text-main-11",
}

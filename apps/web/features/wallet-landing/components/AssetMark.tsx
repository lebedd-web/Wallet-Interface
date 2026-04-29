import type { TWalletAsset } from "@/api/rest/wallet/types"

import { WALLET_ASSET_ACCENT_CLASSES } from "../constants/asset-accent"

type TAssetMarkProps = {
  asset: TWalletAsset
  size?: "small" | "medium"
}

export const AssetMark = ({
  asset,
  size = "medium",
}: TAssetMarkProps): React.JSX.Element => (
  <span
    className={`flex shrink-0 items-center justify-center rounded-full font-f14 ${
      size === "small" ? "size-7" : "size-10"
    } ${WALLET_ASSET_ACCENT_CLASSES[asset.accent]}`}
  >
    {asset.symbol.slice(0, 1)}
  </span>
)

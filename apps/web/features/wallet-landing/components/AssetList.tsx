import type { TWalletAsset } from "@/api/rest/wallet/types"

import { formatAmount, formatUsd, maskBalance } from "../utils/format"
import { AssetMark } from "./AssetMark"

type TAssetListProps = {
  title: string
  assets: TWalletAsset[]
  hideBalances: boolean
}

export const AssetList = ({
  title,
  assets,
  hideBalances,
}: TAssetListProps): React.JSX.Element => (
  <section className="flex flex-col gap-3">
    <h3 className="font-f5 text-main-4">{title}</h3>
    <div className="flex flex-col divide-y divide-base-4 overflow-hidden rounded-lg border border-base-4 bg-base-1">
      {assets.map((asset) => {
        const valueUsd = Number(asset.balance) * Number(asset.priceUsd)
        const isPositive = !asset.change24hPercent.startsWith("-")

        return (
          <article
            key={asset.id}
            className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 px-4 py-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <AssetMark asset={asset} size="small" />
              <div className="min-w-0">
                <p className="truncate font-f12 text-main-4">{asset.symbol}</p>
                <p className="truncate font-f14 text-main-6">{asset.name}</p>
              </div>
            </div>

            <div className="text-right">
              <p className="font-f12 text-main-4">
                {hideBalances ? maskBalance(asset.balance) : formatAmount(asset.balance)}{" "}
                {asset.symbol}
              </p>
              <p className="font-f14 text-main-6">
                {hideBalances ? "****" : formatUsd(valueUsd)}
                <span className={isPositive ? "text-main-8" : "text-main-9"}>
                  {" "}
                  {asset.change24hPercent}%
                </span>
              </p>
            </div>
          </article>
        )
      })}
    </div>
  </section>
)

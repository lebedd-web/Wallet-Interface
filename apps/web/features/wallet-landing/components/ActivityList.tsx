import {
  EWalletActivityStatus,
  EWalletActivityType,
  type TWalletActivityItem,
  type TWalletAsset,
} from "@/api/rest/wallet/types"

import { CheckIcon } from "@/components/icons/CheckIcon"
import { ErrorIcon } from "@/components/icons/ErrorIcon"
import { HistoryIcon } from "@/components/icons/HistoryIcon"
import { SpinnerIcon } from "@/components/icons/SpinnerIcon"

import { formatActivityDate, formatAmount, formatUsd } from "../utils/format"

type TActivityListProps = {
  title: string
  description: string
  empty: string
  activity: TWalletActivityItem[]
  assets: TWalletAsset[]
  typeLabels: Record<EWalletActivityType, string>
  statusLabels: Record<EWalletActivityStatus, string>
}

export const ActivityList = ({
  title,
  description,
  empty,
  activity,
  assets,
  typeLabels,
  statusLabels,
}: TActivityListProps): React.JSX.Element => {
  const assetById = new Map(assets.map((asset) => [asset.id, asset]))

  return (
    <section className="flex flex-col gap-4 rounded-lg border border-base-4 bg-base-2 p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-base-4 text-main-1">
          <HistoryIcon className="size-5" />
        </span>
        <div className="flex flex-col gap-1">
          <h2 className="font-f5 text-main-4">{title}</h2>
          <p className="font-f13 text-main-5">{description}</p>
        </div>
      </div>

      {activity.length === 0 ? (
        <p className="rounded-sm border border-dashed border-base-4 px-4 py-6 text-center font-f13 text-main-6">
          {empty}
        </p>
      ) : (
        <div className="flex flex-col divide-y divide-base-4">
          {activity.map((item) => {
            const asset = assetById.get(item.assetId)
            const isCompleted = item.status === EWalletActivityStatus.COMPLETED
            const isFailed = item.status === EWalletActivityStatus.FAILED
            const StatusIcon = isCompleted
              ? CheckIcon
              : isFailed
                ? ErrorIcon
                : SpinnerIcon

            return (
              <article
                key={item.id}
                className="grid gap-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[1fr_auto] sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-f12 text-main-4">{item.title}</span>
                    <span className="rounded-xs bg-base-4 px-2 py-1 font-f14 text-main-6">
                      {typeLabels[item.type]}
                    </span>
                  </div>
                  <p className="font-f13 text-main-5">
                    {formatAmount(item.amount)} {asset?.symbol} ·{" "}
                    {formatUsd(item.valueUsd)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span
                    className={`inline-flex items-center gap-1.5 font-f13 ${
                      isCompleted
                        ? "text-main-8"
                        : isFailed
                          ? "text-main-9"
                          : "text-main-10"
                    }`}
                  >
                    <StatusIcon
                      className={`size-4 ${item.status === EWalletActivityStatus.PENDING ? "animate-spin" : ""}`}
                    />
                    {statusLabels[item.status]}
                  </span>
                  <span className="font-f14 text-main-6">
                    {formatActivityDate(item.createdAt)}
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}

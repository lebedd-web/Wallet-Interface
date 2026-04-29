"use client"

import { useEffect, useState } from "react"
import { apiWallet } from "@/api/rest/wallet"
import { walletSecurityItems } from "@/api/rest/wallet/security-items"
import {
  EWalletActivityStatus,
  EWalletActivityType,
  EWalletNetworkId,
  type TWalletActivityItem,
  type TWalletOverviewRes,
} from "@/api/rest/wallet/types"
import { handleRestErrors } from "@/features/errors"
import { useTranslations } from "next-intl"

import { SpinnerIcon } from "@/components/icons/SpinnerIcon"

import { ActivityList } from "./components/ActivityList"
import { ReceiveDialog } from "./components/ReceiveDialog"
import { SecurityPanel } from "./components/SecurityPanel"
import { SendDialog } from "./components/SendDialog"
import { WalletPreview } from "./components/WalletPreview"
import { formatUsd, maskAddress } from "./utils/format"

const metricValueEmpty = "\u00A0"

const LoadingState = (): React.JSX.Element => (
  <div className="flex h-full min-h-[520px] items-center justify-center rounded-lg border border-base-4 bg-base-2">
    <SpinnerIcon className="size-8 animate-spin text-main-1" />
  </div>
)

type TMetricPillProps = {
  label: string
  value: string
}

const MetricPill = ({ label, value }: TMetricPillProps): React.JSX.Element => (
  <div className="flex min-h-16 flex-col justify-center gap-1 rounded-lg border border-base-4 bg-base-2 px-4 py-3">
    <span className="font-f14 text-main-6">{label}</span>
    <span className="font-f7 text-main-4">{value}</span>
  </div>
)

export const WalletLanding = (): React.JSX.Element => {
  const t = useTranslations("walletLanding")
  const [overview, setOverview] = useState<TWalletOverviewRes | null>(null)
  const [activity, setActivity] = useState<TWalletActivityItem[]>([])
  const [selectedNetworkId, setSelectedNetworkId] = useState<EWalletNetworkId>(
    EWalletNetworkId.ARBITRUM,
  )
  const [hideBalances, setHideBalances] = useState(false)
  const [isLoading, setLoading] = useState(true)
  const [isSendOpen, setSendOpen] = useState(false)
  const [isReceiveOpen, setReceiveOpen] = useState(false)

  useEffect(() => {
    let isActive = true

    const loadData = async (): Promise<void> => {
      setLoading(true)

      try {
        const [overviewRes, activityRes] = await Promise.all([
          apiWallet.getOverview(),
          apiWallet.getActivity(),
        ])

        if (!isActive) return

        setOverview(overviewRes.data)
        setActivity(activityRes.data)
        setSelectedNetworkId(overviewRes.data.selectedNetworkId)
      } catch (e) {
        if (!isActive) return
        handleRestErrors({ e })
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    void loadData()

    return () => {
      isActive = false
    }
  }, [])

  const handleSent = (item: TWalletActivityItem): void => {
    setActivity((prev) => [item, ...prev].slice(0, 8))
  }

  const primaryNetwork = overview?.networks.find(
    (network) => network.id === selectedNetworkId,
  )
  const stableAsset = overview?.assets.find((asset) => asset.symbol === "USDC")
  const mainAsset = overview?.assets[0]
  const mainShare =
    overview && mainAsset
      ? Math.round(
          ((Number(mainAsset.balance) * Number(mainAsset.priceUsd)) /
            Number(overview.totalBalanceUsd)) *
            100,
        )
      : null

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 pb-12 pt-8 md:px-10 md:pb-16 md:pt-12 lg:px-14">
      <section className="grid gap-8 xl:grid-cols-[minmax(0,0.78fr)_minmax(620px,1fr)] xl:items-stretch">
        <div className="flex min-w-0 flex-col gap-6 xl:h-full">
          <div className="flex flex-col gap-6 xl:flex-1">
            <div className="flex max-w-[760px] flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-sm border border-base-4 bg-base-2 px-3 py-2 font-f12 text-main-5">
                  {t("hero.mockBadge")}
                </span>
                {primaryNetwork?.name && (
                  <span className="rounded-sm border border-base-4 bg-base-2 px-3 py-2 font-f12 text-main-5">
                    {primaryNetwork.name}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-3">
                <h1 className="max-w-[720px] font-f1 text-main-4">{t("hero.title")}</h1>
                <p className="max-w-[640px] font-f11 text-main-5">
                  {t("hero.description")}
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <MetricPill
                label={t("metrics.portfolio")}
                value={overview ? formatUsd(overview.totalBalanceUsd) : metricValueEmpty}
              />
              <MetricPill
                label={t("metrics.network")}
                value={primaryNetwork?.confirmationTime ?? metricValueEmpty}
              />
              <MetricPill
                label={t("metrics.stable")}
                value={
                  stableAsset
                    ? `${stableAsset.symbol} · ${formatUsd(stableAsset.priceUsd)}`
                    : metricValueEmpty
                }
              />
            </div>

            <div className="hidden flex-1 flex-col rounded-lg border border-base-4 bg-base-2 p-4 xl:flex">
              <div className="mb-3">
                <span className="font-f12 text-main-5">{t("insights.title")}</span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex h-10 items-center justify-between rounded-sm border border-base-4 bg-base-1 px-3">
                  <span className="font-f13 text-main-5">{t("insights.network")}</span>
                  <span className="font-f13 text-main-4">
                    {primaryNetwork
                      ? `${primaryNetwork.name} · ${primaryNetwork.confirmationTime}`
                      : metricValueEmpty}
                  </span>
                </div>
                <div className="flex h-10 items-center justify-between rounded-sm border border-base-4 bg-base-1 px-3">
                  <span className="font-f13 text-main-5">{t("insights.fee")}</span>
                  <span className="font-f13 text-main-4">
                    {primaryNetwork ? formatUsd(primaryNetwork.feeUsd) : metricValueEmpty}
                  </span>
                </div>
                <div className="flex h-10 items-center justify-between rounded-sm border border-base-4 bg-base-1 px-3">
                  <span className="font-f13 text-main-5">{t("insights.address")}</span>
                  <span className="font-f13 text-main-4">
                    {overview ? maskAddress(overview.address) : metricValueEmpty}
                  </span>
                </div>
                <div className="flex h-10 items-center justify-between rounded-sm border border-base-4 bg-base-1 px-3">
                  <span className="font-f13 text-main-5">{t("insights.assetCount")}</span>
                  <span className="font-f13 text-main-4">
                    {overview ? overview.assets.length : metricValueEmpty}
                  </span>
                </div>
                <div className="flex h-10 items-center justify-between rounded-sm border border-base-4 bg-base-1 px-3">
                  <span className="font-f13 text-main-5">{t("insights.topShare")}</span>
                  <span className="font-f13 text-main-4">
                    {mainShare !== null ? `${mainShare}%` : metricValueEmpty}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <SecurityPanel
            title={t("security.title")}
            description={t("security.description")}
            items={overview?.securityItems ?? walletSecurityItems}
          />
        </div>

        <div className="xl:sticky xl:top-[104px] xl:h-full">
          {isLoading || !overview ? (
            <LoadingState />
          ) : (
            <WalletPreview
              overview={overview}
              hideBalances={hideBalances}
              selectedNetworkId={selectedNetworkId}
              labels={{
                portfolio: t("preview.portfolio"),
                change24h: t("preview.change24h"),
                demoWallet: t("preview.demoWallet"),
                network: t("preview.network"),
                hideBalances: t("preview.hideBalances"),
                assets: t("preview.assets"),
                send: t("actions.send"),
                receive: t("actions.receive"),
                swap: t("actions.swap"),
                buy: t("actions.buy"),
              }}
              onHideBalancesChange={setHideBalances}
              onNetworkChange={setSelectedNetworkId}
              onSend={() => setSendOpen(true)}
              onReceive={() => setReceiveOpen(true)}
            />
          )}
        </div>
      </section>

      {overview ? (
        <ActivityList
          title={t("activity.title")}
          description={t("activity.description")}
          empty={t("activity.empty")}
          activity={activity}
          assets={overview.assets}
          typeLabels={{
            [EWalletActivityType.SEND]: t("activity.type.send"),
            [EWalletActivityType.RECEIVE]: t("activity.type.receive"),
            [EWalletActivityType.SWAP]: t("activity.type.swap"),
            [EWalletActivityType.BUY]: t("activity.type.buy"),
          }}
          statusLabels={{
            [EWalletActivityStatus.COMPLETED]: t("activity.status.completed"),
            [EWalletActivityStatus.PENDING]: t("activity.status.pending"),
            [EWalletActivityStatus.FAILED]: t("activity.status.failed"),
          }}
        />
      ) : null}

      {overview ? (
        <>
          <SendDialog
            open={isSendOpen}
            networkId={selectedNetworkId}
            assets={overview.assets}
            networks={overview.networks}
            onOpenChange={setSendOpen}
            onNetworkChange={setSelectedNetworkId}
            onSent={handleSent}
          />
          <ReceiveDialog
            open={isReceiveOpen}
            networkId={selectedNetworkId}
            networks={overview.networks}
            onOpenChange={setReceiveOpen}
            onNetworkChange={setSelectedNetworkId}
          />
        </>
      ) : null}
    </div>
  )
}

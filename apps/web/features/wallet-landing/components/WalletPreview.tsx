"use client"

import {
  EWalletNetworkId,
  type TWalletAsset,
  type TWalletNetwork,
  type TWalletOverviewRes,
} from "@/api/rest/wallet/types"

import { ButtonFilled } from "@/components/Button/ButtonFilled"
import { ButtonOutlined } from "@/components/Button/ButtonOutlined"
import { BuyCreditsIcon } from "@/components/icons/BuyCreditsIcon"
import { CopyIcon } from "@/components/icons/CopyIcon"
import { EyeClosedIcon } from "@/components/icons/EyeClosedIcon"
import { EyeOpenIcon } from "@/components/icons/EyeOpenIcon"
import { Select } from "@/components/Select"
import { Switch } from "@/components/Switch"

import { formatUsd, maskAddress, maskBalance } from "../utils/format"
import { AssetList } from "./AssetList"

type TWalletPreviewProps = {
  overview: TWalletOverviewRes
  hideBalances: boolean
  selectedNetworkId: EWalletNetworkId
  labels: {
    portfolio: string
    change24h: string
    demoWallet: string
    network: string
    hideBalances: string
    assets: string
    send: string
    receive: string
    swap: string
    buy: string
  }
  onHideBalancesChange: (value: boolean) => void
  onNetworkChange: (value: EWalletNetworkId) => void
  onSend: () => void
  onReceive: () => void
}

const getMainAsset = (assets: TWalletAsset[]): TWalletAsset => assets[0]!

export const WalletPreview = ({
  overview,
  hideBalances,
  selectedNetworkId,
  labels,
  onHideBalancesChange,
  onNetworkChange,
  onSend,
  onReceive,
}: TWalletPreviewProps): React.JSX.Element => {
  const mainAsset = getMainAsset(overview.assets)
  const balance = hideBalances
    ? maskBalance(formatUsd(overview.totalBalanceUsd))
    : formatUsd(overview.totalBalanceUsd)

  return (
    <section className="flex h-full flex-col gap-5 rounded-lg border border-base-4 bg-base-2 p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-f14 text-main-6">{labels.portfolio}</span>
          <h2 className="font-f1 text-main-4">{balance}</h2>
          <p className="font-f13 text-main-5">
            {labels.change24h}:{" "}
            <span className="text-main-8">
              +{formatUsd(overview.change24hUsd)} · {overview.change24hPercent}%
            </span>
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_240px]">
        <div className="rounded-lg border border-base-4 bg-base-1 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-f12 text-main-4">{labels.demoWallet}</p>
              <p className="truncate font-f14 text-main-6">
                {maskAddress(overview.address)}
              </p>
            </div>
            <CopyIcon className="size-5 shrink-0 text-main-1" />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-f12 text-main-5" htmlFor="wallet-network">
            {labels.network}
          </label>
          <Select
            value={selectedNetworkId}
            options={overview.networks.map((network: TWalletNetwork) => ({
              value: network.id,
              label: `${network.name} · ${network.confirmationTime}`,
            }))}
            onChange={(value) => onNetworkChange(value as EWalletNetworkId)}
            className="h-10 border-base-200 bg-base-4 py-0"
          />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <ButtonFilled type="button" size="medium" className="h-10" onClick={onSend}>
          {labels.send}
        </ButtonFilled>
        <ButtonOutlined type="button" size="medium" className="h-10" onClick={onReceive}>
          {labels.receive}
        </ButtonOutlined>
        <ButtonOutlined type="button" size="medium" className="h-10" disabled>
          {labels.swap}
        </ButtonOutlined>
        <ButtonOutlined type="button" size="medium" className="h-10" disabled>
          {labels.buy}
        </ButtonOutlined>
      </div>

      <div className="flex items-center justify-between gap-4 rounded-lg border border-base-4 bg-base-1 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-base-4 text-main-1">
            <BuyCreditsIcon className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-f12 text-main-4">{mainAsset.name}</p>
            <p className="truncate font-f14 text-main-6">
              {mainAsset.balance} {mainAsset.symbol}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {hideBalances ? (
            <EyeClosedIcon className="size-5 text-main-6" />
          ) : (
            <EyeOpenIcon className="size-5 text-main-6" />
          )}
          <Switch
            checked={hideBalances}
            onCheckedChange={onHideBalancesChange}
            aria-label={labels.hideBalances}
          />
        </div>
      </div>

      <AssetList
        title={labels.assets}
        assets={overview.assets}
        hideBalances={hideBalances}
      />
    </section>
  )
}

"use client"

import { useEffect, useState } from "react"
import { apiWallet } from "@/api/rest/wallet"
import type {
  EWalletAssetId,
  EWalletNetworkId,
  TWalletActivityItem,
  TWalletAsset,
  TWalletNetwork,
} from "@/api/rest/wallet/types"
import { handleRestErrors } from "@/features/errors"
import { useTranslations } from "next-intl"

import { toast } from "@library/ui/components/Toast"

import { ButtonFilled } from "@/components/Button/ButtonFilled"
import { ButtonOutlined } from "@/components/Button/ButtonOutlined"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/Dialog"
import { InputPrimary } from "@/components/inputs/InputPrimary"
import { Select } from "@/components/Select"

type TSendDialogProps = {
  open: boolean
  networkId: EWalletNetworkId
  assets: TWalletAsset[]
  networks: TWalletNetwork[]
  onOpenChange: (open: boolean) => void
  onNetworkChange: (networkId: EWalletNetworkId) => void
  onSent: (activity: TWalletActivityItem) => void
}

export const SendDialog = ({
  open,
  networkId,
  assets,
  networks,
  onOpenChange,
  onNetworkChange,
  onSent,
}: TSendDialogProps): React.JSX.Element => {
  const t = useTranslations("walletLanding.sendDialog")
  const [assetId, setAssetId] = useState<EWalletAssetId>(assets[0]!.id)
  const [address, setAddress] = useState("")
  const [amount, setAmount] = useState("")
  const [addressError, setAddressError] = useState("")
  const [amountError, setAmountError] = useState("")
  const [isSubmitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) return
    setAssetId(assets[0]!.id)
    setAddress("")
    setAmount("")
    setAddressError("")
    setAmountError("")
  }, [assets, open])

  const submit = async (): Promise<void> => {
    const amountValue = Number(amount)
    let hasError = false

    setAddressError("")
    setAmountError("")

    if (!address.trim()) {
      setAddressError(t("addressRequired"))
      hasError = true
    }

    if (!Number.isFinite(amountValue) || amountValue <= 0) {
      setAmountError(t("amountRequired"))
      hasError = true
    }

    if (hasError) {
      return
    }

    setSubmitting(true)

    try {
      const { data } = await apiWallet.send({
        networkId,
        assetId,
        address,
        amount,
      })

      onSent(data.activity)
      toast.success(t("success"), { id: "wallet-send-success" })
      onOpenChange(false)
    } catch (e) {
      handleRestErrors({ e })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        wrapperClassName="max-w-[520px] px-5 py-7 sm:px-6 sm:py-8"
      >
        <DialogHeader className="items-start gap-1 text-left">
          <DialogTitle className="pr-0 font-f2">{t("title")}</DialogTitle>
          <DialogDescription className="font-f11 text-main-5">
            {t("description")}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-5 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="font-f12 text-main-5" htmlFor="wallet-send-network">
                {t("network")}
              </label>
              <Select
                value={networkId}
                options={networks.map((network) => ({
                  value: network.id,
                  label: network.name,
                }))}
                onChange={(value) => onNetworkChange(value as EWalletNetworkId)}
                className="border-base-200 bg-base-4"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-f12 text-main-5" htmlFor="wallet-send-asset">
                {t("asset")}
              </label>
              <Select
                value={assetId}
                options={assets.map((asset) => ({
                  value: asset.id,
                  label: `${asset.symbol} · ${asset.name}`,
                }))}
                onChange={(value) => setAssetId(value as EWalletAssetId)}
                className="border-base-200 bg-base-4"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-f12 text-main-5" htmlFor="wallet-send-address">
              {t("address")}
            </label>
            <InputPrimary
              id="wallet-send-address"
              value={address}
              placeholder={t("addressPlaceholder")}
              onChange={(event) => {
                if (addressError) {
                  setAddressError("")
                }
                setAddress(event.target.value)
              }}
            />
            {addressError && <p className="font-f14 text-main-9">{addressError}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-f12 text-main-5" htmlFor="wallet-send-amount">
              {t("amount")}
            </label>
            <InputPrimary
              id="wallet-send-amount"
              value={amount}
              decimals={6}
              placeholder={t("amountPlaceholder")}
              onChange={(event) => {
                if (amountError) {
                  setAmountError("")
                }
                setAmount(event.target.value)
              }}
            />
            {amountError && <p className="font-f14 text-main-9">{amountError}</p>}
          </div>
        </div>

        <DialogFooter className="sm:grid sm:grid-cols-2">
          <ButtonOutlined
            type="button"
            size="big"
            className="w-full"
            onClick={() => onOpenChange(false)}
          >
            {t("cancel")}
          </ButtonOutlined>
          <ButtonFilled
            type="button"
            size="big"
            className="w-full"
            loading={isSubmitting}
            onClick={() => void submit()}
          >
            {t("confirm")}
          </ButtonFilled>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

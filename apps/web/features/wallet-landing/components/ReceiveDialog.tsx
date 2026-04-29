"use client"

import { useEffect, useState } from "react"
import { apiWallet } from "@/api/rest/wallet"
import type {
  EWalletNetworkId,
  TWalletNetwork,
  TWalletReceiveAddressRes,
} from "@/api/rest/wallet/types"
import { handleRestErrors } from "@/features/errors"
import { useCopyToClipboard } from "@/utils/use-copy-to-clipboard"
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
import { CopyIcon } from "@/components/icons/CopyIcon"
import { SpinnerIcon } from "@/components/icons/SpinnerIcon"
import { Select } from "@/components/Select"

type TReceiveDialogProps = {
  open: boolean
  networkId: EWalletNetworkId
  networks: TWalletNetwork[]
  onOpenChange: (open: boolean) => void
  onNetworkChange: (networkId: EWalletNetworkId) => void
}

export const ReceiveDialog = ({
  open,
  networkId,
  networks,
  onOpenChange,
  onNetworkChange,
}: TReceiveDialogProps): React.JSX.Element => {
  const t = useTranslations("walletLanding.receiveDialog")
  const [addressRes, setAddressRes] = useState<TWalletReceiveAddressRes | null>(null)
  const [isLoading, setLoading] = useState(false)
  const { copy } = useCopyToClipboard({
    onCopy: () => toast.success(t("copied"), { id: "wallet-address-copied" }),
  })

  useEffect(() => {
    let isActive = true

    if (!open)
      return () => {
        isActive = false
      }

    const loadAddress = async (): Promise<void> => {
      setLoading(true)

      try {
        const { data } = await apiWallet.getReceiveAddress({ networkId })
        if (!isActive) return
        setAddressRes(data)
      } catch (e) {
        if (!isActive) return
        handleRestErrors({ e })
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    void loadAddress()

    return () => {
      isActive = false
    }
  }, [networkId, open])

  const address = addressRes?.address ?? ""

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        wrapperClassName="max-w-[480px] px-5 py-7 sm:px-6 sm:py-8"
      >
        <DialogHeader className="items-start gap-1 text-left">
          <DialogTitle className="pr-0 font-f2">{t("title")}</DialogTitle>
          <DialogDescription className="font-f11 text-main-5">
            {t("description")}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-5 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="font-f12 text-main-5" htmlFor="wallet-receive-network">
              {t("network")}
            </label>
            <Select
              value={networkId}
              options={networks.map((network) => ({
                value: network.id,
                label: `${network.name} · ${network.confirmationTime}`,
              }))}
              onChange={(value) => onNetworkChange(value as EWalletNetworkId)}
              className="border-base-200 bg-base-4"
            />
          </div>

          <div className="flex min-h-28 flex-col justify-center gap-3 rounded-lg border border-base-4 bg-base-1 p-4">
            {isLoading ? (
              <div className="flex items-center gap-2 font-f13 text-main-5">
                <SpinnerIcon className="size-4 animate-spin" />
                <span>{t("loading")}</span>
              </div>
            ) : (
              <>
                <span className="font-f14 text-main-6">{t("address")}</span>
                <p className="break-all font-f12 text-main-4">{address}</p>
              </>
            )}
          </div>
        </div>

        <DialogFooter className="sm:grid sm:grid-cols-2">
          <ButtonOutlined
            type="button"
            size="big"
            className="w-full"
            onClick={() => onOpenChange(false)}
          >
            {t("close")}
          </ButtonOutlined>
          <ButtonFilled
            type="button"
            size="big"
            className="w-full"
            disabled={!address}
            startIcon={<CopyIcon />}
            onClick={() => copy(address)}
          >
            {t("copy")}
          </ButtonFilled>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

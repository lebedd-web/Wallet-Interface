import type { TWalletSecurityItem } from "./types"

export const walletSecurityItems: TWalletSecurityItem[] = [
  {
    id: "non-custodial",
    title: "Non-custodial",
    description: "Private keys never leave the user device.",
  },
  {
    id: "device-approval",
    title: "Device approval",
    description: "Sensitive actions require local confirmation.",
  },
  {
    id: "backup",
    title: "Encrypted backup",
    description: "Recovery data is encrypted before storage.",
  },
]

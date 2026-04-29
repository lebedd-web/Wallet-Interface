import type { TWalletSecurityItem } from "@/api/rest/wallet/types"

import { Card } from "@/components/Card"
import { ShieldCheckIcon } from "@/components/icons/ShieldCheckIcon"

type TSecurityPanelProps = {
  title: string
  description: string
  items: TWalletSecurityItem[]
}

export const SecurityPanel = ({
  title,
  description,
  items,
}: TSecurityPanelProps): React.JSX.Element => (
  <Card className="flex flex-col gap-4 p-4 sm:p-6">
    <div className="flex items-start gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-base-4 text-main-1">
        <ShieldCheckIcon className="size-5" />
      </span>
      <div className="flex flex-col gap-1">
        <h2 className="font-f5 text-main-4">{title}</h2>
        <p className="font-f13 text-main-5">{description}</p>
      </div>
    </div>

    <div className="grid gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-sm border border-base-4 bg-base-1 px-3 py-3"
        >
          <p className="font-f12 text-main-4">{item.title}</p>
          <p className="font-f14 text-main-6">{item.description}</p>
        </div>
      ))}
    </div>
  </Card>
)

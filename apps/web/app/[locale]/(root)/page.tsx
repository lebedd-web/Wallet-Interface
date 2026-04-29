import { Suspense } from "react"
import { WalletLanding } from "@/features/wallet-landing/WalletLanding"
import { Locale } from "next-intl"
import { setRequestLocale } from "next-intl/server"

const Page = async ({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<React.JSX.Element> => {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  return (
    <Suspense fallback={null}>
      <WalletLanding />
    </Suspense>
  )
}

export default Page

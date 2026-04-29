export const formatUsd = (value: string | number): string => {
  const numberValue = typeof value === "number" ? value : Number(value)

  if (!Number.isFinite(numberValue)) return "$0.00"

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(numberValue)
}

export const formatAmount = (value: string | number, maxDecimals = 6): string => {
  const numberValue = typeof value === "number" ? value : Number(value)

  if (!Number.isFinite(numberValue)) return "0"

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: maxDecimals,
  }).format(numberValue)
}

export const maskAddress = (value: string): string => {
  if (!value) return ""
  if (value.length <= 12) return value

  return `${value.slice(0, 6)}...${value.slice(-4)}`
}

export const maskBalance = (value: string): string => value.replace(/[0-9]/g, "*")

export const formatActivityDate = (value: string): string =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value))

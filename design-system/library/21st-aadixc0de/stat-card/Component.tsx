"use client"

// From chatcn, chat, voice and agent UI for shadcn: https://chatcn.dev
/* Downloaded from 21st.dev (@aadixc0de/stat-card). Icons are lucide-style paths drawn inline, as in the original. See meta.json. */

import * as React from "react"
import { cn } from "@/lib/utils"

const CHATCN_CSS = ":root{--chatcn-border:var(--chatcn-gray-400);--chatcn-card:oklch(1 0 0);--chatcn-chart-1:oklch(0.560 0.170 255);--chatcn-fg:var(--chatcn-gray-1000);--chatcn-fg-faint:var(--chatcn-gray-700);--chatcn-fg-muted:var(--chatcn-gray-900);--chatcn-fg-subtle:var(--chatcn-gray-800);--chatcn-fill:var(--chatcn-gray-100);--chatcn-gray-100:oklch(0.970 0 0);--chatcn-gray-1000:oklch(0.145 0 0);--chatcn-gray-400:oklch(0.910 0 0);--chatcn-gray-700:oklch(0.700 0 0);--chatcn-gray-800:oklch(0.525 0 0);--chatcn-gray-900:oklch(0.440 0 0);--chatcn-green:oklch(0.530 0.130 150);--chatcn-radius-lg:12px;--chatcn-radius-xs:4px;--chatcn-red:oklch(0.560 0.200 27);--chatcn-shadow-sm:0 0 0 1px oklch(0 0 0 / 0.06), 0 1px 2px -1px oklch(0 0 0 / 0.06), 0 2px 4px oklch(0 0 0 / 0.04)}.dark{--chatcn-border:var(--chatcn-gray-400);--chatcn-card:oklch(0.175 0 0);--chatcn-chart-1:oklch(0.700 0.150 252);--chatcn-fg:var(--chatcn-gray-1000);--chatcn-fg-faint:var(--chatcn-gray-700);--chatcn-fg-muted:var(--chatcn-gray-900);--chatcn-fg-subtle:var(--chatcn-gray-800);--chatcn-fill:var(--chatcn-gray-100);--chatcn-gray-100:oklch(0.195 0 0);--chatcn-gray-1000:oklch(0.970 0 0);--chatcn-gray-400:oklch(0.285 0 0);--chatcn-gray-700:oklch(0.500 0 0);--chatcn-gray-800:oklch(0.620 0 0);--chatcn-gray-900:oklch(0.720 0 0);--chatcn-green:oklch(0.760 0.150 152);--chatcn-red:oklch(0.700 0.175 22);--chatcn-shadow-sm:0 0 0 1px oklch(1 0 0 / 0.08), inset 0 1px 0 oklch(1 0 0 / 0.03), 0 2px 4px oklch(0 0 0 / 0.4)}"
if (typeof document !== "undefined" && !document.getElementById("chatcn-stat-card")) {
  const style = document.createElement("style")
  style.id = "chatcn-stat-card"
  style.textContent = CHATCN_CSS
  document.head.appendChild(style)
}

export function StatCardGroup({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="stat-card-group" role="group"
      className={cn(
        "rounded-(--chatcn-radius-lg) bg-(color:--chatcn-card) shadow-(--chatcn-shadow-sm) flex min-w-0 flex-wrap overflow-hidden",
        "[&>[data-slot=stat-card]]:-ms-px [&>[data-slot=stat-card]]:-mt-px [&>[data-slot=stat-card]]:flex-[1_1_11rem]",
        "[&>[data-slot=stat-card]]:border-(color:--chatcn-border) [&>[data-slot=stat-card]]:border-s [&>[data-slot=stat-card]]:border-t",
        "[&>[data-slot=stat-card]]:rounded-none [&>[data-slot=stat-card]]:shadow-none",
        className,
      )} {...props}>
      {children}
    </div>
  )
}

export type StatValueFormat = "number" | "compact" | "percent" | "currency"
export interface StatDelta { value: number; format?: StatValueFormat; label?: string }
export interface StatCardProps extends Omit<React.ComponentProps<"div">, "children"> {
  label: React.ReactNode; value?: number | string | null; format?: StatValueFormat; unit?: string; currency?: string; locale?: string
  delta?: StatDelta; goodDirection?: "up" | "down" | "neutral"; trend?: number[]; hint?: React.ReactNode
  loading?: boolean; streaming?: boolean; size?: "default" | "lg"; variant?: "card" | "plain"
}

function formatValue(value: number, format: StatValueFormat = "number", { currency = "USD", locale = "en-US", signed = false } = {}) {
  const options: Intl.NumberFormatOptions =
    format === "currency" ? { style: "currency", currency, minimumFractionDigits: 0, maximumFractionDigits: 2 }
    : format === "percent" ? { style: "percent", maximumFractionDigits: 1 }
    : format === "compact" ? { notation: "compact", maximumFractionDigits: 1 }
    : { maximumFractionDigits: 2 }
  return new Intl.NumberFormat(locale, { ...options, ...(signed ? { signDisplay: "exceptZero" } : {}) }).format(value)
}

function Icon({ d, ...rest }: { d: string[] } & React.SVGProps<SVGSVGElement>) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>{d.map((p, i) => <path key={i} d={p} />)}</svg>
}
const MinusIcon = (p: React.SVGProps<SVGSVGElement>) => <Icon d={["M5 12h14"]} {...p} />
const ArrowUpRightIcon = (p: React.SVGProps<SVGSVGElement>) => <Icon d={["M7 7h7.5A2.5 2.5 0 0 1 17 9.5V17", "m7 17 6.46-6.46"]} {...p} />
const ArrowDownRightIcon = (p: React.SVGProps<SVGSVGElement>) => <Icon d={["M17 7v7.5a2.5 2.5 0 0 1-2.5 2.5H7", "m7 7 6.46 6.46"]} {...p} />

const NBSP = "\u00a0"

export interface SparklineProps extends Omit<React.ComponentProps<"svg">, "values"> { values: number[]; area?: boolean }

export function Sparkline({ values, area = true, className, ...props }: SparklineProps) {
  const points = values.filter((v) => Number.isFinite(v))
  if (points.length < 2) return <svg aria-hidden="true" className={cn("h-8 w-24", className)} {...props} />
  const min = Math.min(...points), max = Math.max(...points), span = max - min || 1
  const xy = points.map((v, i) => [(i / (points.length - 1)) * 94 + 3, 29 - ((v - min) / span) * 26])
  const d = xy.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join("")
  const [lx, ly] = xy[xy.length - 1] as [number, number]
  const [fx] = xy[0] as [number, number]
  return (
    <svg aria-hidden="true" viewBox="0 0 100 32" preserveAspectRatio="none" data-slot="sparkline" className={cn("h-8 w-24 overflow-visible", className)} {...props}>
      {area ? <path d={`${d}L${lx},32L${fx},32Z`} fill="var(--chatcn-chart-1)" opacity="0.12" /> : null}
      <path d={d} fill="none" stroke="var(--chatcn-chart-1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path d={`M${lx},${ly}h0`} stroke="var(--chatcn-card)" strokeWidth="9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d={`M${lx},${ly}h0`} stroke="var(--chatcn-chart-1)" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function StatCard({ label, value, format = "number", unit, currency, locale, delta, goodDirection = "up", trend, hint, loading = false, streaming = false, size = "default", variant = "card", className, ...props }: StatCardProps) {
  const hasValue = value !== undefined && value !== null && value !== ""
  const shown = typeof value === "number" ? formatValue(value, format, { currency, locale }) : String(value ?? "")
  const pending = loading || (!hasValue && streaming)

  let tone = "text-(color:--chatcn-fg-muted)"
  let DeltaIcon = MinusIcon
  let deltaWord = "No change"
  if (delta && delta.value !== 0) {
    const up = delta.value > 0
    DeltaIcon = up ? ArrowUpRightIcon : ArrowDownRightIcon
    deltaWord = up ? "Up" : "Down"
    if (goodDirection !== "neutral") {
      const good = (goodDirection === "up") === up
      tone = good ? "text-(color:--chatcn-green) font-medium" : "text-(color:--chatcn-red)"
    }
  }
  const deltaText = delta ? formatValue(delta.value, delta.format ?? "percent", { currency, locale, signed: true }) : ""
  const trendLabel = trend && trend.length > 1
    ? `Trend over ${trend.length} periods, from ${formatValue(trend[0] as number, format, { currency, locale })} to ${formatValue(trend[trend.length - 1] as number, format, { currency, locale })}.`
    : undefined

  return (
    <div data-slot="stat-card" aria-busy={pending || undefined}
      className={cn("text-[0.875rem]/[1.25rem] tracking-[-0.003em] text-(color:--chatcn-fg) flex min-w-0 flex-col gap-1",
        variant === "card" && "rounded-(--chatcn-radius-lg) bg-(color:--chatcn-card) shadow-(--chatcn-shadow-sm) p-4", className)} {...props}>
      <div className="text-[0.8125rem]/[1.25rem] text-(color:--chatcn-fg-subtle) flex min-w-0 items-center gap-2"><span className="truncate">{label}</span></div>
      <div className="flex min-w-0 items-end justify-between gap-3">
        {pending ? (
          <span aria-hidden="true" className={cn("bg-(color:--chatcn-fill) rounded-(--chatcn-radius-xs) block", size === "lg" ? "my-1.5 h-8 w-28" : "my-1 h-6 w-20")} />
        ) : (
          <span data-slot="stat-card-value" className={cn("text-(color:--chatcn-fg) shrink-0 font-semibold tracking-tight whitespace-nowrap tabular-nums", size === "lg" ? "text-[2.5rem]/[2.75rem] tracking-[-0.035em]" : "text-[1.5rem]/[2rem] tracking-[-0.022em]")}>
            {hasValue ? shown : "-"}
            {unit && hasValue ? <span className="text-[0.875rem]/[1.25rem] tracking-[-0.003em] text-(color:--chatcn-fg-subtle) ms-0.5 font-normal tracking-normal">{NBSP}{unit}</span> : null}
          </span>
        )}
        {trend && trend.length > 1 ? (
          <>
            <Sparkline values={trend} className={cn("mb-1 min-w-6 flex-1", size === "lg" ? "h-10 max-w-32" : "h-7 max-w-20")} />
            <span className="sr-only">{trendLabel}</span>
          </>
        ) : null}
      </div>
      {delta ? (
        <span className={cn("text-[0.8125rem]/[1.25rem] flex min-w-0 items-center gap-1 tabular-nums", tone)}>
          <DeltaIcon aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="sr-only">{deltaWord}</span>
          <span className="shrink-0 font-medium">{deltaText}</span>
          {delta.label ? <span className="text-(color:--chatcn-fg-subtle) truncate">{delta.label}</span> : null}
        </span>
      ) : pending ? (
        <span aria-hidden="true" className="bg-(color:--chatcn-fill) rounded-(--chatcn-radius-xs) my-1 block h-3 w-24" />
      ) : null}
      {hint ? <p className="text-[0.75rem]/[1rem] text-(color:--chatcn-fg-subtle) text-pretty">{hint}</p> : null}
    </div>
  )
}

export default StatCard

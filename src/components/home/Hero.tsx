"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  TrendingUp,
  Wallet,
  CheckCircle2,
  Search,
  BarChart3,
} from "lucide-react";

const nairaWhole = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

const revenueBars = [38, 62, 45, 78, 58, 92, 70, 100, 82, 66, 88, 74];
const analyticsBars = [28, 44, 36, 58, 40];

function LiveNumber({
  initial,
  stepMin,
  stepMax,
  children,
}: {
  initial: number;
  stepMin: number;
  stepMax: number;
  children: (value: number) => ReactNode;
}) {
  const reducedMotion = useReducedMotion() ?? false;
  const [value, setValue] = useState(initial);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => {
      setValue((v) => v + Math.random() * (stepMax - stepMin) + stepMin);
    }, 1000);
    return () => clearInterval(id);
  }, [reducedMotion, stepMin, stepMax]);

  return <>{children(value)}</>;
}

function DashboardCard() {
  const reducedMotion = useReducedMotion() ?? false;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative z-10 w-full max-w-md rounded-2xl border border-slate-100 bg-white/90 p-5 shadow-2xl shadow-navy/15 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-navy">Revenue</p>
          <p className="mt-0.5 text-2xl font-bold tabular-nums tracking-tight text-navy">
            <LiveNumber initial={2480000} stepMin={4000} stepMax={22000}>
              {(v) => nairaWhole.format(v)}
            </LiveNumber>
          </p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
          <TrendingUp className="size-3.5" />
          +24.5%
        </span>
      </div>
      <div className="mt-4 flex h-24 items-end gap-2" aria-hidden>
        {reducedMotion
          ? revenueBars.map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-md bg-gradient-to-t from-blue/40 to-cyan/70"
              />
            ))
          : revenueBars.map((h, i) => {
              const low = Math.max(h - 14, 16);
              return (
                <motion.div
                  key={i}
                  animate={{ height: [`${h}%`, `${low}%`] }}
                  transition={{
                    duration: 1.5 + (i % 3) * 0.4,
                    delay: (i % 4) * 0.12,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                  }}
                  className="flex-1 rounded-md bg-gradient-to-t from-blue/40 to-cyan/70"
                />
              );
            })}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-secondary px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-white text-blue shadow-sm">
            <Wallet className="size-4" />
          </span>
          <div>
            <p className="text-xs font-medium text-navy">Monthly subscription</p>
            <p className="text-sm font-semibold text-navy">Active plans</p>
          </div>
        </div>
        <span className="text-lg font-bold tabular-nums text-navy">
          <LiveNumber initial={14.2} stepMin={0.01} stepMax={0.05}>
            {(v) => `${v.toFixed(1)}k`}
          </LiveNumber>
        </span>
      </div>
    </motion.div>
  );
}

function FintechCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative z-20 w-full max-w-xs rounded-2xl border border-slate-100 bg-navy/95 p-5 shadow-2xl shadow-navy/30 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs font-semibold text-white">
          <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-tr from-blue to-cyan text-white">
            <Wallet className="size-3.5" />
          </span>
          VethanPay
        </span>
        <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
          Live
        </span>
      </div>
      <div className="mt-4">
        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
          Balance
        </p>
        <p className="text-2xl font-bold tabular-nums tracking-tight text-white">
          ₦
          <LiveNumber initial={186430.5} stepMin={100} stepMax={1400}>
            {(v) => {
              const [int, dec] = v
                .toLocaleString("en-NG", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })
                .split(".");
              return (
                <>
                  {int}
                  <span className="text-slate-400">.{dec}</span>
                </>
              );
            }}
          </LiveNumber>
        </p>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {["Transfer", "Pay", "Top up"].map((action) => (
          <span
            key={action}
            className="rounded-lg bg-white/10 px-2 py-1.5 text-center text-[11px] font-medium text-white/90 transition-colors hover:bg-white/15"
          >
            {action}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5">
        <span className="text-xs font-medium text-slate-300">This month</span>
        <span className="text-lg font-bold tabular-nums text-cyan">
          +₦
          <LiveNumber initial={42} stepMin={0.05} stepMax={0.3}>
            {(v) => `${Math.round(v)}k`}
          </LiveNumber>
        </span>
      </div>
    </motion.div>
  );
}

function AnalyticsCard() {
  const reducedMotion = useReducedMotion() ?? false;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative z-20 w-full max-w-xs rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-2xl shadow-navy/15 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-navy">Engagement</p>
        <BarChart3 className="size-4 text-cyan" />
      </div>
      <div className="mt-3 flex items-end justify-center gap-1.5" aria-hidden>
        {reducedMotion
          ? analyticsBars.map((h, i) => (
              <span
                key={i}
                className={`w-3 rounded-full ${analyticsBarColor(i)}`}
                style={{ height: h }}
              />
            ))
          : analyticsBars.map((h, i) => {
              const low = Math.max(h - 8, 12);
              return (
                <motion.span
                  key={i}
                  animate={{ height: [h, low] }}
                  transition={{
                    duration: 1.1 + (i % 3) * 0.35,
                    delay: (i % 4) * 0.12,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                  }}
                  className={`w-3 rounded-full ${analyticsBarColor(i)}`}
                />
              );
            })}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs text-emerald-600">
          <TrendingUp className="size-3.5" />
          +18.2% up
        </span>
        <span className="text-[10px] text-navy">vs last month</span>
      </div>
    </motion.div>
  );
}

function analyticsBarColor(i: number) {
  const colors = ["bg-lightblue", "bg-blue/30", "bg-blue", "bg-cyan", "bg-blue/40"];
  return colors[i];
}

function JobCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 1.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative z-20 w-full max-w-xs rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-2xl shadow-navy/15 backdrop-blur-xl"
    >
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue to-cyan text-white shadow-md shadow-blue/25">
          <Briefcase className="size-4.5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-navy">Service request</p>
          <p className="text-xs text-navy">Plumbing • Lagos</p>
        </div>
        <span className="ml-auto flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
          <CheckCircle2 className="size-3" />
          Matched
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-lg bg-secondary px-3 py-2">
        <Search className="size-3.5 text-blue" />
        <p className="text-xs text-slate-600">
          David • 4.9 <span className="text-navy">rating</span> · 32 jobs
        </p>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-lightblue via-background to-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(18,196,206,0.08),transparent)]"
      />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-4 pt-32 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pt-40 lg:pb-28">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-blue/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue backdrop-blur"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
            Software • SaaS • Fintech
          </motion.p>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]">
            Technology That Turns{" "}
            <span className="text-gradient">Ideas Into Products.</span>
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.25 }}
          >
            <p className="mt-1.5 max-w-xl text-lg leading-relaxed text-navy sm:mt-6">
              We build SaaS platforms, fintech applications and digital
              products that help businesses innovate, operate smarter and scale
              faster.
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link
                href="/products"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue to-cyan px-6 text-sm font-semibold text-white shadow-lg shadow-blue/25 transition-all hover:shadow-xl hover:shadow-cyan/30 hover:brightness-110"
              >
                Explore Our Products
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/70 px-6 text-sm font-semibold text-navy backdrop-blur transition-all hover:border-blue/30 hover:bg-white hover:shadow-lg hover:shadow-navy/5"
              >
                Start a Project
              </Link>
            </div>
          </motion.div>
        </div>

        <div
          className="relative mx-auto w-full max-w-xl lg:mx-0"
          aria-label="Preview of VethanCon digital products"
        >
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 -z-10 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue/20 to-cyan/20 blur-3xl"
          />
          <div className="relative grid gap-5">
            <div className="flex justify-end">
              <div className="relative w-full max-w-[85%]">
                <DashboardCard />
              </div>
            </div>
            <div className="flex items-end justify-start gap-4">
              <div className="relative -mt-24 hidden w-56 sm:block">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, rotate: -6 }}
                  transition={{ duration: 0.2, delay: 1.3 }}
                  className="absolute"
                >
                  <FintechCard />
                </motion.div>
              </div>
            </div>
            <div className="flex items-start justify-between gap-4">
              <div className="relative z-30 w-40 -mt-28 rotate-[-3deg] sm:w-48">
                <AnalyticsCard />
              </div>
              <div className="relative z-30 w-44 -mt-14 rotate-[2deg] sm:w-52">
                <JobCard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
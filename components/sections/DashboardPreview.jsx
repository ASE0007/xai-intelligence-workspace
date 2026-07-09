"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  "Overview",
  "Data Sources",
  "Insights",
  "Automations",
  "Settings",
];

const INGESTION_TREND = [38, 52, 44, 61, 58, 73, 69, 82, 77, 91];

const AUTOMATIONS = [
  { name: "Churn-risk alert", trigger: "Sentiment drop > 15%", status: "Active" },
  { name: "Weekly exec summary", trigger: "Every Monday, 8:00 AM", status: "Active" },
  { name: "Anomaly escalation", trigger: "Confidence < 60%", status: "Paused" },
  { name: "Lead scoring sync", trigger: "New CRM record", status: "Active" },
];

const INSIGHT_FEED = [
  { title: "Support volume trending up in APAC", time: "14m ago" },
  { title: "New churn signal detected for enterprise tier", time: "1h ago" },
  { title: "Model confidence stable at 94% this week", time: "3h ago" },
];

const DATA_SOURCES = [
  { name: "CRM", detail: "Synced 6m ago" },
  { name: "Support desk", detail: "Synced 14m ago" },
  { name: "Product analytics", detail: "Synced 1h ago" },
  { name: "Spreadsheet import", detail: "Synced yesterday" },
];

const INSIGHT_CATEGORIES = [
  { label: "Churn signals", count: 12 },
  { label: "Growth opportunities", count: 8 },
  { label: "Anomalies", count: 3 },
  { label: "Automation suggestions", count: 5 },
];

const SETTINGS_ROWS = [
  { label: "Workspace name", value: "Xai Production" },
  { label: "Notification frequency", value: "Daily digest" },
  { label: "Data retention", value: "90 days" },
  { label: "Team members", value: "6" },
];

const panelMotion = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.3 },
};

function StatusBadge({ status }) {
  const isActive = status === "Active";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        isActive ? "bg-accent/15 text-accent-soft" : "bg-paper/10 text-paper/50"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-accent-soft" : "bg-paper/40"
        }`}
      />
      {status}
    </span>
  );
}

function OverviewTab() {
  return (
    <motion.div {...panelMotion} className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div className="rounded-xl border border-ink-line bg-ink-soft p-5 md:col-span-2">
        <p className="text-sm text-paper/60">Live Ingestion Trend</p>
        <div className="mt-6 flex h-32 items-end gap-2">
          {INGESTION_TREND.map((v, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-accent/70 to-accent-soft/70"
              style={{ height: `${v}%` }}
            />
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-ink-line bg-ink-soft p-5">
        <p className="text-sm text-paper/60">Model Confidence</p>
        <p className="mt-4 text-4xl font-semibold text-paper">94%</p>
        <p className="mt-2 text-xs text-paper/40">+2.1% from last week</p>
      </div>

      <div className="rounded-xl border border-ink-line bg-ink-soft p-5 md:col-span-3">
        <p className="text-sm text-paper/60">Insight Feed</p>
        <ul className="mt-4 divide-y divide-ink-line">
          {INSIGHT_FEED.map((item) => (
            <li key={item.title} className="flex items-center justify-between py-3 text-sm">
              <span className="text-paper/85">{item.title}</span>
              <span className="text-xs text-paper/40">{item.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function AutomationsTab() {
  return (
    <motion.div {...panelMotion} className="overflow-hidden rounded-xl border border-ink-line bg-ink-soft">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-ink-line text-paper/50">
            <th className="px-5 py-3 font-medium">Automation</th>
            <th className="px-5 py-3 font-medium">Trigger</th>
            <th className="px-5 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {AUTOMATIONS.map((a) => (
            <tr key={a.name} className="border-b border-ink-line last:border-0">
              <td className="px-5 py-3 text-paper/90">{a.name}</td>
              <td className="px-5 py-3 text-paper/50">{a.trigger}</td>
              <td className="px-5 py-3"><StatusBadge status={a.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}

function DataSourcesTab() {
  return (
    <motion.div {...panelMotion} className="rounded-xl border border-ink-line bg-ink-soft p-5">
      <p className="text-sm text-paper/60">Connected sources</p>
      <ul className="mt-4 divide-y divide-ink-line">
        {DATA_SOURCES.map((s) => (
          <li key={s.name} className="flex items-center justify-between py-3 text-sm">
            <span className="flex items-center gap-2 text-paper/85">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
              {s.name}
            </span>
            <span className="text-xs text-paper/40">{s.detail}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function InsightsTab() {
  return (
    <motion.div {...panelMotion} className="rounded-xl border border-ink-line bg-ink-soft p-5">
      <p className="text-sm text-paper/60">Insight categories</p>
      <ul className="mt-4 divide-y divide-ink-line">
        {INSIGHT_CATEGORIES.map((c) => (
          <li key={c.label} className="flex items-center justify-between py-3 text-sm">
            <span className="text-paper/85">{c.label}</span>
            <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent-soft">
              {c.count}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function SettingsTab() {
  return (
    <motion.div {...panelMotion} className="rounded-xl border border-ink-line bg-ink-soft p-5">
      <p className="text-sm text-paper/60">Workspace settings</p>
      <ul className="mt-4 divide-y divide-ink-line">
        {SETTINGS_ROWS.map((r) => (
          <li key={r.label} className="flex items-center justify-between py-3 text-sm">
            <span className="text-paper/85">{r.label}</span>
            <span className="text-xs text-paper/40">{r.value}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

const TAB_COMPONENTS = {
  Overview: OverviewTab,
  "Data Sources": DataSourcesTab,
  Insights: InsightsTab,
  Automations: AutomationsTab,
  Settings: SettingsTab,
};

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState("Overview");
  const ActiveTabComponent = TAB_COMPONENTS[activeTab];

  return (
    <section className="relative bg-ink px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <span className="text-xs font-medium uppercase tracking-[0.25em] text-accent">
          The Product
        </span>
        <h2 className="mt-4 text-3xl font-semibold text-paper md:text-4xl">
          Intelligence Dashboard
        </h2>
        <p className="mt-4 text-paper/60">
          The transformation lands somewhere real — a workspace your team
          opens every day.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="mx-auto grid max-w-5xl grid-cols-[200px_1fr] overflow-hidden rounded-2xl border border-ink-line bg-ink-soft/40 shadow-2xl shadow-black/40"
      >
        <aside className="border-r border-ink-line p-5">
          <p className="mb-6 text-sm font-semibold text-paper">Xai</p>
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  activeTab === item
                    ? "bg-accent/15 text-paper"
                    : "text-paper/50 hover:text-paper/80"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>

        <div className="p-6">
          <div className="mb-6 flex items-center gap-2">
            {["Overview", "Automations"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === tab
                    ? "bg-paper text-ink"
                    : "text-paper/50 hover:text-paper/80"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <ActiveTabComponent key={activeTab} />
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

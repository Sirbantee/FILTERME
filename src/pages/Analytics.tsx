import { motion } from "framer-motion";
import { mockChildren, weeklyUsageData, categoryUsageData } from "@/data/mockData";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Button } from "@/components/ui/button";

const Analytics = () => {
  const [selectedChild, setSelectedChild] = useState("all");
  const [range, setRange] = useState<"week" | "month">("week");

  const totalToday = mockChildren.reduce((s, c) => s + c.usedMinutes, 0);
  const avgDaily = Math.round(weeklyUsageData.reduce((s, d) => s + d.hours, 0) / 7 * 60);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-sm text-muted-foreground">Screen time trends and usage data</p>
        </div>
        <div className="flex gap-2">
          <select
            value={selectedChild}
            onChange={(e) => setSelectedChild(e.target.value)}
            className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm text-foreground"
          >
            <option value="all">All Children</option>
            {mockChildren.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <div className="flex rounded-lg border border-border">
            {(["week", "month"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-1.5 text-xs font-medium capitalize transition-colors ${range === r ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Total Today</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{Math.floor(totalToday / 60)}h {totalToday % 60}m</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Daily Average</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{Math.floor(avgDaily / 60)}h {avgDaily % 60}m</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Most Active</p>
          <p className="mt-1 text-2xl font-bold text-foreground">Saturday</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Top App</p>
          <p className="mt-1 text-2xl font-bold text-foreground">Minecraft</p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="rounded-xl border border-border bg-card p-4">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Weekly Screen Time</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={weeklyUsageData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 89%)" />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: "hsl(0, 0%, 45%)" }} />
            <YAxis tick={{ fontSize: 12, fill: "hsl(0, 0%, 45%)" }} unit="h" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0, 0%, 100%)",
                border: "1px solid hsl(0, 0%, 89%)",
                borderRadius: 8,
                fontSize: 12,
              }}
            />
            <Bar dataKey="hours" fill="hsl(32, 95%, 52%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="rounded-xl border border-border bg-card p-4">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Usage by Category</h3>
        <div className="flex items-center gap-8 flex-wrap">
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie data={categoryUsageData} dataKey="value" cx="50%" cy="50%" outerRadius={80} innerRadius={50} strokeWidth={0}>
                {categoryUsageData.map((entry, index) => (
                  <Cell key={index} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2">
            {categoryUsageData.map((cat) => (
              <div key={cat.name} className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: cat.fill }} />
                <span className="text-sm text-foreground">{cat.name}</span>
                <span className="text-sm text-muted-foreground">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Analytics;

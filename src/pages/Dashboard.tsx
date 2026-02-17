import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Wifi, WifiOff, Pause, Clock, ShieldAlert, Smartphone, Tablet, Laptop } from "lucide-react";
import { mockChildren, mockAlerts, mockRequests } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const deviceIcon = (type: string) => {
  switch (type) {
    case "phone": return Smartphone;
    case "tablet": return Tablet;
    case "laptop": return Laptop;
    default: return Smartphone;
  }
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

const Dashboard = () => {
  const pendingRequests = mockRequests.filter((r) => r.status === "pending");
  const unreadAlerts = mockAlerts.filter((a) => !a.isRead);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Good morning, Parent</h1>
          <p className="text-sm text-muted-foreground">Here's your family's activity overview</p>
        </div>
        <div className="flex gap-2">
          <Link to="/requests">
            <Button variant="outline" size="sm" className="gap-2">
              <Bell className="h-4 w-4" />
              {pendingRequests.length > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                  {pendingRequests.length}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Stats row */}
      <motion.div variants={item} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Children Online" value={mockChildren.filter((c) => c.isOnline).length.toString()} sub={`of ${mockChildren.length}`} />
        <StatCard label="Pending Requests" value={pendingRequests.length.toString()} sub="awaiting response" accent />
        <StatCard label="Content Blocked" value={mockChildren.reduce((s, c) => s + c.blockedToday, 0).toString()} sub="today" />
        <StatCard label="Unread Alerts" value={unreadAlerts.length.toString()} sub="new notifications" />
      </motion.div>

      {/* Children cards */}
      <motion.div variants={item}>
        <h2 className="mb-3 text-lg font-semibold text-foreground">Family Members</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockChildren.map((child) => {
            const percent = Math.round((child.usedMinutes / child.limitMinutes) * 100);
            return (
              <Link key={child.id} to={`/children/${child.id}`}>
                <motion.div
                  whileHover={{ y: -2 }}
                  className="rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-bold text-foreground">
                        {child.name[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{child.name}</p>
                        <p className="text-xs text-muted-foreground">Age {child.age}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {child.isOnline ? (
                        <><Wifi className="h-3.5 w-3.5 text-success" /><span className="text-xs text-success">Online</span></>
                      ) : (
                        <><WifiOff className="h-3.5 w-3.5 text-muted-foreground" /><span className="text-xs text-muted-foreground">Offline</span></>
                      )}
                    </div>
                  </div>

                  {child.currentApp && (
                    <p className="mb-3 text-xs text-muted-foreground">
                      Currently on <span className="font-medium text-foreground">{child.currentApp}</span>
                    </p>
                  )}

                  {/* Progress bar */}
                  <div className="mb-2">
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-muted-foreground">Screen time</span>
                      <span className="font-medium text-foreground">{child.usedMinutes}m / {child.limitMinutes}m</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.min(percent, 100)}%`,
                          backgroundColor: percent >= 90 ? "hsl(0, 72%, 51%)" : percent >= 70 ? "hsl(32, 95%, 52%)" : "hsl(142, 72%, 40%)",
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    {child.blockedToday > 0 && (
                      <Badge variant="secondary" className="gap-1 text-[10px]">
                        <ShieldAlert className="h-3 w-3" /> {child.blockedToday} blocked
                      </Badge>
                    )}
                    <div className="ml-auto flex gap-1">
                      {child.devices.map((d) => {
                        const DevIcon = deviceIcon(d.type);
                        return (
                          <DevIcon
                            key={d.id}
                            className={`h-3.5 w-3.5 ${d.isActive ? "text-foreground" : "text-muted-foreground/40"}`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </motion.div>

      {/* Recent Alerts */}
      <motion.div variants={item}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Recent Alerts</h2>
          <Link to="/requests" className="text-xs font-medium text-accent hover:underline">View all</Link>
        </div>
        <div className="space-y-2">
          {mockAlerts.slice(0, 4).map((alert) => (
            <div
              key={alert.id}
              className={`flex items-start gap-3 rounded-lg border p-3 ${!alert.isRead ? "border-accent/30 bg-accent/5" : "border-border bg-card"}`}
            >
              <ShieldAlert className={`mt-0.5 h-4 w-4 flex-shrink-0 ${!alert.isRead ? "text-accent" : "text-muted-foreground"}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{alert.message}</p>
                <p className="text-xs text-muted-foreground">{alert.childName} · {alert.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

const StatCard = ({ label, value, sub, accent }: { label: string; value: string; sub: string; accent?: boolean }) => (
  <div className={`rounded-xl border p-4 ${accent ? "border-accent/30 bg-accent/5" : "border-border bg-card"}`}>
    <p className="text-xs font-medium text-muted-foreground">{label}</p>
    <p className={`mt-1 text-2xl font-bold ${accent ? "text-accent" : "text-foreground"}`}>{value}</p>
    <p className="text-[11px] text-muted-foreground">{sub}</p>
  </div>
);

// Need Bell import
import { Bell } from "lucide-react";

export default Dashboard;

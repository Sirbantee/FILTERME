import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Wifi, WifiOff, Lock, Unlock, Clock, ShieldAlert, Smartphone, Tablet, Laptop, Pause, Plus } from "lucide-react";
import { mockChildren, mockAppUsage, mockSchedule } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

const ChildDetail = () => {
  const { id } = useParams();
  const child = mockChildren.find((c) => c.id === id);
  const apps = mockAppUsage[id || "1"] || [];
  const [appStates, setAppStates] = useState(
    apps.reduce((acc, app) => ({ ...acc, [app.id]: !app.isBlocked }), {} as Record<string, boolean>)
  );

  if (!child) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-muted-foreground">Child not found</p>
      </div>
    );
  }

  const percent = Math.round((child.usedMinutes / child.limitMinutes) * 100);

  const toggleApp = (appId: string) => {
    setAppStates((prev) => ({ ...prev, [appId]: !prev[appId] }));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <Link to="/children" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to Children
      </Link>

      {/* Header */}
      <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-2xl font-bold text-foreground">
          {child.name[0]}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-foreground">{child.name}</h1>
            <Badge variant="secondary">Age {child.age}</Badge>
            {child.isOnline ? (
              <Badge variant="outline" className="gap-1 border-success/30 text-success"><Wifi className="h-3 w-3" /> Online</Badge>
            ) : (
              <Badge variant="outline" className="gap-1 text-muted-foreground"><WifiOff className="h-3 w-3" /> Offline</Badge>
            )}
          </div>
          {child.currentApp && (
            <p className="mt-1 text-sm text-muted-foreground">Currently using <span className="font-medium text-foreground">{child.currentApp}</span></p>
          )}
          {/* Usage bar */}
          <div className="mt-3 max-w-md">
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-muted-foreground">Daily screen time</span>
              <span className="font-medium">{child.usedMinutes}m / {child.limitMinutes}m</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${Math.min(percent, 100)}%`,
                  backgroundColor: percent >= 90 ? "hsl(0, 72%, 51%)" : percent >= 70 ? "hsl(32, 95%, 52%)" : "hsl(142, 72%, 40%)",
                }}
              />
            </div>
          </div>
        </div>
        <div className="hidden gap-2 sm:flex">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Pause className="h-3.5 w-3.5" /> Pause
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Clock className="h-3.5 w-3.5" /> Extend Time
          </Button>
        </div>
      </div>

      <Tabs defaultValue="apps" className="w-full">
        <TabsList className="w-full justify-start bg-secondary">
          <TabsTrigger value="apps">Apps</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="devices">Devices</TabsTrigger>
        </TabsList>

        <TabsContent value="apps" className="mt-4 space-y-2">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">{apps.length} apps configured</p>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Plus className="h-3.5 w-3.5" /> Add App
            </Button>
          </div>
          {apps.map((app) => {
            const appPercent = app.limitMinutes > 0 ? Math.round((app.usedMinutes / app.limitMinutes) * 100) : 0;
            const enabled = appStates[app.id] ?? true;
            return (
              <div key={app.id} className="flex items-center gap-4 rounded-lg border border-border bg-card p-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${enabled ? "bg-secondary" : "bg-destructive/10"}`}>
                  {enabled ? (
                    <Unlock className="h-4 w-4 text-foreground" />
                  ) : (
                    <Lock className="h-4 w-4 text-destructive" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground">{app.name}</p>
                    <span className="text-[10px] text-muted-foreground">{app.category}</span>
                  </div>
                  {enabled && app.limitMinutes > 0 && (
                    <div className="mt-1 flex items-center gap-2">
                      <div className="h-1 flex-1 max-w-[120px] overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-accent"
                          style={{ width: `${Math.min(appPercent, 100)}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-muted-foreground">{app.usedMinutes}m / {app.limitMinutes}m</span>
                    </div>
                  )}
                  {!enabled && <p className="text-[10px] text-destructive">Blocked</p>}
                </div>
                <Switch checked={enabled} onCheckedChange={() => toggleApp(app.id)} />
              </div>
            );
          })}
        </TabsContent>

        <TabsContent value="schedule" className="mt-4">
          <div className="overflow-hidden rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary">
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">Day</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">Available</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">Limit</th>
                </tr>
              </thead>
              <tbody>
                {mockSchedule.map((s) => (
                  <tr key={s.day} className="border-b border-border last:border-0">
                    <td className="px-4 py-2.5 font-medium text-foreground">{s.day}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{s.startTime} - {s.endTime}</td>
                    <td className="px-4 py-2.5">
                      <Badge variant="secondary">{s.limitMinutes}m</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="devices" className="mt-4 space-y-2">
          {child.devices.map((device) => {
            const DevIcon = device.type === "phone" ? Smartphone : device.type === "tablet" ? Tablet : Laptop;
            return (
              <div key={device.id} className="flex items-center gap-4 rounded-lg border border-border bg-card p-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${device.isActive ? "bg-success/10" : "bg-secondary"}`}>
                  <DevIcon className={`h-5 w-5 ${device.isActive ? "text-success" : "text-muted-foreground"}`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{device.name}</p>
                  <p className="text-xs text-muted-foreground">Last seen: {device.lastSeen}</p>
                </div>
                <Badge variant={device.isActive ? "default" : "secondary"}>
                  {device.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
            );
          })}
        </TabsContent>
      </Tabs>
    </motion.div>
  );
};

export default ChildDetail;

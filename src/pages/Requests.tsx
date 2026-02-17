import { motion } from "framer-motion";
import { Check, X, Clock, AppWindow, MessageCircle } from "lucide-react";
import { mockRequests } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { PermissionRequest } from "@/types";

const Requests = () => {
  const [requests, setRequests] = useState<PermissionRequest[]>(mockRequests);
  const [filter, setFilter] = useState<"all" | "pending" | "resolved">("all");

  const filtered = requests.filter((r) => {
    if (filter === "pending") return r.status === "pending";
    if (filter === "resolved") return r.status !== "pending";
    return true;
  });

  const handleAction = (id: string, status: "approved" | "denied") => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const typeIcon = (type: string) => {
    switch (type) {
      case "app_access": return AppWindow;
      case "time_extension": return Clock;
      default: return MessageCircle;
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Permission Requests</h1>
        <p className="text-sm text-muted-foreground">Review and manage requests from your children</p>
      </div>

      <div className="flex gap-2">
        {(["all", "pending", "resolved"] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(f)}
            className="capitalize"
          >
            {f}
            {f === "pending" && (
              <span className="ml-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-accent-foreground">
                {requests.filter((r) => r.status === "pending").length}
              </span>
            )}
          </Button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="flex h-32 items-center justify-center rounded-lg border border-border bg-card">
            <p className="text-sm text-muted-foreground">No requests found</p>
          </div>
        )}
        {filtered.map((req) => {
          const Icon = typeIcon(req.type);
          return (
            <motion.div
              key={req.id}
              layout
              className={`rounded-xl border p-4 ${req.status === "pending" ? "border-accent/30 bg-accent/5" : "border-border bg-card"}`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg ${req.status === "pending" ? "bg-accent/10" : "bg-secondary"}`}>
                  <Icon className={`h-4 w-4 ${req.status === "pending" ? "text-accent" : "text-muted-foreground"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-foreground">{req.childName}</p>
                    <Badge variant="secondary" className="text-[10px]">
                      {req.type === "app_access" ? "App Access" : req.type === "time_extension" ? "Time Extension" : "Content Access"}
                    </Badge>
                    {req.appName && <span className="text-xs text-muted-foreground">{req.appName}</span>}
                    {req.extraMinutes && <span className="text-xs text-muted-foreground">+{req.extraMinutes}m</span>}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">"{req.message}"</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{req.requestedAt}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {req.status === "pending" ? (
                    <>
                      <Button size="sm" variant="outline" className="h-8 gap-1 text-destructive hover:bg-destructive hover:text-destructive-foreground" onClick={() => handleAction(req.id, "denied")}>
                        <X className="h-3.5 w-3.5" /> Deny
                      </Button>
                      <Button size="sm" className="h-8 gap-1 bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => handleAction(req.id, "approved")}>
                        <Check className="h-3.5 w-3.5" /> Approve
                      </Button>
                    </>
                  ) : (
                    <Badge variant={req.status === "approved" ? "default" : "destructive"} className="capitalize">
                      {req.status}
                    </Badge>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Requests;

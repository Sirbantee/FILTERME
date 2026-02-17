import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Wifi, WifiOff, ChevronRight } from "lucide-react";
import { mockChildren } from "@/data/mockData";

const Children = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Children</h1>
        <p className="text-sm text-muted-foreground">Manage and view each child's profile</p>
      </div>

      <div className="space-y-3">
        {mockChildren.map((child) => {
          const percent = Math.round((child.usedMinutes / child.limitMinutes) * 100);
          return (
            <Link key={child.id} to={`/children/${child.id}`}>
              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-lg font-bold text-foreground">
                  {child.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-foreground">{child.name}</p>
                    <span className="text-xs text-muted-foreground">Age {child.age}</span>
                    {child.isOnline ? (
                      <Wifi className="h-3.5 w-3.5 text-success" />
                    ) : (
                      <WifiOff className="h-3.5 w-3.5 text-muted-foreground/50" />
                    )}
                  </div>
                  <div className="mt-1.5 flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.min(percent, 100)}%`,
                          backgroundColor: percent >= 90 ? "hsl(0, 72%, 51%)" : percent >= 70 ? "hsl(32, 95%, 52%)" : "hsl(142, 72%, 40%)",
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{child.usedMinutes}m / {child.limitMinutes}m</span>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground/50" />
              </motion.div>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Children;

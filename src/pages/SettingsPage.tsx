import { motion } from "framer-motion";
import { User, Bell, Lock, HelpCircle, FileText, Trash2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const settingSections = [
  {
    title: "Account",
    items: [
      { icon: User, label: "Profile Information", desc: "Update your name and email", action: "edit" },
    ],
  },
  {
    title: "Notifications",
    items: [
      { icon: Bell, label: "Push Notifications", desc: "Receive alerts on your device", action: "toggle", defaultChecked: true },
      { icon: Bell, label: "Email Notifications", desc: "Get daily summary via email", action: "toggle", defaultChecked: false },
      { icon: Bell, label: "Content Block Alerts", desc: "Notify when content is blocked", action: "toggle", defaultChecked: true },
      { icon: Bell, label: "Screen Time Alerts", desc: "Notify when limits are reached", action: "toggle", defaultChecked: true },
    ],
  },
  {
    title: "Security",
    items: [
      { icon: Lock, label: "Change Password", desc: "Update your account password", action: "edit" },
      { icon: Lock, label: "Two-Factor Authentication", desc: "Add extra security to your account", action: "toggle", defaultChecked: false },
      { icon: Lock, label: "App Lock", desc: "Prevent children from modifying settings", action: "toggle", defaultChecked: true },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: HelpCircle, label: "Help Center", desc: "Get help with filterME", action: "link" },
      { icon: FileText, label: "Privacy Policy", desc: "Read our privacy policy", action: "link" },
      { icon: FileText, label: "Terms of Service", desc: "Read our terms", action: "link" },
    ],
  },
];

const SettingsPage = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your account and preferences</p>
      </div>

      {settingSections.map((section) => (
        <div key={section.title}>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{section.title}</h2>
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            {section.items.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i}>
                  <div className="flex items-center gap-4 p-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                      <Icon className="h-4 w-4 text-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    {item.action === "toggle" && <Switch defaultChecked={item.defaultChecked} />}
                    {item.action === "edit" && (
                      <Button variant="outline" size="sm">Edit</Button>
                    )}
                    {item.action === "link" && (
                      <Button variant="ghost" size="sm" className="text-muted-foreground">View</Button>
                    )}
                  </div>
                  {i < section.items.length - 1 && <Separator />}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-4">
        <div className="flex items-center gap-3">
          <Trash2 className="h-5 w-5 text-destructive" />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Delete Account</p>
            <p className="text-xs text-muted-foreground">Permanently remove your account and all data</p>
          </div>
          <Button variant="outline" size="sm" className="border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground">
            Delete
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default SettingsPage;

export interface Child {
  id: string;
  name: string;
  age: number;
  avatar: string;
  isOnline: boolean;
  currentApp: string | null;
  usedMinutes: number;
  limitMinutes: number;
  blockedToday: number;
  devices: Device[];
}

export interface Device {
  id: string;
  name: string;
  type: "phone" | "tablet" | "laptop";
  isActive: boolean;
  lastSeen: string;
}

export interface AppUsage {
  id: string;
  name: string;
  icon: string;
  category: string;
  usedMinutes: number;
  limitMinutes: number;
  isBlocked: boolean;
  isAllowed: boolean;
}

export interface PermissionRequest {
  id: string;
  childId: string;
  childName: string;
  type: "app_access" | "time_extension" | "content_access";
  appName?: string;
  message: string;
  requestedAt: string;
  status: "pending" | "approved" | "denied";
  extraMinutes?: number;
}

export interface Alert {
  id: string;
  childId: string;
  childName: string;
  type: "content_blocked" | "limit_reached" | "app_request" | "time_request" | "system";
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface ContentFilter {
  id: string;
  category: string;
  isEnabled: boolean;
  level: "low" | "medium" | "high" | "strict";
}

export interface BlockedWord {
  id: string;
  word: string;
}

export interface ScreenTimeSchedule {
  day: string;
  startTime: string;
  endTime: string;
  limitMinutes: number;
}

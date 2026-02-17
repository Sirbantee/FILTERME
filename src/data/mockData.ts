import { Child, AppUsage, PermissionRequest, Alert, ContentFilter, ScreenTimeSchedule, BlockedWord } from "@/types";

export const mockChildren: Child[] = [
  {
    id: "1",
    name: "Alex",
    age: 10,
    avatar: "",
    isOnline: true,
    currentApp: "Minecraft",
    usedMinutes: 95,
    limitMinutes: 120,
    blockedToday: 3,
    devices: [
      { id: "d1", name: "Alex's iPad", type: "tablet", isActive: true, lastSeen: "Now" },
      { id: "d2", name: "School Laptop", type: "laptop", isActive: false, lastSeen: "2h ago" },
    ],
  },
  {
    id: "2",
    name: "Maya",
    age: 14,
    avatar: "",
    isOnline: false,
    currentApp: null,
    usedMinutes: 45,
    limitMinutes: 180,
    blockedToday: 1,
    devices: [
      { id: "d3", name: "Maya's Phone", type: "phone", isActive: false, lastSeen: "30m ago" },
    ],
  },
  {
    id: "3",
    name: "Sam",
    age: 7,
    avatar: "",
    isOnline: true,
    currentApp: "YouTube Kids",
    usedMinutes: 60,
    limitMinutes: 90,
    blockedToday: 0,
    devices: [
      { id: "d4", name: "Family Tablet", type: "tablet", isActive: true, lastSeen: "Now" },
    ],
  },
];

export const mockAppUsage: Record<string, AppUsage[]> = {
  "1": [
    { id: "a1", name: "Minecraft", icon: "Gamepad2", category: "Gaming", usedMinutes: 45, limitMinutes: 60, isBlocked: false, isAllowed: true },
    { id: "a2", name: "YouTube Kids", icon: "Play", category: "Entertainment", usedMinutes: 30, limitMinutes: 45, isBlocked: false, isAllowed: true },
    { id: "a3", name: "Khan Academy", icon: "GraduationCap", category: "Education", usedMinutes: 20, limitMinutes: 120, isBlocked: false, isAllowed: true },
    { id: "a4", name: "TikTok", icon: "Music", category: "Social", usedMinutes: 0, limitMinutes: 0, isBlocked: true, isAllowed: false },
    { id: "a5", name: "Roblox", icon: "Blocks", category: "Gaming", usedMinutes: 0, limitMinutes: 30, isBlocked: false, isAllowed: true },
    { id: "a6", name: "Instagram", icon: "Camera", category: "Social", usedMinutes: 0, limitMinutes: 0, isBlocked: true, isAllowed: false },
  ],
  "2": [
    { id: "a7", name: "Instagram", icon: "Camera", category: "Social", usedMinutes: 25, limitMinutes: 45, isBlocked: false, isAllowed: true },
    { id: "a8", name: "Spotify", icon: "Music", category: "Entertainment", usedMinutes: 15, limitMinutes: 120, isBlocked: false, isAllowed: true },
    { id: "a9", name: "Duolingo", icon: "GraduationCap", category: "Education", usedMinutes: 5, limitMinutes: 120, isBlocked: false, isAllowed: true },
    { id: "a10", name: "Snapchat", icon: "MessageCircle", category: "Social", usedMinutes: 0, limitMinutes: 30, isBlocked: false, isAllowed: true },
  ],
  "3": [
    { id: "a11", name: "YouTube Kids", icon: "Play", category: "Entertainment", usedMinutes: 40, limitMinutes: 45, isBlocked: false, isAllowed: true },
    { id: "a12", name: "ABCmouse", icon: "GraduationCap", category: "Education", usedMinutes: 20, limitMinutes: 120, isBlocked: false, isAllowed: true },
  ],
};

export const mockRequests: PermissionRequest[] = [
  { id: "r1", childId: "1", childName: "Alex", type: "app_access", appName: "Fortnite", message: "Can I play Fortnite? My friends are playing.", requestedAt: "10 min ago", status: "pending" },
  { id: "r2", childId: "2", childName: "Maya", type: "time_extension", appName: "Instagram", message: "Need 30 more minutes to finish chatting.", requestedAt: "25 min ago", status: "pending", extraMinutes: 30 },
  { id: "r3", childId: "1", childName: "Alex", type: "time_extension", appName: "Minecraft", message: "Almost done building my house!", requestedAt: "1h ago", status: "pending", extraMinutes: 15 },
  { id: "r4", childId: "3", childName: "Sam", type: "app_access", appName: "YouTube", message: "I want to watch YouTube not just Kids.", requestedAt: "2h ago", status: "denied" },
];

export const mockAlerts: Alert[] = [
  { id: "al1", childId: "1", childName: "Alex", type: "content_blocked", message: "Attempted to access blocked content on Chrome.", timestamp: "5 min ago", isRead: false },
  { id: "al2", childId: "1", childName: "Alex", type: "limit_reached", message: "Minecraft daily limit of 60 minutes reached.", timestamp: "15 min ago", isRead: false },
  { id: "al3", childId: "2", childName: "Maya", type: "app_request", message: "Requested access to Snapchat.", timestamp: "30 min ago", isRead: true },
  { id: "al4", childId: "3", childName: "Sam", type: "content_blocked", message: "Explicit keyword filtered in YouTube Kids search.", timestamp: "1h ago", isRead: true },
  { id: "al5", childId: "1", childName: "Alex", type: "time_request", message: "Requested 15 more minutes on Minecraft.", timestamp: "1h ago", isRead: true },
  { id: "al6", childId: "2", childName: "Maya", type: "system", message: "Maya's phone battery below 15%.", timestamp: "2h ago", isRead: true },
];

export const mockContentFilters: ContentFilter[] = [
  { id: "cf1", category: "Adult Content", isEnabled: true, level: "strict" },
  { id: "cf2", category: "Violence", isEnabled: true, level: "high" },
  { id: "cf3", category: "Gambling", isEnabled: true, level: "strict" },
  { id: "cf4", category: "Social Media", isEnabled: true, level: "medium" },
  { id: "cf5", category: "Drugs & Alcohol", isEnabled: true, level: "strict" },
  { id: "cf6", category: "Profanity", isEnabled: true, level: "high" },
];

export const mockBlockedWords: BlockedWord[] = [
  { id: "bw1", word: "inappropriate1" },
  { id: "bw2", word: "badword2" },
  { id: "bw3", word: "explicit3" },
];

export const mockSchedule: ScreenTimeSchedule[] = [
  { day: "Monday", startTime: "07:00", endTime: "20:00", limitMinutes: 120 },
  { day: "Tuesday", startTime: "07:00", endTime: "20:00", limitMinutes: 120 },
  { day: "Wednesday", startTime: "07:00", endTime: "20:00", limitMinutes: 120 },
  { day: "Thursday", startTime: "07:00", endTime: "20:00", limitMinutes: 120 },
  { day: "Friday", startTime: "07:00", endTime: "21:00", limitMinutes: 150 },
  { day: "Saturday", startTime: "08:00", endTime: "21:00", limitMinutes: 180 },
  { day: "Sunday", startTime: "08:00", endTime: "20:00", limitMinutes: 150 },
];

export const weeklyUsageData = [
  { day: "Mon", hours: 1.5 },
  { day: "Tue", hours: 2.0 },
  { day: "Wed", hours: 1.8 },
  { day: "Thu", hours: 2.2 },
  { day: "Fri", hours: 2.5 },
  { day: "Sat", hours: 3.0 },
  { day: "Sun", hours: 2.1 },
];

export const categoryUsageData = [
  { name: "Gaming", value: 40, fill: "hsl(32, 95%, 52%)" },
  { name: "Education", value: 25, fill: "hsl(0, 0%, 20%)" },
  { name: "Entertainment", value: 20, fill: "hsl(0, 0%, 55%)" },
  { name: "Social", value: 15, fill: "hsl(0, 0%, 75%)" },
];

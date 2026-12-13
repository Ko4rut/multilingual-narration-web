import {
  AudioLines,
  Files,
  Languages,
  LayoutDashboard,
  Map,
  MapPin,
  Package,
  Settings,
  ShieldCheck,
  Tags,
  Users,
} from "lucide-react";

export const navigation = [
  { label: "Overview", items: [
    { href: "/dashboard", label: "Dashboard", glyph: LayoutDashboard, permission: ["Listening Analytics", "read"] }
  ] },
  { label: "Content", items: [
    { href: "/pois", label: "POI Management", glyph: MapPin, permission: ["POI Management", "read"] },
    { href: "/poi-content", label: "POIs Content Management", glyph: Files, permission: ["Narration Content Management", "read"] },
    { href: "/audio", label: "Audio Management", glyph: AudioLines, permission: ["Narration Content Management", "read"] },
    { href: "/offline-packages", label: "Offline Packages", glyph: Package, permission: ["Offline Package Management", "read"] },
  ] },
  { label: "Catalog", items: [
    { href: "/languages", label: "Language Management", glyph: Languages, permission: ["Language Management", "read"] },
    { href: "/regions", label: "Regions", glyph: Map },
    { href: "/poi-categories", label: "POI Categories", glyph: Tags, permission: ["POI Management", "read"] },
  ] },
  { label: "System", items: [
    { href: "/users", label: "User Management", glyph: Users, permission: ["User Management", "read"] },
    { href: "/roles", label: "Access Control", glyph: ShieldCheck, permission: ["User Management", "read"] },
  ] },
  { label: "Settings", items: [{ href: "/settings", label: "General Settings", glyph: Settings }] },
] as const;

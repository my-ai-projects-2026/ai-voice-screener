import { Link, useLocation } from "@tanstack/react-router";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "../ui/sidebar";
import {
  BarChart2,
  FileText,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";
import { cn } from "#/lib/utils";

const mainNav = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Candidates", href: "/admin/candidates", icon: Users },
  { name: "Templates", href: "/admin/templates", icon: FileText },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart2 },
];

/** Shared active-indicator dot */
const ActiveDot = () => (
  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#6bd8cb] shadow-[0_0_6px_rgba(107,216,203,0.8)]" />
);

/**
 * AppSidebarMenu Component
 */
export const AppSidebarMenu = () => {
  const location = useLocation();

  return (
    <SidebarMenu className="gap-0.5 px-3 mt-2">
      <SidebarGroupLabel className="px-3 mb-2 text-[10px] font-semibold tracking-[0.12em] uppercase text-white/25 select-none">
        Navigation
      </SidebarGroupLabel>

      {mainNav.map((item) => {
        const isActive = location.pathname.startsWith(item.href);

        return (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton
              asChild
              isActive={isActive}
              tooltip={item.name}
              className={cn(
                // Base layout & transition
                "h-9 rounded-lg px-3 text-[13px] font-medium transition-all duration-150 cursor-pointer",
                // Default (idle) — uses sidebar CSS vars
                "text-white/45 hover:text-white/80 hover:bg-white/[0.06]",
                // Active state overrides — teal highlight pill
                isActive &&
                  "!text-[#6bd8cb] !bg-[#006a61]/[0.22] shadow-[inset_0_0_0_1px_rgba(107,216,203,0.12)] hover:!bg-[#006a61]/30",
              )}
            >
              <Link to={item.href} className="flex items-center gap-3">
                <item.icon
                  className={cn(
                    "w-4 h-4 shrink-0 transition-colors duration-150",
                    isActive ? "text-[#6bd8cb]" : "text-white/30",
                  )}
                />
                <span className="tracking-[0.01em]">{item.name}</span>
                {isActive && <ActiveDot />}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}

      {/* Divider before settings */}
      <div className="my-3">
        <SidebarSeparator className="bg-white/[0.07]" />
      </div>

      {/* Settings */}
      {(() => {
        const isActive = location.pathname.startsWith("/admin/settings");
        return (
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive}
              tooltip="Settings"
              className={cn(
                "h-9 rounded-lg px-3 text-[13px] font-medium transition-all duration-150 cursor-pointer",
                "text-white/45 hover:text-white/80 hover:bg-white/[0.06]",
                isActive &&
                  "!text-[#6bd8cb] !bg-[#006a61]/[0.22] shadow-[inset_0_0_0_1px_rgba(107,216,203,0.12)] hover:!bg-[#006a61]/30",
              )}
            >
              <Link to="/admin/settings" className="flex items-center gap-3">
                <Settings
                  className={cn(
                    "w-4 h-4 shrink-0 transition-colors duration-150",
                    isActive ? "text-[#6bd8cb]" : "text-white/30",
                  )}
                />
                <span className="tracking-[0.01em]">Settings</span>
                {isActive && <ActiveDot />}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })()}
    </SidebarMenu>
  );
};

/**
 * AppSidebar Component — dark navy shell, Resonance design system
 */
export const AppSidebar = () => {
  return (
    <Sidebar>
      {/* ── Logo ────────────────────────────────── */}
      <SidebarHeader className=" flex items-center px-2 border-b border-white/[0.07] shrink-0">
        <div className="flex items-center gap-2.5">
          {/* Icon mark */}
          <div className="w-7 h-7 rounded-md bg-[#006a61] flex items-center justify-center shadow-[0_0_14px_rgba(0,106,97,0.45)]">
            <span className="text-white text-xs font-black leading-none tracking-tight">
              S
            </span>
          </div>
          {/* Wordmark */}
          <span className="text-[15px] font-bold text-white/90 tracking-tight">
            Screener<span className="text-[#6bd8cb]">.AI</span>
          </span>
        </div>
      </SidebarHeader>

      {/* ── Navigation ──────────────────────────── */}
      <SidebarContent className="py-4">
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <AppSidebarMenu />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* ── User Footer ─────────────────────────── */}
      <SidebarFooter className="border-t border-white/[0.07] p-4">
        <button
          type="button"
          className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/[0.06] transition-colors duration-150 text-left"
        >
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#006a61] to-[#003d37] flex items-center justify-center text-white font-bold text-xs shrink-0 ring-1 ring-white/[0.12]">
            JS
          </div>
          {/* Name & role */}
          <div className="flex flex-col min-w-0">
            <span className="text-[13px] font-semibold text-white/85 truncate leading-tight">
              John Smith
            </span>
            <span className="text-[11px] text-white/30 leading-tight mt-0.5">
              Administrator
            </span>
          </div>
          {/* Online indicator */}
          <div className="ml-auto w-2 h-2 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_5px_rgba(52,211,153,0.7)]" />
        </button>
      </SidebarFooter>
    </Sidebar>
  );
};

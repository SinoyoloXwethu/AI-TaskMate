import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  LayoutDashboard, Mail, FileText, ListChecks, Search, MessageCircle,
  Calendar, Bell, Settings, Menu, X, Moon, Sun, BookOpen, FolderSearch,
  Clock, Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { currentUser, notifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/email", label: "Smart Email Generator", icon: Mail },
  { to: "/notes", label: "Meeting Notes Summarizer", icon: FileText },
  { to: "/planner", label: "AI Task Planner", icon: ListChecks },
  { to: "/research", label: "AI Research Assistant", icon: Search },
  { to: "/chat", label: "AI Chatbot", icon: MessageCircle },
  { to: "/knowledge", label: "AI Knowledge Hub", icon: BookOpen },
  { to: "/documents", label: "Document Search", icon: FolderSearch },
  { to: "/coach", label: "Time Management Coach", icon: Clock },
  { to: "/calendar", label: "Team Calendar", icon: Calendar },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };
  return { dark, toggle };
}

export function AppLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const unread = notifications.filter((n) => n.unread).length;

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar">
        <SidebarContent pathname={pathname} />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 z-50 w-72 flex flex-col border-r border-sidebar-border bg-sidebar lg:hidden"
            >
              <SidebarContent pathname={pathname} onClose={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 border-b border-border bg-background/80 backdrop-blur-xl">
          <div className="h-full px-4 sm:px-6 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-md hover:bg-muted"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0 hidden sm:block">
              <h1 className="text-sm font-semibold truncate">Welcome back, {currentUser.name.split(" ")[0]}</h1>
              <p className="text-xs text-muted-foreground truncate">
                {new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
              </p>
            </div>
            <div className="flex items-center gap-2 justify-end col-start-3">
              <button onClick={toggle} className="p-2 rounded-md hover:bg-muted" aria-label="Toggle theme">
                {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <div className="relative">
                <button
                  onClick={() => setNotifOpen((v) => !v)}
                  className="relative p-2 rounded-md hover:bg-muted"
                  aria-label="Notifications"
                >
                  <Bell className="h-5 w-5" />
                  {unread > 0 && (
                    <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-pink" />
                  )}
                </button>
                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                      className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-border bg-popover shadow-card overflow-hidden"
                    >
                      <div className="p-3 border-b border-border flex items-center justify-between">
                        <span className="font-semibold text-sm">Notifications</span>
                        <span className="text-xs text-muted-foreground">{unread} unread</span>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map((n) => (
                          <div key={n.id} className={cn("p-3 border-b border-border last:border-0 hover:bg-muted/50", n.unread && "bg-accent/30")}>
                            <div className="flex items-start gap-2">
                              <span className={cn("mt-1.5 h-2 w-2 rounded-full shrink-0", n.unread ? "bg-pink" : "bg-muted-foreground/40")} />
                              <div className="min-w-0">
                                <p className="text-sm font-medium truncate">{n.title}</p>
                                <p className="text-xs text-muted-foreground line-clamp-2">{n.body}</p>
                                <p className="text-xs text-muted-foreground/70 mt-1">{n.time}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-border ml-1">
                <div className="h-9 w-9 rounded-full gradient-primary text-primary-foreground grid place-items-center text-sm font-semibold">
                  {currentUser.initials}
                </div>
                <div className="text-xs leading-tight">
                  <div className="font-semibold">{currentUser.name}</div>
                  <div className="text-muted-foreground">{currentUser.role}</div>
                </div>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}

function SidebarContent({ pathname, onClose }: { pathname: string; onClose?: () => void }) {
  return (
    <>
      <div className="h-16 px-5 flex items-center justify-between border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2 min-w-0">
          <div className="h-9 w-9 rounded-xl gradient-primary grid place-items-center shadow-glow">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold tracking-tight">AI Task Mate</div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Workplace OS</div>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} className="p-1.5 rounded-md hover:bg-sidebar-accent lg:hidden">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {nav.map((item) => {
          const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-glow"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-sidebar-border">
        <div className="rounded-xl gradient-hero p-4 text-primary-foreground">
          <div className="text-xs font-semibold uppercase tracking-wider opacity-80">Pro Tip</div>
          <p className="text-sm mt-1 leading-snug">Try the AI Chatbot for instant productivity boosts.</p>
        </div>
      </div>
    </>
  );
}

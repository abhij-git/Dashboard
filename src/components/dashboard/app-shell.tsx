"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, Menu, Sparkles } from "lucide-react";

import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

function PageTitle() {
  const pathname = usePathname();
  const title =
    pathname === "/timeline"
      ? "Initiative Timeline"
      : pathname === "/projects"
        ? "Projects"
        : pathname === "/insights"
          ? "Insights"
          : "Overview";

  return <h1 className="text-lg font-semibold tracking-tight">{title}</h1>;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div
      className={cn(
        "min-h-dvh bg-background",
        "bg-[radial-gradient(1200px_circle_at_20%_-10%,hsl(var(--primary)/0.12),transparent_40%),radial-gradient(900px_circle_at_90%_10%,hsl(var(--chart-2)/0.18),transparent_35%)]",
      )}
    >
      <div className="mx-auto flex min-h-dvh w-full max-w-screen-2xl">
        <aside className="hidden w-72 shrink-0 border-r bg-sidebar/60 backdrop-blur md:block">
          <div className="flex h-16 items-center gap-3 px-5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-sidebar-accent text-sidebar-accent-foreground">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">Student AI Initiative</div>
              <div className="text-xs text-muted-foreground">0 → 1 launch</div>
            </div>
          </div>
          <Separator />
          <div className="p-4">
            <SidebarNav />
          </div>
          <div className="mt-auto px-4 pb-4">
            <div className="rounded-xl border bg-card p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Sparkles className="h-4 w-4 text-primary" />
                Demo-ready UI
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Smooth animations, interactive charts, and polished components
                for presentations.
              </p>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/70 px-4 backdrop-blur md:px-6">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Open navigation"
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0">
                <SheetHeader className="px-5 py-4">
                  <SheetTitle className="flex items-center gap-2">
                    <div className="grid h-9 w-9 place-items-center rounded-xl bg-sidebar-accent text-sidebar-accent-foreground">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div className="text-left leading-tight">
                      <div className="text-sm font-semibold">
                        Student AI Initiative
                      </div>
                      <div className="text-xs text-muted-foreground">
                        0 → 1 launch
                      </div>
                    </div>
                  </SheetTitle>
                </SheetHeader>
                <Separator />
                <div className="p-4">
                  <SidebarNav onNavigate={() => setMobileOpen(false)} />
                </div>
              </SheetContent>
            </Sheet>

            <div className="flex min-w-0 flex-1 items-center gap-3">
              <PageTitle />
              <div className="hidden h-5 w-px bg-border md:block" />
              <p className="hidden truncate text-sm text-muted-foreground md:block">
                Student-led initiative dashboard
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/overview"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "hidden sm:inline-flex",
                )}
              >
                View Overview
              </Link>
              <Link
                href="/timeline"
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                Launch Plan
              </Link>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 md:px-6">{children}</main>
        </div>
      </div>
    </div>
  );
}


import type { Metadata } from "next";
import Link from "next/link";
import { BriefcaseBusiness, FileText, LayoutDashboard, LineChart, PenLine, Settings } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Job Application Tracker",
  description: "Track applications, resumes, AI cover letters, and job search analytics."
};

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/applications", label: "Applications", icon: BriefcaseBusiness },
  { href: "/resumes", label: "Resumes", icon: FileText },
  { href: "/cover-letters", label: "Cover Letters", icon: PenLine },
  { href: "/analytics", label: "Analytics", icon: LineChart },
  { href: "/settings", label: "Settings", icon: Settings }
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-card px-4 py-5 lg:block">
            <Link href="/dashboard" className="flex items-center gap-3 px-2 text-lg font-semibold">
              <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <BriefcaseBusiness className="size-5" />
              </span>
              JobPilot AI
            </Link>
            <nav className="mt-8 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <item.icon className="size-4" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>
          <main className="lg:pl-64">
            <header className="sticky top-0 z-10 border-b bg-background/90 px-4 py-3 backdrop-blur lg:hidden">
              <Link href="/dashboard" className="font-semibold">
                JobPilot AI
              </Link>
            </header>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

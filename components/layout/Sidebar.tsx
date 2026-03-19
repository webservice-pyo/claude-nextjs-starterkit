"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { sidebarNav } from "@/types/nav"
import { cn } from "@/lib/utils"

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex w-64 flex-col gap-4 fixed left-0 top-14 h-[calc(100vh-56px)] border-r border-border/40 bg-background/95 overflow-y-auto">
      <div className="space-y-4 p-6">
        {sidebarNav.map((section) => (
          <div key={section.href} className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase">
              {section.title}
            </h3>
            <nav className="space-y-1">
              {section.items?.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "block px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent/50"
                  )}
                >
                  {item.title}
                </Link>
              ))}
            </nav>
          </div>
        ))}
      </div>
    </aside>
  )
}

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, ShoppingBag, User, LogOut } from "lucide-react"

import { Button } from "@/components/ui/button"

import { cn } from "@/lib/utils"

interface DashboardSidebarProps {
  className?: string
}

export function DashboardSidebar({ className }: DashboardSidebarProps) {
  const pathname = usePathname()
  const handleLogout = async () => {
    try {
       await fetch("http://localhost:8080/api/v1/auth/logout", { method: "POST" });
       window.location.href = "/login";
    } catch (e) {
       console.error("Logout failed", e);
       window.location.href = "/login";
    }
  }

  const links = [
    {
      href: "/dashboard",
      label: "Overview",
      icon: Home,
    },
    {
      href: "/dashboard/orders",
      label: "Orders",
      icon: ShoppingBag,
    },
    {
      href: "/dashboard/profile",
      label: "Profile",
      icon: User,
    },
  ]

  return (
    <div className={cn("pb-12 h-full border-r bg-background", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            Dashboard
          </h2>
          <div className="space-y-1">
            {links.map((link) => (
              <Button
                key={link.href}
                variant={pathname === link.href ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  pathname === link.href && "bg-secondary"
                )}
                asChild
              >
                <Link href={link.href}>
                  <link.icon className="mr-2 h-4 w-4" />
                  {link.label}
                </Link>
              </Button>
            ))}
          </div>
        </div>
        <div className="px-3 py-2">
           <Separator className="mb-4 mx-4" />
           <div className="px-4">
             <Button 
               variant="ghost" 
               className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
               onClick={handleLogout}
             >
               <LogOut className="mr-2 h-4 w-4" />
               Log out
             </Button>
           </div>
        </div>
      </div>
    </div>
  )
}

import { Separator } from "@/components/ui/separator"

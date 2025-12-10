"use client"

import { useState, useEffect } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Header } from "@/components/header"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1 flex container mx-auto px-4 py-6 md:gap-8">
           {/* Render specific static parts or skeletons if needed, but for ID consistency just returning simplified structure is safer */}
           <div className="hidden md:block w-[200px] lg:w-[240px] shrink-0" />
           <main className="flex-1 min-w-0">
             {children}
           </main>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1 flex container mx-auto px-4 py-6 md:gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-[200px] lg:w-[240px] shrink-0">
          <DashboardSidebar />
        </aside>
        
        {/* Mobile Sidebar Trigger */}
        <div className="md:hidden absolute top-20 left-4 z-40">
           {/* Usually header covers mobile nav, but for dashboard specific sub-nav we might need a sheet */}
           {/* However, since Header already has mobile menu, we might just put links there? 
               For now let's rely on the main Header, but ideally DashboardSidebar links should be accessible.
               Let's add a sub-header for mobile dashboard nav.
           */}
        </div>

        <main className="flex-1 min-w-0">
          <div className="md:hidden mb-6">
            <Sheet>
               <SheetTrigger asChild>
                 <Button variant="outline" size="sm">
                   <Menu className="mr-2 h-4 w-4" />
                   Dashboard Menu
                 </Button>
               </SheetTrigger>
               <SheetContent side="left" className="w-[240px] p-0">
                 <DashboardSidebar />
               </SheetContent>
            </Sheet>
          </div>
          {children}
        </main>
      </div>
    </div>
  )
}

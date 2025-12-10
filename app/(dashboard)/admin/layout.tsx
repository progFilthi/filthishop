"use client"

import { AdminSidebar } from "@/components/admin-sidebar"
import { Header } from "@/components/header"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1 flex container mx-auto px-4 py-6 md:gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-[200px] lg:w-[240px] shrink-0">
          <AdminSidebar />
        </aside>

        <main className="flex-1 min-w-0">
          <div className="md:hidden mb-6">
            <Sheet>
               <SheetTrigger asChild>
                 <Button variant="outline" size="sm">
                   <Menu className="mr-2 h-4 w-4" />
                   Admin Menu
                 </Button>
               </SheetTrigger>
               <SheetContent side="left" className="w-[240px] p-0">
                 <AdminSidebar />
               </SheetContent>
            </Sheet>
          </div>
          {children}
        </main>
      </div>
    </div>
  )
}

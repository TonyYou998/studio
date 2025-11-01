import {
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { UserNav } from "./user-nav"

export function AppHeader() {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6 sticky top-0 z-30">
        <SidebarTrigger className="md:hidden" />
        <div className="w-full flex-1">
            {/* Can add breadcrumbs or page title here */}
        </div>
        <UserNav />
    </header>
  )
}

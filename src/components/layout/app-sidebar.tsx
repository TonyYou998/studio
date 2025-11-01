

'use client'
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from "@/components/ui/sidebar"
import { Logo } from "@/components/logo"
import { History, Home, Shield } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/context/auth-context"

const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: Home, admin: false },
    { href: "/dashboard/history", label: "History", icon: History, admin: false },
    { href: "/admin", label: "Admin", icon: Shield, admin: true },
]

export function AppSidebar() {
  const pathname = usePathname()
  const { user } = useAuth();

  if (!user) {
    return null; // Or a loading state
  }

  return (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarMenu>
        {menuItems.map((item) => (
            (!item.admin || (item.admin && user.role === 'admin')) && (
                <SidebarMenuItem key={item.href}>
                    <Link href={item.href} legacyBehavior passHref>
                        <SidebarMenuButton
                            isActive={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')}
                            tooltip={item.label}
                        >
                            <item.icon />
                            <span>{item.label}</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
            )
        ))}
      </SidebarMenu>
    </>
  )
}

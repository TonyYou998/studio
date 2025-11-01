
'use client'
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from "@/components/ui/sidebar"
import { Logo } from "@/components/logo"
import { History, Home } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: Home },
    { href: "/dashboard/history", label: "History", icon: History },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarMenu>
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
             <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                >
                    <item.icon />
                    <span>{item.label}</span>
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </>
  )
}

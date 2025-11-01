

'use client'
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from "@/components/ui/sidebar"
import { Logo } from "@/components/logo"
import { History, Home, Shield, UserCog, Briefcase } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/context/auth-context"

const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: Home, roles: ['user', 'admin'] },
    { href: "/dashboard/history", label: "History", icon: History, roles: ['user', 'admin', 'teller', 'manager'] },
    { href: "/teller", label: "Teller Dashboard", icon: UserCog, roles: ['teller'] },
    { href: "/manager", label: "Manager Dashboard", icon: Briefcase, roles: ['manager'] },
    { href: "/admin", label: "Admin", icon: Shield, roles: ['admin'] },
]

export function AppSidebar() {
  const pathname = usePathname()
  const { user } = useAuth();

  if (!user) {
    return null; // Or a loading state
  }

  const isTeller = user.role === 'teller';
  const isManager = user.role === 'manager';

  return (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarMenu>
        {menuItems.map((item) => {
            if ((isTeller || isManager) && item.href === '/dashboard') {
                return null;
            }

            const targetHref = isManager && item.href === '/manager' ? '/manager' : item.href;
            const finalLabel = isManager && item.href === '/manager' ? 'Dashboard' : item.label;
            const finalIcon = isManager && item.href === '/manager' ? Home : item.icon;
            
            return (item.roles.includes(user.role)) && (
                <SidebarMenuItem key={item.href}>
                    <Link href={targetHref} legacyBehavior passHref>
                        <SidebarMenuButton
                            isActive={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')}
                            tooltip={finalLabel}
                        >
                            <finalIcon />
                            <span>{finalLabel}</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
            )
        })}
      </SidebarMenu>
    </>
  )
}

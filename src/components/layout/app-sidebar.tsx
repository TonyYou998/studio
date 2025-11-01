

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
    { href: "/dashboard", label: "Dashboard", icon: Home, roles: ['user'] },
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
  const isAdmin = user.role === 'admin';

  return (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarMenu>
        {menuItems.map((item) => {
            if ((isTeller || isManager || isAdmin) && item.href === '/dashboard') {
                return null;
            }

            let targetHref = item.href;
            let finalLabel = item.label;
            let finalIcon = item.icon;

            if (isManager && item.href === '/manager') {
                finalLabel = 'Dashboard';
                finalIcon = Home;
            } else if (isAdmin && item.href === '/admin') {
                finalLabel = 'Dashboard';
                finalIcon = Home;
            }
            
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

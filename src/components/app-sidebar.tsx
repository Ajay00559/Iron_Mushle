import * as React from "react";
import { BotIcon, Command, LifeBuoy } from "lucide-react";

import { NavMain } from "@/components/nav-main";

import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const data = {
  user: {
    name: "Super Admin",
    email: "e-procurement@gmail.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Payout",
      url: "payout",
      isActive: false,
      icon: BotIcon,
      items: [
       
        {
          title: "Onboard Merchant",
          url: "/payout/merchant/onboard",
        },
        {
          title: "View Merchant",
          url: "/payout/merchant/view",
        },
        {
          title: "View Transection",
          url: "/payout/view",
        },
      ],
    },
    {
      title: "Payin",
      url: "payout",
      isActive: false,
      icon: BotIcon,
      items: [
        {
          title: "Onboard Merchant",
          url: "/payin/merchant/onboard",
        },
        {
          title: "View Merchant",
          url: "/payin/merchant/view",
        },
        {
          title: "View Transection",
          url: "/payin/view",
        },
      ],
    },
    {
      title: "Encryption Check",
      url: "encryptioncheck",
      isActive: false,

      icon: LifeBuoy,
      items: [
        {
          title: "Payin",
          url: "/encryptioncheck/payin",
        },
      ],
    },
  ],
  // navSecondary: [
  //   {
  //     title: "Support",
  //     url: "#",
  //     icon: LifeBuoy,
  //   },
  //   {
  //     title: "Feedback",
  //     url: "#",
  //     icon: Send,
  //   },
  // ],
  // projects: [
  //   {
  //     name: "Design Engineering",
  //     url: "#",
  //     icon: Frame,
  //   },
  //   {
  //     name: "Sales & Marketing",
  //     url: "#",
  //     icon: PieChart,
  //   },
  //   {
  //     name: "Travel",
  //     url: "#",
  //     icon: Map,
  //   },
  // ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">Super Admin</span>
                  <span className="truncate text-xs">E-Procurement</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavProjects projects={data.projects} />
        <NavSecondary items={data.navSecondary} className="mt-auto" /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}

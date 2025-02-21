// import localFont from "next/font/local";
import { AppSidebar } from "@/components/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@radix-ui/react-separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import ThemeToggle from "@/components/theme-toggle";
import { Card } from "@/components/ui/card";
import { PopupProvider } from "@/components/CustomPopup";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { Loader } from "@/components/Loader";
import { useSelector } from "react-redux";
// const geistSans = localFont({
//   src: "./fonts/GeistVF.woff",
//   variable: "--font-geist-sans",
//   weight: "100 900",
// });
// const geistMono = localFont({
//   src: "./fonts/GeistMonoVF.woff",
//   variable: "--font-geist-mono",
//   weight: "100 900",
// });

export const RootLayout = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const loading = useSelector((state: { utils: { loading: boolean } }) => state.utils.loading);

  useEffect(() => {
    const token = Cookies.get("access_token");
    setIsLoggedIn(!!token);

    if (!token) {
      navigate("/login");
    }
  }, [pathname]);

  return (
    isLoggedIn && (
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 justify-between">
            <div className="flex items-center gap-2 px-4">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="mr-2 h-4" />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem className="hidden md:block">
                    <BreadcrumbLink href="#">
                      Building Your Application
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator className="hidden md:block" />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            
            <div className="flex items-center gap-2 px-4">
              <ThemeToggle />
            </div>
          </header>
          <Card className="min-h-80 flex flex-1 flex-col gap-4 md:p-3 pt-0 outletDesign rounded-2xl">
            <div className="flex min-h-[80vh] w-full items-start justify-center">
              {loading ? <Loader /> : null}
              <PopupProvider>
                {" "}
                <Outlet />
              </PopupProvider>
            </div>
          </Card>
        </SidebarInset>
      </SidebarProvider>
    )
  );
};

import { Providers } from "@/app/providers";
import { DashboardHeader } from "@/components/dashboard/header";
import { MainSidebar } from "@/components/dashboard/main-sidebar";
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Providers>
      <SidebarProvider>
        <Sidebar>
          <MainSidebar />
        </Sidebar>
        <SidebarInset>
          <div className="flex flex-col min-h-screen">
            <DashboardHeader />
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
              {children}
            </main>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </Providers>
  );
}

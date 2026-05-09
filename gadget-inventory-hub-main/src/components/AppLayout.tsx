import { Outlet } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import MobileNav from "./MobileNav";
import VoltChat from "./VoltChat";

const AppLayout = () => (
  <div className="min-h-screen bg-background">
    <AppSidebar />
    <MobileNav />
    <main className="pb-20 lg:ml-60 lg:pb-0">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Outlet />
      </div>
    </main>
    <VoltChat />
  </div>
);

export default AppLayout;

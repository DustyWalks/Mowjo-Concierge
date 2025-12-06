import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { ServiceStatus } from "@/components/service-status";
import { MowjoChat } from "@/components/mowjo-chat";
import backgroundTexture from "@assets/generated_images/subtle_background_texture_with_snow_and_grass_elements.png";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-sans relative overflow-hidden">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 opacity-40 pointer-events-none mix-blend-multiply"
        style={{ 
          backgroundImage: `url(${backgroundTexture})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      <div className="relative z-10 h-screen flex p-4 md:p-6 gap-6 max-w-[1600px] mx-auto">
        {/* Left Sidebar - Navigation */}
        <aside className="w-64 hidden md:block bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50">
          <DashboardSidebar />
        </aside>

        {/* Main Chat Area */}
        <main className="flex-1 flex flex-col min-w-0">
          <header className="mb-6">
            <h1 className="text-2xl font-bold text-foreground tracking-tight">Concierge Dashboard</h1>
            <p className="text-muted-foreground">Manage your property services with Mowjo.</p>
          </header>
          <div className="flex-1 min-h-0">
            <MowjoChat />
          </div>
        </main>

        {/* Right Sidebar - Status & Addons */}
        <aside className="w-80 hidden lg:block">
          <ServiceStatus />
        </aside>
      </div>
    </div>
  );
}
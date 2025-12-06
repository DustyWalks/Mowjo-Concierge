import { User, Settings, CreditCard, Calendar, Home, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function DashboardSidebar() {
  return (
    <div className="h-full flex flex-col p-4 gap-4">
      <div className="p-2">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary/20">
            M
          </div>
          <span className="font-bold text-xl tracking-tight">Mowjo</span>
        </div>

        <div className="space-y-1">
          <Button variant="ghost" className="w-full justify-start gap-3 text-primary font-medium bg-primary/5">
            <Home className="w-4 h-4" />
            Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
            <Calendar className="w-4 h-4" />
            Schedule
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
            <CreditCard className="w-4 h-4" />
            Billing
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
            <Settings className="w-4 h-4" />
            Settings
          </Button>
        </div>
      </div>

      <div className="mt-auto space-y-4">
        <div className="bg-gradient-to-br from-chart-1/10 to-chart-2/10 p-4 rounded-xl border border-white/50">
          <p className="text-xs font-semibold text-primary mb-1">Subscription Active</p>
          <p className="text-sm text-muted-foreground mb-3">Premium Plan</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-foreground">$188</span>
            <span className="text-xs text-muted-foreground">/mo</span>
          </div>
        </div>

        <Separator />

        <div className="flex items-center gap-3 p-2">
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
            <User className="w-4 h-4 text-gray-600" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">Sarah Anderson</p>
            <p className="text-xs text-muted-foreground truncate">sarah@example.com</p>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
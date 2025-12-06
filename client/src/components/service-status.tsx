import { Cloud, Wind, Thermometer, MapPin, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ADDONS, MOCK_USER, BASE_SUBSCRIPTION } from "@/lib/data";

export function ServiceStatus() {
  return (
    <div className="h-full flex flex-col gap-6 p-1">
      {/* Weather Widget */}
      <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg shadow-blue-500/20">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h4 className="text-blue-100 font-medium flex items-center gap-2 text-sm">
                <MapPin className="w-3 h-3" /> Edmonton, AB
              </h4>
              <p className="text-3xl font-bold mt-1">-12°C</p>
              <p className="text-blue-100 text-sm">Feels like -18°C</p>
            </div>
            <Cloud className="w-10 h-10 text-blue-100" />
          </div>
          <div className="flex gap-4 text-sm text-blue-100 border-t border-white/20 pt-4">
            <div className="flex items-center gap-1">
              <Wind className="w-3 h-3" /> 15km/h
            </div>
            <div className="flex items-center gap-1">
              <Cloud className="w-3 h-3" /> Snow warning
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Service */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Upcoming Service</h3>
        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-2">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Confirmed</Badge>
              <span className="text-sm text-muted-foreground">Tomorrow</span>
            </div>
            <p className="font-semibold text-foreground">Snow Clearing & Ice Melt</p>
            <p className="text-sm text-muted-foreground mt-1">9:00 AM - 10:30 AM</p>
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {MOCK_USER.address}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Available Add-ons */}
      <div className="flex-1 min-h-0 flex flex-col">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Available Add-ons</h3>
        <ScrollArea className="flex-1 pr-4">
          <div className="space-y-3 pb-4">
            {ADDONS.map((addon) => {
              const isActive = MOCK_USER.activeAddons.includes(addon.id);
              const Icon = addon.icon;
              
              return (
                <div 
                  key={addon.id}
                  className={`p-3 rounded-xl border transition-all duration-200 group hover:shadow-md ${
                    isActive 
                      ? "bg-primary/5 border-primary/20" 
                      : "bg-white hover:border-primary/30 border-transparent shadow-sm"
                  }`}
                >
                  <div className="flex gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      isActive ? "bg-primary text-white" : "bg-gray-100 text-gray-500 group-hover:bg-primary/10 group-hover:text-primary"
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium text-sm truncate">{addon.name}</h4>
                        {isActive && <Check className="w-4 h-4 text-primary shrink-0" />}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2 my-1">{addon.description}</p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-xs font-semibold">${addon.price}/{addon.interval === 'month' ? 'mo' : 'visit'}</span>
                        {!isActive && (
                          <Button size="sm" variant="ghost" className="h-6 text-xs hover:bg-primary hover:text-white">
                            <Plus className="w-3 h-3 mr-1" /> Add
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
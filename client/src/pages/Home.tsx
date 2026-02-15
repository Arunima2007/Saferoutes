import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { useCalculateRoutes } from "@/hooks/use-routes";
import { MapPin, Navigation, Search, Menu, X, Shield, Settings } from "lucide-react";
import Map from "@/components/Map";
import { RouteCard } from "@/components/RouteCard";
import { ReportDialog } from "@/components/ReportDialog";
import { motion, AnimatePresence } from "framer-motion";

// Types matching schema
import type { RouteOption } from "@shared/schema";

export default function Home() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [routes, setRoutes] = useState<RouteOption[]>([]);
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const { toast } = useToast();
  const calculateRoutes = useCalculateRoutes();

  // Mock initial coordinates (NYC)
  const [mapCenter] = useState<[number, number]>([40.7128, -74.0060]);
  const [originCoords, setOriginCoords] = useState<[number, number] | undefined>(undefined);
  const [destCoords, setDestCoords] = useState<[number, number] | undefined>(undefined);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination) {
      toast({
        title: "Missing Info",
        description: "Please enter both start and end locations.",
        variant: "destructive",
      });
      return;
    }

    try {
      const data = await calculateRoutes.mutateAsync({ origin, destination });
      setRoutes(data.routes);
      if (data.routes.length > 0) {
        setSelectedRouteId(data.routes[0].id);
        
        // Update map markers based on the first route points
        const firstRoute = data.routes[0];
        if (firstRoute.path.length > 0) {
          setOriginCoords([firstRoute.path[0].lat, firstRoute.path[0].lng]);
          setDestCoords([firstRoute.path[firstRoute.path.length - 1].lat, firstRoute.path[firstRoute.path.length - 1].lng]);
        }
      }
      // On mobile, close sidebar partially to show map? Or scroll to results.
      if (window.innerWidth < 768) setIsSidebarOpen(false);
      
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to calculate routes. Please try again.",
        variant: "destructive",
      });
    }
  };

  const selectedRoute = routes.find(r => r.id === selectedRouteId);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background relative">
      {/* Mobile Header / Toggle */}
      <div className="absolute top-4 left-4 z-50 md:hidden">
        <Button 
          variant="secondary" 
          size="icon" 
          className="shadow-md rounded-full"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {/* Floating Sidebar (Left Panel) */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.div 
            initial={{ x: -320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -320, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-y-0 left-0 z-40 w-full md:w-[400px] bg-white/95 backdrop-blur-md shadow-2xl border-r border-border flex flex-col"
          >
            {/* Logo Header */}
            <div className="p-6 border-b border-border/50 bg-gradient-to-r from-primary/5 via-transparent to-transparent">
              <div className="flex items-center gap-2 mb-1">
                <div className="bg-primary rounded-lg p-1.5 shadow-lg shadow-primary/25">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-2xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-700">
                  SafeRoute AI
                </h1>
              </div>
              <p className="text-sm text-muted-foreground ml-9">Navigate with confidence.</p>
            </div>

            {/* Input Form */}
            <div className="p-6 space-y-4">
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="space-y-3 relative">
                  {/* Connecting Line */}
                  <div className="absolute left-[15px] top-[38px] bottom-[38px] w-0.5 bg-border -z-10" />

                  <div className="relative group">
                    <div className="absolute left-3 top-3 w-2.5 h-2.5 rounded-full border-2 border-blue-500 bg-white z-10" />
                    <Input 
                      placeholder="Start Location" 
                      className="pl-9 h-12 rounded-xl bg-slate-50 border-slate-200 focus:bg-white transition-all shadow-sm"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                    />
                  </div>

                  <div className="relative group">
                    <div className="absolute left-3 top-3 w-2.5 h-2.5 rounded-full border-2 border-red-500 bg-white z-10" />
                    <Input 
                      placeholder="Destination" 
                      className="pl-9 h-12 rounded-xl bg-slate-50 border-slate-200 focus:bg-white transition-all shadow-sm"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  disabled={calculateRoutes.isPending}
                  className="w-full h-12 rounded-xl text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-[0.98]"
                >
                  {calculateRoutes.isPending ? (
                    <span className="flex items-center gap-2">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      >
                        <Settings className="w-4 h-4" /> 
                      </motion.div>
                      Calculating safest path...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Search className="w-4 h-4" /> Find Safe Route
                    </span>
                  )}
                </Button>
              </form>
            </div>

            {/* Results Area */}
            <div className="flex-1 overflow-hidden relative">
              <div className="absolute inset-0 bg-slate-50/50" />
              <ScrollArea className="h-full relative px-6 pb-6">
                {routes.length === 0 && !calculateRoutes.isPending && (
                  <div className="flex flex-col items-center justify-center h-64 text-center text-muted-foreground">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                      <Navigation className="w-8 h-8 text-slate-300" />
                    </div>
                    <p className="font-medium">Ready to explore?</p>
                    <p className="text-sm mt-1">Enter locations to find safe routes.</p>
                  </div>
                )}

                {routes.length > 0 && (
                  <div className="space-y-4 pt-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                      Suggested Routes
                    </h3>
                    {routes.map((route) => (
                      <RouteCard 
                        key={route.id}
                        {...route}
                        isSelected={selectedRouteId === route.id}
                        onSelect={() => setSelectedRouteId(route.id)}
                      />
                    ))}
                  </div>
                )}
              </ScrollArea>
            </div>

            {/* Footer Action */}
            <div className="p-4 border-t border-border bg-white z-20">
              <ReportDialog />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Map Area */}
      <div className="flex-1 h-full w-full relative">
        <Map 
          center={mapCenter} 
          zoom={13} 
          selectedRoutePath={selectedRoute?.path}
          routeColor={selectedRoute?.color}
          origin={originCoords}
          destination={destCoords}
        />
        
        {/* Toggle Sidebar Button (Desktop only, when closed) */}
        {!isSidebarOpen && (
          <div className="absolute top-4 left-4 z-[400] hidden md:block">
             <Button 
              className="bg-white text-primary hover:bg-slate-50 shadow-lg rounded-full w-12 h-12 p-0"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

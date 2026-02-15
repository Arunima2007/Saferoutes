import { cn } from "@/lib/utils";
import { ShieldCheck, ShieldAlert, Car, Wind } from "lucide-react";

interface RouteCardProps {
  id: string;
  summary: string;
  distance: string;
  duration: string;
  riskLevel: "Low" | "Medium" | "High";
  pollutionLevel: "Low" | "Medium" | "High";
  trafficLevel: "Low" | "Medium" | "High";
  safetyScore: number;
  isSelected: boolean;
  onSelect: () => void;
}

export function RouteCard({ 
  summary, 
  distance, 
  duration, 
  riskLevel, 
  pollutionLevel, 
  trafficLevel, 
  safetyScore,
  isSelected,
  onSelect 
}: RouteCardProps) {
  
  const getRiskColor = (level: string) => {
    switch(level) {
      case 'Low': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'Medium': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'High': return 'text-red-600 bg-red-50 border-red-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div 
      onClick={onSelect}
      className={cn(
        "group relative p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer overflow-hidden",
        isSelected 
          ? "bg-white border-primary shadow-lg shadow-primary/10 ring-2 ring-primary/20" 
          : "bg-white/80 border-border hover:border-primary/50 hover:shadow-md backdrop-blur-sm"
      )}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-display font-bold text-lg text-foreground">{summary}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
            <span className="font-medium text-foreground">{duration}</span>
            <span>•</span>
            <span>{distance}</span>
          </div>
        </div>
        
        <div className={cn(
          "px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5",
          riskLevel === 'Low' ? "bg-emerald-100 text-emerald-700 border-emerald-200" :
          riskLevel === 'Medium' ? "bg-amber-100 text-amber-700 border-amber-200" :
          "bg-red-100 text-red-700 border-red-200"
        )}>
          {riskLevel === 'Low' ? <ShieldCheck className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
          {riskLevel === 'Low' ? 'Safest' : riskLevel} Risk
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-4">
        <div className="flex flex-col items-center p-2 rounded-lg bg-slate-50 border border-slate-100">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">Safety</span>
          <span className={cn("text-sm font-bold", getRiskColor(riskLevel).split(' ')[0])}>
            {safetyScore}%
          </span>
        </div>
        <div className="flex flex-col items-center p-2 rounded-lg bg-slate-50 border border-slate-100">
          <div className="flex items-center gap-1 mb-1">
            <Wind className="w-3 h-3 text-muted-foreground" />
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Air</span>
          </div>
          <span className="text-sm font-bold text-slate-700">{pollutionLevel}</span>
        </div>
        <div className="flex flex-col items-center p-2 rounded-lg bg-slate-50 border border-slate-100">
          <div className="flex items-center gap-1 mb-1">
            <Car className="w-3 h-3 text-muted-foreground" />
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Traffic</span>
          </div>
          <span className="text-sm font-bold text-slate-700">{trafficLevel}</span>
        </div>
      </div>
      
      {isSelected && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary animate-in fade-in slide-in-from-left duration-300" />
      )}
    </div>
  );
}

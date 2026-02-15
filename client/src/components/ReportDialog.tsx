import { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCreateReport } from "@/hooks/use-routes";
import { useToast } from "@/hooks/use-toast";
import { AlertTriangle, MapPin } from "lucide-react";

export function ReportDialog() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const createReport = useCreateReport();
  
  const [formData, setFormData] = useState({
    type: "",
    description: "",
    riskLevel: "",
    latitude: "40.7128", // Default to NYC for demo
    longitude: "-74.0060"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!formData.type || !formData.riskLevel) {
        toast({ title: "Validation Error", description: "Please fill in all required fields", variant: "destructive" });
        return;
      }

      await createReport.mutateAsync(formData);
      
      toast({ 
        title: "Report Submitted", 
        description: "Thank you for helping keep the community safe." 
      });
      setOpen(false);
      setFormData({ type: "", description: "", riskLevel: "", latitude: "40.7128", longitude: "-74.0060" });
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Failed to submit report. Please try again.", 
        variant: "destructive" 
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="destructive" 
          className="gap-2 shadow-lg shadow-destructive/20 hover:shadow-xl hover:shadow-destructive/30 transition-all"
        >
          <AlertTriangle className="w-4 h-4" />
          Report Incident
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-display">
            <AlertTriangle className="w-5 h-5 text-destructive" />
            Report Safety Incident
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="type">Incident Type</Label>
            <Select 
              value={formData.type} 
              onValueChange={(val) => setFormData({...formData, type: val})}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="crime">Crime / Theft</SelectItem>
                <SelectItem value="accident">Traffic Accident</SelectItem>
                <SelectItem value="lighting">Poor Lighting</SelectItem>
                <SelectItem value="harassment">Harassment</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="risk">Risk Level</Label>
            <Select 
              value={formData.riskLevel} 
              onValueChange={(val) => setFormData({...formData, riskLevel: val})}
            >
              <SelectTrigger>
                <SelectValue placeholder="How dangerous is it?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Low">Low Risk</SelectItem>
                <SelectItem value="Medium">Medium Risk</SelectItem>
                <SelectItem value="High">High Risk</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label className="flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Lat
              </Label>
              <Input 
                value={formData.latitude} 
                onChange={(e) => setFormData({...formData, latitude: e.target.value})}
                placeholder="40.7128"
              />
            </div>
            <div className="grid gap-2">
              <Label className="flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Lng
              </Label>
              <Input 
                value={formData.longitude} 
                onChange={(e) => setFormData({...formData, longitude: e.target.value})}
                placeholder="-74.0060"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea 
              id="description" 
              placeholder="Describe what happened..." 
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={createReport.isPending}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {createReport.isPending ? "Submitting..." : "Submit Report"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

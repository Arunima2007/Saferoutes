import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type CalculateRouteRequest, type InsertReport } from "@shared/routes";
import { z } from "zod";

// --- ROUTES HOOKS ---

export function useCalculateRoutes() {
  return useMutation({
    mutationFn: async (data: CalculateRouteRequest) => {
      // Validate input before sending
      const validated = api.routes.calculate.input.parse(data);
      
      const res = await fetch(api.routes.calculate.path, {
        method: api.routes.calculate.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.message || 'Failed to calculate routes');
      }

      // Parse response with Zod schema from API contract
      return api.routes.calculate.responses[200].parse(await res.json());
    },
  });
}

// --- REPORTS HOOKS ---

export function useReports() {
  return useQuery({
    queryKey: [api.reports.list.path],
    queryFn: async () => {
      const res = await fetch(api.reports.list.path);
      if (!res.ok) throw new Error('Failed to fetch reports');
      return api.reports.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertReport) => {
      const validated = api.reports.create.input.parse(data);
      
      const res = await fetch(api.reports.create.path, {
        method: api.reports.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.message || 'Failed to submit report');
      }

      return api.reports.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.reports.list.path] });
    },
  });
}

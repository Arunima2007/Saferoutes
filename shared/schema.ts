import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
// User reports for safety/incidents
export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(), // 'crime', 'accident', 'lighting', 'other'
  description: text("description"),
  latitude: text("latitude").notNull(),
  longitude: text("longitude").notNull(),
  riskLevel: text("risk_level").notNull(), // 'Low', 'Medium', 'High'
  createdAt: timestamp("created_at").defaultNow(),
});

// Stored safe routes (optional, for history)
export const savedRoutes = pgTable("saved_routes", {
  id: serial("id").primaryKey(),
  origin: text("origin").notNull(),
  destination: text("destination").notNull(),
  selectedRouteIndex: integer("selected_route_index"),
  riskScore: integer("risk_score"), // 0-100
  createdAt: timestamp("created_at").defaultNow(),
});

// === SCHEMAS ===
export const insertReportSchema = createInsertSchema(reports).omit({ id: true, createdAt: true });
export const insertSavedRouteSchema = createInsertSchema(savedRoutes).omit({ id: true, createdAt: true });

// === TYPES ===
export type Report = typeof reports.$inferSelect;
export type InsertReport = z.infer<typeof insertReportSchema>;
export type SavedRoute = typeof savedRoutes.$inferSelect;
export type InsertSavedRoute = z.infer<typeof insertSavedRouteSchema>;

// === API CONTRACT TYPES ===

// Route Calculation Request
export const calculateRouteSchema = z.object({
  origin: z.string(), // "lat,lng" or address
  destination: z.string(), // "lat,lng" or address
});
export type CalculateRouteRequest = z.infer<typeof calculateRouteSchema>;

// Route Response Object
export interface RouteOption {
  id: string;
  summary: string;
  distance: string;
  duration: string;
  riskLevel: "Low" | "Medium" | "High";
  pollutionLevel: "Low" | "Medium" | "High";
  trafficLevel: "Low" | "Medium" | "High";
  safetyScore: number; // 0-100
  path: Array<{ lat: number; lng: number }>; // Decoded polyline points
  color: string; // Hex color for UI
}

export interface RouteResponse {
  routes: RouteOption[];
}

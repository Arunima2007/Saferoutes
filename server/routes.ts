import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Calculate Routes
  app.post(api.routes.calculate.path, async (req, res) => {
    try {
      const { origin, destination } = api.routes.calculate.input.parse(req.body);
      
      // Simulate delay for "Loading animation"
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const routes = await storage.calculateRoutes(origin, destination);
      res.json({ routes });
    } catch (err) {
      res.status(400).json({ message: "Invalid route request" });
    }
  });

  // Get Reports (Crime/Safety Data)
  app.get(api.reports.list.path, async (req, res) => {
    const reports = await storage.getReports();
    res.json(reports);
  });

  // Create Report
  app.post(api.reports.create.path, async (req, res) => {
    try {
      const input = api.reports.create.input.parse(req.body);
      const report = await storage.createReport(input);
      res.status(201).json(report);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  await seedDatabase();

  return httpServer;
}

// Seed function to populate some initial data
export async function seedDatabase() {
  const existingReports = await storage.getReports();
  if (existingReports.length === 0) {
    console.log("Seeding reports...");
    await storage.createReport({
      type: "crime",
      description: "Suspicious activity reported",
      latitude: "40.7128", 
      longitude: "-74.0060",
      riskLevel: "Medium"
    });
    await storage.createReport({
      type: "lighting",
      description: "Street lights out",
      latitude: "40.7140", 
      longitude: "-74.0070",
      riskLevel: "High"
    });
    await storage.createReport({
      type: "safety",
      description: "Safe zone, police station nearby",
      latitude: "40.7150", 
      longitude: "-74.0050",
      riskLevel: "Low"
    });
  }
}

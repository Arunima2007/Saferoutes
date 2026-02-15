import { z } from 'zod';
import { insertReportSchema, reports, calculateRouteSchema } from './schema';

// === API CONTRACT ===
export const api = {
  routes: {
    calculate: {
      method: 'POST' as const,
      path: '/api/routes/calculate' as const,
      input: calculateRouteSchema,
      responses: {
        200: z.object({
          routes: z.array(z.custom<any>()) // Using custom for complex nested RouteOption type
        }),
        400: z.object({ message: z.string() }),
      },
    },
  },
  reports: {
    list: {
      method: 'GET' as const,
      path: '/api/reports' as const,
      responses: {
        200: z.array(z.custom<typeof reports.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/reports' as const,
      input: insertReportSchema,
      responses: {
        201: z.custom<typeof reports.$inferSelect>(),
        400: z.object({ message: z.string() }),
      },
    },
  },
};

// Helper to build URLs (frontend requirement)
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

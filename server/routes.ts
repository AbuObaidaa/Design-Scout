import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Customers Routes
  app.get(api.customers.list.path, async (req, res) => {
    const customers = await storage.getCustomers();
    res.json(customers);
  });

  app.get(api.customers.get.path, async (req, res) => {
    const customer = await storage.getCustomer(Number(req.params.id));
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json(customer);
  });

  app.post(api.customers.create.path, async (req, res) => {
    try {
      const input = api.customers.create.input.parse(req.body);
      const customer = await storage.createCustomer(input);
      res.status(201).json(customer);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Transactions Routes
  app.get(api.transactions.list.path, async (req, res) => {
    const customerId = req.query.customerId ? Number(req.query.customerId) : undefined;
    const transactions = await storage.getTransactions(customerId);
    res.json(transactions);
  });

  app.post(api.transactions.create.path, async (req, res) => {
    try {
      const bodySchema = api.transactions.create.input.extend({
        amount: z.coerce.number(),
        customerId: z.coerce.number(),
        date: z.coerce.date(),
      });
      const input = bodySchema.parse(req.body);
      const transaction = await storage.createTransaction(input);
      res.status(201).json(transaction);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Stats Route
  app.get(api.stats.get.path, async (req, res) => {
    const stats = await storage.getDashboardStats();
    res.json(stats);
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingCustomers = await storage.getCustomers();
  if (existingCustomers.length === 0) {
    console.log("Seeding database...");
    
    const c1 = await storage.createCustomer({
      name: "شركة التقنية المتقدمة",
      email: "info@tech.sa",
      phone: "0501234567"
    });
    
    const c2 = await storage.createCustomer({
      name: "محمد أحمد",
      email: "m.ahmed@gmail.com",
      phone: "0559876543"
    });

    const c3 = await storage.createCustomer({
      name: "مؤسسة البناء الحديث",
      email: "contact@modernbuild.com",
      phone: "0543210987"
    });

    // Add transactions
    await storage.createTransaction({
      customerId: c1.id,
      type: 'in',
      amount: 15000,
      currency: 'EGP',
      date: new Date(),
      description: 'دفعة مقدمة للمشروع',
      status: 'completed'
    });

    await storage.createTransaction({
      customerId: c2.id,
      type: 'in',
      amount: 5000,
      currency: 'EGP',
      date: new Date(Date.now() - 86400000), // Yesterday
      description: 'استشارة فنية',
      status: 'completed'
    });

    await storage.createTransaction({
      customerId: c3.id,
      type: 'out',
      amount: 3500,
      currency: 'EGP',
      date: new Date(Date.now() - 172800000), // 2 days ago
      description: 'مواد بناء',
      status: 'completed'
    });
    
    console.log("Database seeded!");
  }
}

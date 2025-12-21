import { pgTable, text, serial, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// === TABLE DEFINITIONS ===
export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  customerId: integer("customer_id").notNull(),
  type: text("type").notNull(), // 'in' (payment received/مدفوع منه) or 'out' (payment made/مدفوع له)
  amount: integer("amount").notNull(),
  currency: text("currency").default("EGP"),
  date: timestamp("date").notNull(),
  description: text("description"),
  status: text("status").default("completed"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === RELATIONS ===
export const customersRelations = relations(customers, ({ many }) => ({
  transactions: many(transactions),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  customer: one(customers, {
    fields: [transactions.customerId],
    references: [customers.id],
  }),
}));

// === BASE SCHEMAS ===
export const insertCustomerSchema = createInsertSchema(customers).omit({ id: true, createdAt: true });
export const insertTransactionSchema = createInsertSchema(transactions).omit({ id: true, createdAt: true });

// === EXPLICIT API CONTRACT TYPES ===
export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = z.infer<typeof insertCustomerSchema>;

export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;

// Extended types for frontend display
export type CustomerWithBalance = Customer & {
  totalBalance: number;
  transactionCount: number;
  lastTransactionAmount: number | null;
};

export type TransactionWithCustomer = Transaction & {
  customerName: string;
};

export type DashboardStats = {
  totalCustomers: number;
  currentBalance: number;
  incomingTotal: number;
  outgoingTotal: number;
  monthlyStats: { name: string; value: number }[];
};

// Response Types
export type CustomerResponse = Customer;
export type TransactionResponse = Transaction;

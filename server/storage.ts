import { customers, transactions, type InsertCustomer, type InsertTransaction, type Customer, type Transaction } from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  getCustomers(): Promise<any[]>;
  getCustomer(id: number): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  
  getTransactions(customerId?: number): Promise<any[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  
  getDashboardStats(): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  async getCustomers(): Promise<any[]> {
    const allCustomers = await db.select().from(customers).orderBy(desc(customers.createdAt));
    
    // Enrich with balance and transaction count
    // In a real app, this would be a more complex join query
    const enriched = await Promise.all(allCustomers.map(async (c) => {
      const txs = await db.select().from(transactions).where(eq(transactions.customerId, c.id));
      const balance = txs.reduce((acc, t) => {
        return t.type === 'in' ? acc + t.amount : acc - t.amount;
      }, 0);
      const lastTx = txs.sort((a, b) => b.date.getTime() - a.date.getTime())[0];
      
      return {
        ...c,
        totalBalance: balance,
        transactionCount: txs.length,
        lastTransactionAmount: lastTx ? lastTx.amount : null,
      };
    }));

    return enriched;
  }

  async getCustomer(id: number): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.id, id));
    return customer;
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const [customer] = await db.insert(customers).values(insertCustomer).returning();
    return customer;
  }

  async getTransactions(customerId?: number): Promise<any[]> {
    let query = db.select({
      id: transactions.id,
      customerId: transactions.customerId,
      type: transactions.type,
      amount: transactions.amount,
      currency: transactions.currency,
      date: transactions.date,
      description: transactions.description,
      status: transactions.status,
      createdAt: transactions.createdAt,
      customerName: customers.name,
    })
    .from(transactions)
    .leftJoin(customers, eq(transactions.customerId, customers.id));

    if (customerId) {
      query = query.where(eq(transactions.customerId, customerId));
    }
    
    return await query.orderBy(desc(transactions.date));
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const [transaction] = await db.insert(transactions).values(insertTransaction).returning();
    return transaction;
  }

  async getDashboardStats(): Promise<any> {
    const allCustomers = await db.select().from(customers);
    const allTransactions = await db.select().from(transactions);

    const totalCustomers = allCustomers.length;
    
    let currentBalance = 0;
    let incomingTotal = 0;
    let outgoingTotal = 0;

    allTransactions.forEach(t => {
      if (t.type === 'in') {
        incomingTotal += t.amount;
        currentBalance += t.amount;
      } else {
        outgoingTotal += t.amount;
        currentBalance -= t.amount;
      }
    });

    // Mock monthly stats for the chart
    const monthlyStats = [
      { name: 'يناير', value: 4000 },
      { name: 'فبراير', value: 3000 },
      { name: 'مارس', value: 2000 },
      { name: 'أبريل', value: 2780 },
      { name: 'مايو', value: 1890 },
      { name: 'يونيو', value: 2390 },
      { name: 'يوليو', value: 3490 },
    ];

    return {
      totalCustomers,
      currentBalance,
      incomingTotal,
      outgoingTotal,
      monthlyStats
    };
  }
}

export const storage = new DatabaseStorage();

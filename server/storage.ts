import { 
  users, type User, type InsertUser,
  transactions, type Transaction, type InsertTransaction
} from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Transaction related methods
  saveTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getTransactionsByAddress(address: string): Promise<Transaction[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private transactions: Transaction[];
  userCurrentId: number;
  transactionCurrentId: number;

  constructor() {
    this.users = new Map();
    this.transactions = [];
    this.userCurrentId = 1;
    this.transactionCurrentId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.userCurrentId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async saveTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = this.transactionCurrentId++;
    const transaction: Transaction = { ...insertTransaction, id };
    this.transactions.push(transaction);
    return transaction;
  }

  async getTransactionsByAddress(address: string): Promise<Transaction[]> {
    return this.transactions.filter(
      (tx) => tx.fromAddress === address || tx.toAddress === address
    );
  }
}

export const storage = new MemStorage();

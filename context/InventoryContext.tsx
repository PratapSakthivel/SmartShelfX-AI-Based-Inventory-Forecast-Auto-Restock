import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, User, StockTransaction, PurchaseOrder, UserRole, TransactionType, POStatus } from '../types';
import { MOCK_PRODUCTS, MOCK_USERS, MOCK_TRANSACTIONS, MOCK_POS } from '../constants';

interface InventoryContextType {
  user: User | null;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
  products: Product[];
  transactions: StockTransaction[];
  purchaseOrders: PurchaseOrder[];
  addProduct: (product: Product) => void;
  recordTransaction: (productId: number, quantity: number, type: TransactionType) => void;
  createPurchaseOrder: (productId: number, quantity: number) => void;
  users: User[];
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export const InventoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [transactions, setTransactions] = useState<StockTransaction[]>(MOCK_TRANSACTIONS);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(MOCK_POS);

  const login = (email: string, role: UserRole) => {
    // Simulating login
    const foundUser = MOCK_USERS.find(u => u.email === email && u.role === role);
    if (foundUser) {
      setUser(foundUser);
    } else {
      // Fallback for demo if email doesn't match
      setUser({ id: 99, name: 'Demo User', email, role });
    }
  };

  const logout = () => setUser(null);

  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, { ...product, id: prev.length + 1 }]);
  };

  const recordTransaction = (productId: number, quantity: number, type: TransactionType) => {
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex === -1) return;

    const product = products[productIndex];
    let newStock = product.currentStock;

    if (type === TransactionType.IN) {
      newStock += quantity;
    } else {
      newStock -= quantity;
    }

    // Update Product Stock
    const updatedProducts = [...products];
    updatedProducts[productIndex] = { ...product, currentStock: newStock };
    setProducts(updatedProducts);

    // Record Transaction
    const newTransaction: StockTransaction = {
      id: transactions.length + 1,
      productId,
      productName: product.name,
      quantity,
      type,
      timestamp: new Date().toISOString(),
      handledBy: user?.id || 0
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const createPurchaseOrder = (productId: number, quantity: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const newPO: PurchaseOrder = {
      id: purchaseOrders.length + 1,
      productId,
      vendorId: product.vendorId,
      quantity,
      status: POStatus.PENDING,
      createdAt: new Date().toISOString()
    };
    setPurchaseOrders(prev => [newPO, ...prev]);
  };

  return (
    <InventoryContext.Provider value={{
      user, login, logout,
      products, transactions, purchaseOrders,
      addProduct, recordTransaction, createPurchaseOrder,
      users: MOCK_USERS
    }}>
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) throw new Error('useInventory must be used within InventoryProvider');
  return context;
};
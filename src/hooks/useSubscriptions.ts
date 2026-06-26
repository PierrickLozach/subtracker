'use client';

import { useState, useEffect } from 'react';
import { Subscription, PaymentHistory, AlertSettings } from '@/types/subscription';
import { mockSubscriptions, mockPaymentHistory } from '@/data/mockData';

const STORAGE_KEYS = {
  subscriptions: 'subtracker_subscriptions',
  payments: 'subtracker_payments',
  alerts: 'subtracker_alerts',
};

export function useSubscriptions() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [payments, setPayments] = useState<PaymentHistory[]>([]);
  const [alertSettings, setAlertSettings] = useState<AlertSettings>({ daysBeforeRenewal: 7, enabled: true });
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedSubs = localStorage.getItem(STORAGE_KEYS.subscriptions);
    const savedPayments = localStorage.getItem(STORAGE_KEYS.payments);
    const savedAlerts = localStorage.getItem(STORAGE_KEYS.alerts);

    if (savedSubs) {
      setSubscriptions(JSON.parse(savedSubs));
    } else {
      setSubscriptions(mockSubscriptions);
      localStorage.setItem(STORAGE_KEYS.subscriptions, JSON.stringify(mockSubscriptions));
    }

    if (savedPayments) {
      setPayments(JSON.parse(savedPayments));
    } else {
      setPayments(mockPaymentHistory);
      localStorage.setItem(STORAGE_KEYS.payments, JSON.stringify(mockPaymentHistory));
    }

    if (savedAlerts) {
      setAlertSettings(JSON.parse(savedAlerts));
    }

    setIsLoaded(true);
  }, []);

  // Save to localStorage when data changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEYS.subscriptions, JSON.stringify(subscriptions));
    }
  }, [subscriptions, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEYS.payments, JSON.stringify(payments));
    }
  }, [payments, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEYS.alerts, JSON.stringify(alertSettings));
    }
  }, [alertSettings, isLoaded]);

  const addSubscription = (sub: Omit<Subscription, 'id'>) => {
    const newSub = { ...sub, id: Date.now().toString() };
    setSubscriptions(prev => [...prev, newSub]);
    return newSub;
  };

  const updateSubscription = (id: string, updates: Partial<Subscription>) => {
    setSubscriptions(prev =>
      prev.map(sub => (sub.id === id ? { ...sub, ...updates } : sub))
    );
  };

  const deleteSubscription = (id: string) => {
    setSubscriptions(prev => prev.filter(sub => sub.id !== id));
    setPayments(prev => prev.filter(p => p.subscriptionId !== id));
  };

  const toggleSubscriptionActive = (id: string) => {
    setSubscriptions(prev =>
      prev.map(sub => (sub.id === id ? { ...sub, isActive: !sub.isActive } : sub))
    );
  };

  const addPayment = (payment: Omit<PaymentHistory, 'id'>) => {
    const newPayment = { ...payment, id: Date.now().toString() };
    setPayments(prev => [newPayment, ...prev]);
  };

  const getUpcomingRenewals = (days: number = 7) => {
    const now = new Date();
    const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    
    return subscriptions
      .filter(sub => {
        if (!sub.isActive) return false;
        const renewalDate = new Date(sub.nextRenewal);
        return renewalDate >= now && renewalDate <= futureDate;
      })
      .sort((a, b) => new Date(a.nextRenewal).getTime() - new Date(b.nextRenewal).getTime());
  };

  const getTotalMonthlyCost = () => {
    return subscriptions
      .filter(sub => sub.isActive)
      .reduce((total, sub) => {
        if (sub.billingCycle === 'yearly') return total + sub.price / 12;
        if (sub.billingCycle === 'weekly') return total + sub.price * 4;
        return total + sub.price;
      }, 0);
  };

  const getTotalYearlyCost = () => {
    return subscriptions
      .filter(sub => sub.isActive)
      .reduce((total, sub) => {
        if (sub.billingCycle === 'yearly') return total + sub.price;
        if (sub.billingCycle === 'weekly') return total + sub.price * 52;
        return total + sub.price * 12;
      }, 0);
  };

  const getCostByCategory = () => {
    const costs: Record<string, number> = {};
    subscriptions
      .filter(sub => sub.isActive)
      .forEach(sub => {
        const monthlyCost = sub.billingCycle === 'yearly' 
          ? sub.price / 12 
          : sub.billingCycle === 'weekly' 
            ? sub.price * 4 
            : sub.price;
        costs[sub.category] = (costs[sub.category] || 0) + monthlyCost;
      });
    return costs;
  };

  const getMonthlySpendingHistory = () => {
    const history: Record<string, number> = {};
    const now = new Date();
    
    // Last 6 months
    for (let i = 5; i >= 0; i--) {
      const month = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = month.toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' });
      history[key] = 0;
    }

    payments.forEach(p => {
      if (p.status !== 'paid') return;
      const date = new Date(p.date);
      const key = date.toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' });
      if (history[key] !== undefined) {
        history[key] += p.amount;
      }
    });

    return Object.entries(history).map(([month, amount]) => ({ month, amount }));
  };

  const resetToMockData = () => {
    setSubscriptions(mockSubscriptions);
    setPayments(mockPaymentHistory);
    localStorage.setItem(STORAGE_KEYS.subscriptions, JSON.stringify(mockSubscriptions));
    localStorage.setItem(STORAGE_KEYS.payments, JSON.stringify(mockPaymentHistory));
  };

  return {
    subscriptions,
    payments,
    alertSettings,
    isLoaded,
    addSubscription,
    updateSubscription,
    deleteSubscription,
    toggleSubscriptionActive,
    addPayment,
    setAlertSettings,
    getUpcomingRenewals,
    getTotalMonthlyCost,
    getTotalYearlyCost,
    getCostByCategory,
    getMonthlySpendingHistory,
    resetToMockData,
  };
}

// src/utils/collectionCalculations.js

// ===============================
// INSTALLMENT BREAKDOWN
// ===============================

export const calculateInstallmentStats = (
    customers = [],
    selectedMonth,
    selectedYear
  ) => {
    const stats = {
      1200: { count: 0, total: 0 },
      2400: { count: 0, total: 0 },
      3600: { count: 0, total: 0 },
      4800: { count: 0, total: 0 },
    };
  
    customers.forEach((customer) => {
      const amount = Number(customer.monthly_due || 0);
  
      if (!customer.payments || !Array.isArray(customer.payments)) {
        return;
      }
  
      customer.payments.forEach((payment) => {
        if (!payment?.paidDate) return;
  
        const paidDate = new Date(payment.paidDate);
  
        const paymentMonth = paidDate.getMonth() + 1;
        const paymentYear = paidDate.getFullYear();
  
        const isSelectedMonth =
          paymentMonth === selectedMonth &&
          paymentYear === selectedYear;
  
        if (
          payment?.paid &&
          isSelectedMonth &&
          stats[amount]
        ) {
          stats[amount].count += 1;
          stats[amount].total += amount;
        }
      });
    });
  
    return stats;
  };
  
  // ===============================
  // TOTAL COLLECTION
  // ===============================
  
  export const calculateTotalCollection = (customers = []) => {
    let total = 0;
  
    customers.forEach((customer) => {
      const amount = Number(customer.monthly_due || 0);
  
      if (!customer.payments || !Array.isArray(customer.payments)) {
        return;
      }
  
      customer.payments.forEach((payment) => {
        if (payment?.paid) {
          total += amount;
        }
      });
    });
  
    return total;
  };
  
  // ===============================
  // TOTAL PAID INSTALLMENTS
  // ===============================
  
  export const calculatePaidInstallments = (customers = []) => {
    let count = 0;
  
    customers.forEach((customer) => {
      if (!customer.payments || !Array.isArray(customer.payments)) {
        return;
      }
  
      customer.payments.forEach((payment) => {
        if (payment?.paid) {
          count++;
        }
      });
    });
  
    return count;
  };
  
  // ===============================
  // TOTAL PENDING INSTALLMENTS
  // ===============================
  
  export const calculatePendingInstallments = (customers = []) => {
    let count = 0;
  
    customers.forEach((customer) => {
      if (!customer.payments || !Array.isArray(customer.payments)) {
        return;
      }
  
      customer.payments.forEach((payment) => {
        if (!payment?.paid) {
          count++;
        }
      });
    });
  
    return count;
  };
  
  // ===============================
  // OVERDUE CUSTOMERS
  // ===============================
  
  export const calculateOverdueCustomers = (customers = []) => {
    const today = new Date();
  
    return customers.filter((customer) => {
      if (!customer.payments || !Array.isArray(customer.payments)) {
        return false;
      }
  
      return customer.payments.some((payment) => {
        if (payment?.paid) return false;
  
        if (!payment?.dueDate) return false;
  
        const dueDate = new Date(payment.dueDate);
  
        return dueDate < today;
      });
    });
  };
  
  // ===============================
  // ACTIVE CUSTOMERS
  // ===============================
  
  export const calculateActiveCustomers = (customers = []) => {
    return customers.filter((customer) => {
      if (!customer.payments || !Array.isArray(customer.payments)) {
        return false;
      }
  
      return customer.payments.some(
        (payment) => !payment?.paid
      );
    }).length;
  };
  
  // ===============================
  // COMPLETED CUSTOMERS
  // ===============================
  
  export const calculateCompletedCustomers = (customers = []) => {
    return customers.filter((customer) => {
      if (!customer.payments || !Array.isArray(customer.payments)) {
        return false;
      }
  
      return customer.payments.every(
        (payment) => payment?.paid
      );
    }).length;
  };
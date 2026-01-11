export interface Payment {
  id: string;
  debtId: string;
  date: string;
  amount: number;
  note?: string;
}

export interface Debt {
  id: string;
  creditorName: string;
  totalAmount: number;
  startDate: string;
}
export type TransactionKind = "income" | "expense";

export type Transaction = {
  id: string;
  title: string;
  category: string;
  date: string;
  amount: number;
  kind: TransactionKind;
  note: string;
  favorite: boolean;
};

export type Budget = {
  id: string;
  category: string;
  limit: number;
  spent: number;
};

export type SavingGoal = {
  id: string;
  name: string;
  target: number;
  saved: number;
  dueDate: string;
};

export type ActivityItem = {
  id: string;
  text: string;
  date: string;
};

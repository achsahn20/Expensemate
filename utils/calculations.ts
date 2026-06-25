import { Balance, Expense, Participant, Settlement } from "@/types";

function toPaise(value: number): number {
  return Math.round(value * 100);
}

function fromPaise(value: number): number {
  return Number((value / 100).toFixed(2));
}

export function calculateBalances(
  participants: Participant[],
  expenses: Expense[],
): Balance[] {
  const balanceMap = new Map<string, number>();

  participants.forEach((participant) => {
    balanceMap.set(participant.id, 0);
  });

  expenses.forEach((expense) => {
    const splitCount = expense.splitBetween.length;

    if (!splitCount || !balanceMap.has(expense.paidBy)) {
      return;
    }

    const totalPaise = toPaise(expense.amount);
    const baseShare = Math.floor(totalPaise / splitCount);
    const remainder = totalPaise % splitCount;

    balanceMap.set(
      expense.paidBy,
      (balanceMap.get(expense.paidBy) ?? 0) + totalPaise,
    );

    expense.splitBetween.forEach((participantId, index) => {
      if (!balanceMap.has(participantId)) {
        return;
      }

      const participantShare = baseShare + (index < remainder ? 1 : 0);
      balanceMap.set(
        participantId,
        (balanceMap.get(participantId) ?? 0) - participantShare,
      );
    });
  });

  return participants.map((participant) => ({
    participantId: participant.id,
    participantName: participant.name,
    amount: fromPaise(balanceMap.get(participant.id) ?? 0),
  }));
}

export function calculateSettlements(balances: Balance[]): Settlement[] {
  const settlements: Settlement[] = [];
  const creditors = balances
    .map((balance) => ({
      ...balance,
      paise: toPaise(balance.amount),
    }))
    .filter((balance) => balance.paise > 0)
    .sort((left, right) => right.paise - left.paise);
  const debtors = balances
    .map((balance) => ({
      ...balance,
      paise: toPaise(balance.amount),
    }))
    .filter((balance) => balance.paise < 0)
    .sort((left, right) => left.paise - right.paise);

  let creditorIndex = 0;
  let debtorIndex = 0;

  while (creditorIndex < creditors.length && debtorIndex < debtors.length) {
    const creditor = creditors[creditorIndex];
    const debtor = debtors[debtorIndex];
    const transferPaise = Math.min(creditor.paise, Math.abs(debtor.paise));

    if (transferPaise > 0) {
      settlements.push({
        from: debtor.participantName,
        to: creditor.participantName,
        amount: fromPaise(transferPaise),
      });
    }

    creditor.paise -= transferPaise;
    debtor.paise += transferPaise;

    if (creditor.paise === 0) {
      creditorIndex += 1;
    }

    if (debtor.paise === 0) {
      debtorIndex += 1;
    }
  }

  return settlements;
}

export function getTotalExpenses(expenses: Expense[]): number {
  return fromPaise(expenses.reduce((sum, expense) => sum + toPaise(expense.amount), 0));
}

export function getAverageExpense(expenses: Expense[]): number {
  if (!expenses.length) {
    return 0;
  }

  return Number((getTotalExpenses(expenses) / expenses.length).toFixed(2));
}

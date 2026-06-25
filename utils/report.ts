import { Balance, Expense, Participant, Settlement } from "@/types";
import {
  APP_NAME,
  APP_SUBTITLE,
  AUTHOR_NAME,
  CONTACT_EMAIL,
} from "@/utils/constants";
import { getAverageExpense, getTotalExpenses } from "@/utils/calculations";
import { formatCurrency, formatDateTime } from "@/utils/format";

function resolveParticipantName(participants: Participant[], id: string): string {
  return participants.find((participant) => participant.id === id)?.name ?? "Unknown";
}

export function generateReport(
  participants: Participant[],
  expenses: Expense[],
  balances: Balance[],
  settlements: Settlement[],
): string {
  const lines: string[] = [];
  const divider = "=".repeat(58);
  const thinDivider = "-".repeat(58);

  lines.push(divider);
  lines.push(`${APP_NAME.toUpperCase()} | ${APP_SUBTITLE.toUpperCase()}`);
  lines.push(divider);
  lines.push(`Generated: ${new Date().toLocaleString("en-IN")}`);
  lines.push(`Owner: ${AUTHOR_NAME}`);
  lines.push(`Email: ${CONTACT_EMAIL}`);
  lines.push("");

  lines.push("PARTICIPANTS");
  lines.push(thinDivider);
  if (!participants.length) {
    lines.push("No participants added yet.");
  } else {
    participants.forEach((participant, index) => {
      lines.push(`${index + 1}. ${participant.name}`);
    });
  }
  lines.push("");

  lines.push("EXPENSES");
  lines.push(thinDivider);
  if (!expenses.length) {
    lines.push("No expenses recorded.");
  } else {
    expenses.forEach((expense, index) => {
      lines.push(`${index + 1}. ${expense.description}`);
      lines.push(`   Amount: ${formatCurrency(expense.amount)}`);
      lines.push(`   Paid By: ${resolveParticipantName(participants, expense.paidBy)}`);
      lines.push(
        `   Split Between: ${expense.splitBetween
          .map((participantId) => resolveParticipantName(participants, participantId))
          .join(", ")}`,
      );
      lines.push(`   Date Added: ${formatDateTime(expense.date)}`);
      lines.push("");
    });
  }
  lines.push(`Total Expenses: ${formatCurrency(getTotalExpenses(expenses))}`);
  lines.push(`Average Expense: ${formatCurrency(getAverageExpense(expenses))}`);
  lines.push("");

  lines.push("BALANCES");
  lines.push(thinDivider);
  if (!balances.length) {
    lines.push("No balances to show.");
  } else {
    balances.forEach((balance) => {
      const status =
        balance.amount > 0 ? "gets money back" : balance.amount < 0 ? "owes" : "settled";
      const prefix = balance.amount > 0 ? "+" : balance.amount < 0 ? "-" : "";
      lines.push(
        `${balance.participantName}: ${prefix}${formatCurrency(Math.abs(balance.amount))} (${status})`,
      );
    });
  }
  lines.push("");

  lines.push("SETTLEMENT SUGGESTIONS");
  lines.push(thinDivider);
  if (!settlements.length) {
    lines.push("No settlements required.");
  } else {
    settlements.forEach((settlement) => {
      lines.push(
        `${settlement.from} -> ${settlement.to}: ${formatCurrency(settlement.amount)}`,
      );
    });
  }
  lines.push("");
  lines.push(divider);
  lines.push(`${APP_NAME} report complete`);
  lines.push(divider);

  return lines.join("\n");
}

export function downloadReport(content: string): void {
  const blob = new Blob(["\ufeff", content], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = `expensemate-summary-${Date.now()}.txt`;
  anchor.click();

  URL.revokeObjectURL(url);
}

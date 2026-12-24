import { describe, expect, it } from "vitest";
import { canApprove, moneyFor, moneyForAll, type BudgetEvent, type Expense } from "./finance";

const service: BudgetEvent = { id: "service", name: "Service days", detail: "", budget: 60_000 };
const other: BudgetEvent = { id: "other", name: "Other", detail: "", budget: 10_000 };

const transport: Expense = {
  id: "transport",
  title: "Transport",
  askedBy: "",
  eventId: "service",
  amount: 41_000,
  hasReceipt: true,
  approvedBy: "Head",
};
const saplings: Expense = { ...transport, id: "saplings", amount: 22_500, approvedBy: undefined };
const expenses = [transport, saplings];
const isApproved = (expense: Expense) => Boolean(expense.approvedBy);

describe("money for one event", () => {
  it("warns before the budget is passed", () => {
    expect(moneyFor(service, expenses, isApproved)).toEqual({ approved: 41_000, waiting: 22_500, over: 0, wouldBeOver: 3_500 });
  });

  it("says how far over it is once everything is approved", () => {
    expect(moneyFor(service, expenses, () => true)).toEqual({ approved: 63_500, waiting: 0, over: 3_500, wouldBeOver: 3_500 });
  });

  it("leaves out what belongs to another event", () => {
    expect(moneyFor(other, expenses, isApproved).approved).toBe(0);
  });
});

describe("money for the year", () => {
  it("adds up", () => {
    expect(moneyForAll([service, other], expenses, isApproved)).toEqual({
      budget: 70_000,
      approved: 41_000,
      waiting: 22_500,
      left: 29_000,
    });
  });
});

describe("approval", () => {
  it("needs a receipt", () => {
    expect(canApprove(saplings)).toBe(true);
    expect(canApprove({ ...saplings, hasReceipt: false })).toBe(false);
  });

  it("happens once", () => {
    expect(canApprove(transport)).toBe(false);
  });
});

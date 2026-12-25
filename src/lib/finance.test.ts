import { describe, expect, it } from "vitest";
import {
  moneyFor,
  moneyForAll,
  reviewExpenses,
  whyItWaits,
  type Approval,
  type BudgetEvent,
  type Expense,
  type ExpenseRules,
} from "./finance";

const service: BudgetEvent = { id: "service", name: "Service days", detail: "", budget: 60_000 };
const other: BudgetEvent = { id: "other", name: "Other", detail: "", budget: 10_000 };

const transport: Expense = {
  id: "transport",
  title: "Transport",
  askedBy: "Nadia Islam",
  askedOn: "2026-11-28",
  eventId: "service",
  amount: 41_000,
  hasReceipt: true,
};
const saplings: Expense = { ...transport, id: "saplings", amount: 22_500 };
const expenses = [transport, saplings];
const isApproved = (expense: Expense) => expense.id === "transport";

const rules: ExpenseRules = { mayApproveOwn: false, overBudgetNeedsBoth: true };
const yes = (expenseId: string, by: Approval["by"]): Approval => ({ expenseId, by, on: "2026-12-24" });
const review = (list: Expense[], approvals: Approval[], settings = rules) =>
  reviewExpenses(list, approvals, [service, other], settings);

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

describe("one yes", () => {
  it("is enough while the money fits, from the Head or from the Co-Head", () => {
    expect(review([transport], []).transport).toMatchObject({ state: "waiting", over: 0, waitsFor: ["Head", "Co-Head"] });
    expect(review([transport], [yes("transport", "Head")]).transport).toMatchObject({ state: "approved", waitsFor: [] });
    expect(review([transport], [yes("transport", "Co-Head")]).transport.state).toBe("approved");
  });

  it("needs a receipt first", () => {
    const noReceipt = { ...transport, hasReceipt: false };
    const result = review([noReceipt], [yes("transport", "Head")]).transport;
    expect(result).toMatchObject({ state: "needs-receipt", approvals: [], waitsFor: [] });
  });

  it("happens once", () => {
    const twice = [yes("transport", "Head"), yes("transport", "Co-Head")];
    expect(review([transport], twice).transport.approvals).toEqual([yes("transport", "Head")]);
  });

  it("is ignored for an expense nobody asked for", () => {
    expect(Object.keys(review([transport], [yes("unknown", "Head")]))).toEqual(["transport"]);
  });
});

describe("going over a budget", () => {
  const first = yes("transport", "Head");

  it("needs both, and the same person cannot say yes twice", () => {
    expect(review(expenses, [first]).saplings).toMatchObject({ state: "waiting", over: 3_500, needsBoth: true });
    const again = review(expenses, [first, yes("saplings", "Head"), yes("saplings", "Head")]).saplings;
    expect(again).toMatchObject({ state: "waiting", waitsFor: ["Co-Head"] });
    expect(review(expenses, [first, yes("saplings", "Co-Head"), yes("saplings", "Head")]).saplings.state).toBe("approved");
  });

  it("is only about money past the budget, not money up to it", () => {
    const exact = { ...saplings, amount: 19_000 };
    expect(review([transport, exact], [first, yes("saplings", "Head")]).saplings).toMatchObject({ state: "approved", over: 0 });
  });

  it("never undoes what was approved before", () => {
    const smallFirst = review([saplings, transport], [yes("saplings", "Head"), first]);
    expect(smallFirst.saplings.state).toBe("approved");
    expect(smallFirst.transport).toMatchObject({ state: "waiting", over: 3_500, waitsFor: ["Co-Head"] });
  });

  it("follows the setting", () => {
    const oneIsEnough = { ...rules, overBudgetNeedsBoth: false };
    const result = review(expenses, [first, yes("saplings", "Head")], oneIsEnough).saplings;
    expect(result).toMatchObject({ state: "approved", over: 3_500, needsBoth: false });
  });
});

describe("an expense of the office itself", () => {
  const own = { ...transport, askedBy: "Co-Head" };

  it("waits for the other one", () => {
    expect(review([own], [yes("transport", "Co-Head")]).transport).toMatchObject({ approvals: [], waitsFor: ["Head"] });
    expect(review([own], [yes("transport", "Head")]).transport.state).toBe("approved");
  });

  it("is stuck when it also goes over the budget, because one yes would always be missing", () => {
    const tooMuch = { ...own, amount: 61_000 };
    expect(review([tooMuch], [yes("transport", "Head")]).transport).toMatchObject({ state: "stuck", approvals: [], waitsFor: [] });
  });

  it("follows the setting", () => {
    expect(review([own], [yes("transport", "Co-Head")], { ...rules, mayApproveOwn: true }).transport.state).toBe("approved");
  });
});

describe("the reason on the page", () => {
  it("is there only when one yes is not enough, or not allowed", () => {
    const { transport: fits } = review([transport], []);
    const { saplings: over } = review(expenses, [yes("transport", "Head")]);
    const { transport: own } = review([{ ...transport, askedBy: "Head" }], []);
    expect(whyItWaits(fits)).toBe("");
    expect(whyItWaits(over)).toBe("Takes this event ৳3,500 over, so it needs both the Head and the Co-Head.");
    expect(whyItWaits({ ...over, needsBoth: false })).toBe("Takes this event ৳3,500 over.");
    expect(whyItWaits(own)).toBe("The Head asked for it, and nobody approves their own.");
  });
});

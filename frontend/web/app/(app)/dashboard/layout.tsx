import type { Metadata } from "next";

// `absolute` skips the root "%s · BudgetPerso" template, so the tab reads just "BudgetPerso".
export const metadata: Metadata = { title: { absolute: "BudgetPerso" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

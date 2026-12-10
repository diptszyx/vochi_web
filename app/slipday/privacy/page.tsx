import type { Metadata } from "next";
import SlipdayPrivacyPage from "./page-client";

export const metadata: Metadata = {
  title: "Slipday privacy policy",
  description: "How the Slipday Android app handles your data.",
  alternates: { canonical: "/slipday/privacy" },
};

export default function Page() {
  return <SlipdayPrivacyPage />;
}

import type { Metadata } from "next"; import { CaseList } from "@/components/case-list";
export const metadata: Metadata = { title: "Casos" };
export default function CasesPage() { return <CaseList/>; }

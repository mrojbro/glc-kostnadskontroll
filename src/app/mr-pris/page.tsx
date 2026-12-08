import type { Metadata } from "next";
import { MrPrisApp } from "@/components/mr-pris/MrPrisApp";

export const metadata: Metadata = {
  title: "MR Pris | GLC Kostnadskontroll",
  description: "MR Pris – räkna påslag i procent på angivna belopp.",
};

export default function MrPrisPage() {
  return (
    <main className="flex min-h-full flex-1 flex-col">
      <MrPrisApp />
    </main>
  );
}

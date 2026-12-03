import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { support } from "@/content/legal";

export const metadata: Metadata = {
  title: "Hỗ trợ · Lười",
  description: "Hỏi đáp, liên hệ và quy định Chợ sticker của Lười.",
};

export default function SupportPage() {
  return <LegalPage vi={support.vi} en={support.en} />;
}

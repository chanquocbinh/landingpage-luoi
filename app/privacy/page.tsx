import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/content/legal";

export const metadata: Metadata = {
  title: "Chính sách quyền riêng tư · Lười",
  description: "Lười không có máy chủ riêng, không quảng cáo, không theo dõi. Dữ liệu ở trên máy và trong iCloud của bạn.",
};

export default function PrivacyPage() {
  return <LegalPage vi={privacy.vi} en={privacy.en} />;
}

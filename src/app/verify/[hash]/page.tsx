import type { Metadata } from "next";
import VerificationClient from "./verification-client";

const description = "Check a SkillDuck certificate’s verification status.";

export async function generateMetadata({ params }: { params: Promise<{ hash: string }> }): Promise<Metadata> {
  const { hash } = await params;
  const canonical = `/verify/${encodeURIComponent(hash)}`;
  const title = "Certificate Verification";

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: false, follow: false },
    openGraph: {
      title: `${title} | SkillDuck`,
      description,
      url: canonical,
      siteName: "SkillDuck",
      type: "website",
    },
    twitter: { card: "summary", title: `${title} | SkillDuck`, description },
  };
}

export default async function VerifyPage({ params }: { params: Promise<{ hash: string }> }) {
  return <VerificationClient hash={(await params).hash} />;
}
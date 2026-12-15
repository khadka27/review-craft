import { BillPlatform } from "@/types/bill";
import { BillGeneratorPage } from "@/components/bill/BillGeneratorPage";
import { InvoiceGuide } from "@/components/InvoiceGuide";
import { BILL_SEO_CONTENT } from "@/content/platforms/financial-education";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  const platforms: BillPlatform[] = ["amazon", "walmart", "supplement"];
  return platforms.map((platform) => ({
    platform,
  }));
}

const billMetadata: Record<
  BillPlatform,
  { title: string; description: string }
> = {
  amazon: {
    title: "Amazon Invoice Generator - Order Summary & Receipt PDF Mockup",
    description:
      "Build realistic Amazon order invoices with editable ASIN numbers, shipping addresses, prime badges, sales tax, and itemized product totals.",
  },
  walmart: {
    title: "Walmart Receipt Generator - Online Order Confirmation & Barcode Mockup",
    description:
      "Create realistic Walmart e-commerce order receipts with customizable barcodes, delivery statuses, retail SKU listings, and billing breakdown.",
  },
  supplement: {
    title: "Supplement Store Receipt Generator - Health & Wellness Invoice Mockup",
    description:
      "Design clean vitamin and health supplement store receipts. Customize nutritional SKU specs, batch tracking numbers, seller info, and pricing.",
  },
};

interface PageProps {
  params: Promise<{ platform: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { platform } = await params;
  const content = BILL_SEO_CONTENT[platform as BillPlatform];
  const meta = billMetadata[platform as BillPlatform];

  if (!content && !meta) {
    return {
      title: "Invoice Layout Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = content?.seoTitle || meta.title;
  const description = content?.metaDescription || meta.description;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/bill-generator/${platform}`,
    },
    openGraph: {
      title,
      description,
      url: `/bill-generator/${platform}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function BillPlatformPage({ params }: PageProps) {
  const { platform } = await params;

  const validPlatforms: BillPlatform[] = ["amazon", "walmart", "supplement"];

  if (!validPlatforms.includes(platform as BillPlatform)) {
    notFound();
  }

  const descriptions: Record<BillPlatform, string> = {
    amazon: "Create a highly realistic replication of the official Amazon.com Order Invoice. Enter billing, shipping, product specifications, and totals.",
    walmart: "Create a highly realistic online Walmart Order Details receipt. Enter customer addresses, barcode info, UPC/SKU listings, and checkout values.",
    supplement: "Create a custom green health supplement store receipt mockup. Enter vitamin or protein specs, custom seller names, and regulatory FDA declarations.",
  };

  const seoContent = BILL_SEO_CONTENT[platform as BillPlatform];

  return (
    <BillGeneratorPage
      initialPlatform={platform as BillPlatform}
      lockPlatform
      heroTitle={seoContent?.h1}
      heroDescription={seoContent?.heroDescription ?? descriptions[platform as BillPlatform]}
      seoContent={seoContent}
      extraContent={<InvoiceGuide />}
    />
  );
}

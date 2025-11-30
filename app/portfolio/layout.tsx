import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Our Portfolio - Fabrication Projects",
  description:
    "Explore our portfolio of fabrication projects including industrial fabrication, civil fabrication, and custom fabrication solutions. View our completed projects in structural steel, gates, railings, and more.",
  keywords: [
    "fabrication portfolio",
    "industrial fabrication projects",
    "civil fabrication projects",
    "fabrication examples",
    "completed fabrication projects",
    "steel fabrication portfolio",
  ],
  path: "/portfolio",
});

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}


import HomePage from "@/components/home-page";
import { siteConfig } from "@/constants/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  description: siteConfig.description,
  path: "/",
  imagePath: "/opengraph-image",
  imageAlt: siteConfig.title,
});

export default function Page() {
  return <HomePage />;
}

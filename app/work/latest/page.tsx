import type { Metadata } from "next";
import { NewestGallery } from "@/components/NewestGallery";
import { site } from "@/content/site";
import { getArtworks } from "@/lib/artworks";

export const metadata: Metadata = {
  title: "Newest",
  description: `Every drawing by ${site.artist}, newest first.`,
};

export default function LatestPage() {
  return <NewestGallery artworks={getArtworks().reverse()} />;
}

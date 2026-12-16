import type { Metadata } from "next";
import BlogPostReader from "@/components/views/BlogPostReader";

export const metadata: Metadata = {
  title: "قراءة قانونية",
  robots: { index: false, follow: false },
};

export default function BlogPostReaderPage() {
  return <BlogPostReader locale="ar" />;
}

import type { Metadata } from "next";
import Blog from "@/components/sections/Blog";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Blog",
  description: `Articles and technical insights by ${SITE_CONFIG.name} on cloud computing, AWS, DevOps, and cybersecurity.`,
};

export default function BlogPage() {
  return (
    <div className="pt-20">
      <Blog />
    </div>
  );
}

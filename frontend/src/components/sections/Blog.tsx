import AnimatedSection from "@/components/ui/AnimatedSection";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

const PLACEHOLDER_POSTS = [
  {
    slug: "getting-started-with-aws",
    title: "Getting Started with AWS: My Learning Journey",
    excerpt: "Documenting my path from zero to cloud as a BSc IT student targeting AWS certification by December 2026.",
    tags: ["AWS", "Cloud", "Learning"],
    date: "November 2026",
  },
  {
    slug: "aegis-building-women-safety-app",
    title: "Building Aegis: A Women Safety Web Application",
    excerpt: "How I designed and built Aegis — a one-tap emergency alert system for women's safety.",
    tags: ["Project", "Web Dev", "Safety"],
    date: "October 2026",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-3">Blog</h2>
          <div className="w-16 h-1 mx-auto rounded-full bg-gradient-to-r from-brand-500 to-purple-600 mb-4" />
          <p className="text-slate-400 text-sm">Thoughts on cloud, security, and building things.</p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {PLACEHOLDER_POSTS.map((post, i) => (
            <AnimatedSection key={post.slug} delay={i * 0.1}>
              <Link href={`/blog/${post.slug}`} className="block glass glow-border rounded-2xl p-6 hover:shadow-card-hover transition-all group">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen size={14} className="text-brand-400" />
                  <span className="text-xs text-slate-500 font-mono">{post.date}</span>
                </div>
                <h3 className="font-bold text-slate-100 mb-2 group-hover:text-brand-400 transition-colors leading-snug">{post.title}</h3>
                <p className="text-slate-400 text-sm mb-4 leading-relaxed line-clamp-2">{post.excerpt}</p>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-md bg-brand-500/10 text-brand-400 border border-brand-500/20">{t}</span>
                  ))}
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3} className="text-center mt-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-brand-400 hover:text-brand-300 transition-colors font-medium">
            View all posts <ArrowRight size={14} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

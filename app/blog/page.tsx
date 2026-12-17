import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | CirroFlow Technologies",
  description: "Practical writing on web design, SEO, AI search optimization, and automation for small businesses.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
      <SiteNav />
      <main id="main-content">
        <PageHero
          title={"Blog"}
          lede="Articles on websites, SEO, and AI search for small businesses."
          photo={{
            src: "/assets/photos/window-desk.jpg",
            alt: "Open laptop on a desk by a window with plants",
            position: "30% 60%",
          }}
        />
        <section className="blog-section">
          <div className="container">
            {posts.length > 0 ? (
              <div className="blog-list">
                {posts.map((post) => (
                  <a href={`/blog/${post.slug}`} className="blog-card" key={post.slug}>
                    <div className="blog-card-date">
                      {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                    </div>
                    <div className="blog-card-title">{post.title}</div>
                    <p className="blog-card-excerpt">{post.excerpt}</p>
                    <div className="blog-card-tags">
                      {post.tags.map((tag) => (
                        <span className="stag" key={tag}>{tag}</span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="case-study-empty">
                <div className="case-study-empty-title">First post coming soon</div>
                <p>Check back soon.</p>
              </div>
            )}
          </div>
        </section>
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}

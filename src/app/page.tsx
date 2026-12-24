import { Hero } from "@/components/hero";
import { ProjectsSection } from "@/components/projects-section";
import { StackSection } from "@/components/stack-section";
import { WritingSection } from "@/components/writing-section";
import { ContactSection } from "@/components/contact-section";
import { SectionRail } from "@/components/section-rail";
import { getAllPosts } from "@/lib/posts";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <>
      <Hero />
      <ProjectsSection />
      <StackSection />
      <WritingSection posts={posts} />
      <ContactSection />
      <SectionRail />
    </>
  );
}

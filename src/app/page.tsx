import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Education } from "@/components/education";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5">
        <Hero />

        <div className="space-y-14 pb-6">
          <Reveal>
            <Section id="projects" number="01" title="projects">
              <Projects />
            </Section>
          </Reveal>

          <Reveal>
            <Section id="experience" number="02" title="experience">
              <Experience />
            </Section>
          </Reveal>

          <Reveal>
            <Section id="skills" number="03" title="skills">
              <Skills />
            </Section>
          </Reveal>

          <Reveal>
            <Section id="education" number="04" title="education">
              <Education />
            </Section>
          </Reveal>

          <Reveal>
            <Section id="certifications" number="05" title="certifications">
              <Certifications />
            </Section>
          </Reveal>

          <Reveal>
            <Section id="contact" number="06" title="contact">
              <Contact />
            </Section>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}

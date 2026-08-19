import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { SelectedWork } from '@/components/selected-work'
import { ProjectChapter } from '@/components/project-chapter'
import { ProjectProgress } from '@/components/project-progress'
import { Experience } from '@/components/experience'
import { TechStack } from '@/components/tech-stack'
import { Recognition } from '@/components/recognition'
import { About } from '@/components/about'
import { RecruiterCta } from '@/components/recruiter-cta'
import { Contact } from '@/components/contact'
import { PROJECTS } from '@/lib/portfolio-data'

export default function Home() {
  return (
    <>
      <SiteNav />
      <ProjectProgress projects={PROJECTS} />
      <main>
        {/*
          To use your real photos, drop the files into /public and set the
          matching src:
            - Hero portrait:   <Hero profileSrc="/profile.jpg" />
            - Project images:  set `image` in lib/portfolio-data.ts
            - Achievement pics: set `image` in components/recognition.tsx
          Until then, labeled placeholders mark exactly where each image goes.
        */}
        <Hero profileSrc="/profile.png" />
        <SelectedWork />
        {PROJECTS.map((project, i) => (
          <ProjectChapter
            key={project.slug}
            project={project}
            isLast={i === PROJECTS.length - 1}
          />
        ))}
        <Experience />
        <TechStack />
        <Recognition />
        <About />
        <RecruiterCta />
        <Contact />
      </main>
    </>
  )
}

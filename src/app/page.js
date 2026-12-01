"use client";
import CredentialsSection from "@/components/home/CredentialsSection";
import HeroSection from "@/components/home/HeroSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import AboutMeSection from "@/components/home/AboutMe";
import ExperienceSection from "@/components/home/ExperienceSection";
import EducationSection from "@/components/home/EducationSection";
import SkillsSection from "@/components/home/SkillsSection";
import { useSiteContent } from "@/context/SiteContent";
import { useSitePreferences } from "@/context/SitePreferences";
const sections = { hero: HeroSection, projects: ProjectsSection, about: AboutMeSection, experience: ExperienceSection, education: EducationSection, skills: SkillsSection };
export default function Home() {
  const { content } = useSiteContent();
  const { language } = useSitePreferences();
  return <main>{content[language].sections.filter(item => item.visible).map(item => {
    const Component = sections[item.key];
    return Component ? <Component key={item.key}/> : ["publications", "certifications"].includes(item.key) ? <CredentialsSection key={item.key} section={item.key}/> : null;
  })}</main>;
}

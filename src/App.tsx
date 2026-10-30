import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { OrganizationsSection } from './sections/OrganizationsSection';
import { TechStackSection } from './sections/TechStackSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/Footer';

import { profileData } from './data/profile';
import { experienceData } from './data/experience';
import { projectsData } from './data/projects';
import { organizationsData } from './data/organizations';
import { techStackData } from './data/techStack';
import { certificationsData } from './data/certifications';
import { contactData } from './data/contact';
import { useScrollReveal } from './hooks/useScrollReveal';

export function App() {
  // Initialize one-shot scroll reveal per PRD Animasi
  useScrollReveal();

  return (
    <div className="portfolio-app-root">
      {/* Fixed Navigation */}
      <Navbar initials={profileData.initials} />

      {/* Main Content Area */}
      <main id="main-content">
        {/* 01. HOME */}
        <HeroSection profile={profileData} />

        {/* 02. EXPERIENCE */}
        <ExperienceSection experienceList={experienceData} />

        {/* 03. PROJECTS */}
        <ProjectsSection projects={projectsData} />

        {/* 04. ORGANIZATIONS */}
        <OrganizationsSection organizations={organizationsData} />

        {/* 05. TECH STACK */}
        <TechStackSection technologies={techStackData} />

        {/* 06. CERTIFICATIONS */}
        <CertificationsSection certifications={certificationsData} />

        {/* 07. CONTACT */}
        <ContactSection contact={contactData} />
      </main>

      {/* Footer */}
      <Footer
        initials={profileData.initials}
        githubUrl={profileData.socialLinks.github}
        linkedinUrl={profileData.socialLinks.linkedin}
        email={profileData.socialLinks.email}
      />
    </div>
  );
}

export default App;

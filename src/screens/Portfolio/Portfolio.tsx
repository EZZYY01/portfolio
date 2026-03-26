import { AboutMeSection } from "./sections/AboutMeSection/AboutMeSection";
import { ContactSection } from "./sections/ContactSection/ContactSection";
import { FooterSection } from "./sections/FooterSection";
import { PortfolioHeaderSection } from "./sections/PortfolioHeaderSection";
import { ProjectsGallerySection } from "./sections/ProjectsGallerySection";

export const Portfolio = (): JSX.Element => {
  return (
    <div className="flex flex-col w-full items-center relative bg-white dark:bg-[#121212] min-h-screen text-black dark:text-white transition-colors duration-300">
      <PortfolioHeaderSection />
      <ProjectsGallerySection />
      <AboutMeSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
};

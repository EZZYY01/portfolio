import { motion } from "framer-motion";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

// Project data for the 4 project cards
const projects = [
  {
    id: 1,
    cardImage: "/asos.svg",
    logoImage: "/image-9-1.png",
    figmaIcon: "/figma.svg",
    title: "ASOS Website replication",
    description: "Used Auto layouts and components for animation.",
    tags: ["Figma", "UI/UX", "Prototyping", "Web Design"],
  },
  {
    id: 2,
    cardImage: "/asos-1-3.png",
    logoImage: "/image-9.png",
    figmaIcon: "/figma.svg",
    title: "ASOS Website replication",
    description: "Used Auto layouts and components for animation.",
    tags: ["Figma", "UI/UX", "Prototyping", "Web Design"],
  },
  {
    id: 3,
    cardImage: "/asos-1-1.png",
    logoImage: "/image-9-2.png",
    figmaIcon: "/figma.svg",
    title: "ASOS Website replication",
    description: "Used Auto layouts and components for animation.",
    tags: ["Figma", "UI/UX", "Prototyping", "Web Design"],
  },
  {
    id: 4,
    cardImage: "/asos-1-2.png",
    logoImage: "/image-9-3.png",
    figmaIcon: "/figma.svg",
    title: "ASOS Website replication",
    description: "Used Auto layouts and components for animation.",
    tags: ["Figma", "UI/UX", "Prototyping", "Web Design"],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1.0] as const,
    },
  }),
};

export const AboutMeSection = (): JSX.Element => {
  return (
    <section className="w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)] lg:w-[calc(100%-6rem)] max-w-7xl mx-auto border-b border-solid border-[#757575] dark:border-[#333] py-12 px-2 sm:px-6 md:px-8 lg:px-[61px] transition-colors duration-300">
      {/* Section heading */}
      <motion.h2
        className="[font-family:'Manrope',Helvetica] font-semibold text-black dark:text-white text-3xl sm:text-4xl md:text-[40px] text-left tracking-[0] leading-[normal] mb-8 md:mb-10 transition-colors duration-300"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        My Projects
      </motion.h2>

      {/* Grid of project cards */}
      <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 sm:gap-x-8 lg:gap-x-[46px] gap-y-12 lg:gap-y-[70px]">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className="flex flex-col gap-3 group"
            custom={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Project preview card */}
            <motion.div
              whileHover={{
                y: -6,
                transition: { type: "spring", stiffness: 300, damping: 20 },
              }}
            >
              <Card className="w-full max-w-[496px] h-[400px] rounded-[20px] overflow-hidden border border-solid border-[#a9a9a9] dark:border-[#444] shadow-[0px_0px_10px_#00000040] dark:shadow-[0px_0px_15px_#00000080] bg-white dark:bg-[#1e1e1e] transition-all duration-300 group-hover:shadow-[0px_8px_30px_#00000060] dark:group-hover:shadow-[0px_8px_30px_#000000aa]">
                <CardContent className="p-0 h-full">

                  {/* Preview image */}
                  <img
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    alt={project.title}
                    src={project.cardImage}
                  />
                </CardContent>
              </Card>
            </motion.div>

            {/* Tags row */}
            <div className="flex flex-wrap items-center gap-2 mt-2">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="px-2 py-1 rounded-[20px] border border-solid border-black dark:border-[#666] shadow-[0px_4px_4px_#00000040] dark:shadow-[0px_4px_4px_#00000080] [font-family:'Manrope',Helvetica] font-normal text-black dark:text-[#ddd] text-xs sm:text-sm tracking-[0] leading-[normal] transition-colors duration-300"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Title and description row */}
            <div className="flex flex-col sm:flex-row sm:items-center items-start gap-2.5 mt-2">
              {/* Logo */}
              <div className="inline-flex flex-col items-start gap-2.5 bg-white dark:bg-[#1e1e1e] shrink-0 rounded-md transition-colors duration-300">
                <img
                  className="w-[100px] sm:w-[116px] h-auto"
                  alt="Image"
                  src={project.logoImage}
                />
              </div>
              {/* Title + description */}
              <div className="[font-family:'Manrope',Helvetica] font-normal text-black dark:text-[#e0e0e0] text-lg sm:text-xl tracking-[0] leading-[normal] transition-colors duration-300">
                <span className="font-semibold">{project.title}</span>
                <span className="font-semibold text-base hidden sm:inline">&nbsp;</span>
                <span className="font-semibold hidden sm:inline">
                  - <br />
                </span>
                <span className="text-sm sm:text-base block sm:inline mt-1 sm:mt-0">{project.description}</span>
              </div>
            </div>

            {/* Figma button */}
            <motion.div
              className="flex w-24 items-center justify-center gap-1 sm:gap-[5px] p-2 sm:p-2.5 rounded-[10px] border border-solid border-[#bebebe] dark:border-[#555] cursor-pointer transition-colors duration-300 mt-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <img
                className="w-5 h-5 sm:w-6 sm:h-6"
                alt="Mage figma"
                src={project.figmaIcon}
              />
              <span className="[font-family:'Manrope',Helvetica] font-medium text-black dark:text-[#ddd] text-xs sm:text-sm tracking-[0] leading-[normal] transition-colors duration-300">
                Figma
              </span>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

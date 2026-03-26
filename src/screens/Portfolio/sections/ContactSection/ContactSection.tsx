import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

// Skill accordion data
const skillItems = [
  {
    id: "uiux",
    icon: "/uiux.svg",
    iconAlt: "Fluent color UI/UX",
    iconClass:
      "w-[47px] h-11 rounded-[10px] border border-solid border-black dark:border-[#555] object-cover",
    title: "UI/UX Design",
    description:
      "Designing seamless and engaging user experiences through modern design practices and user-focused thinking.",
    tags: ["Figma", "Adobe XD", "Prototyping", "Sketch", "UX Research"],
  },
  {
    id: "react",
    icon: "/fluent-color-24-regular-1.png",
    iconAlt: "Fluent color React",
    iconClass:
      "w-[47px] h-11 rounded-[10px] border border-solid border-black dark:border-[#555] object-cover",
    title: "React",
    description:
      "Building dynamic and responsive web applications using modern React practices and a component-driven approach.",
    tags: ["React", "Hook", "Prototyping", "Context API", "Testing Library"],
  },
  {
    id: "graphic",
    icon: "/fluent-color-24-regular-2.svg",
    iconAlt: "Fluent color Graphic Design",
    iconClass: "w-[47px] h-11",
    title: "Graphic Design",
    description:
      "Delivering creative and meaningful designs that enhance brand identity and communicate with clarity and style.",
    tags: ["Photoshop", "Illustrator", "Design", "Creation", "UX Research"],
  },
];

// Contact link data
const contactLinks = [
  {
    id: "linkedin",
    icon: "/linkedin.svg",
    iconAlt: "Streamline linkedin",
    label: "LinkedIn",
  },
  {
    id: "email",
    icon: "/mail.svg",
    iconAlt: "Ic outline email",
    label: "Email",
  },
];

export const ContactSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center justify-center gap-2.5 px-4 sm:px-8 md:px-12 lg:px-24 py-24 sm:py-32 border-b border-solid border-[#616161] dark:border-[#333] transition-colors duration-300">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-[77px] w-full max-w-[1180px] justify-center">
        {/* Left: Accordion skill items */}
        <motion.div
          className="flex flex-col w-full md:w-1/2 lg:w-[410px] items-start gap-6 lg:gap-[30px]"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Accordion
            type="multiple"
            className="w-full flex flex-col gap-4 sm:gap-6 lg:gap-[30px]"
          >
            {skillItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <AccordionItem
                  value={item.id}
                  className="bg-[#00000001] dark:bg-[#ffffff06] rounded-[10px] overflow-hidden border border-solid border-[#cccccc] dark:border-[#444] backdrop-blur-[2.0px] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),inset_0_-1px_1px_rgba(0,0,0,0.3)] px-3 sm:px-5 py-0 transition-colors duration-300"
                >
                  <AccordionTrigger className="flex items-center justify-between py-2 sm:py-2.5 hover:no-underline gap-0">
                    <div className="flex items-center justify-between w-full gap-2 text-left">
                      <img
                        className={`shrink-0 w-8 h-8 sm:w-[47px] sm:h-11 ${item.iconClass.replace("w-[47px] h-11", "")}`}
                        alt={item.iconAlt}
                        src={item.icon}
                      />
                      <span className="font-medium text-[16px] sm:text-[22px] md:text-left text-center [font-family:'Manrope',Helvetica] text-black dark:text-white tracking-[0] leading-[normal] flex-1 transition-colors duration-300">
                        {item.title}
                      </span>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="pb-4">
                    <div className="flex flex-col items-start gap-4">
                      <p className="w-full [font-family:'Manrope',Helvetica] font-normal text-[#4d4d4d] dark:text-[#aaa] text-sm sm:text-base text-justify tracking-[0] leading-[normal] transition-colors duration-300">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-[10px]">
                        {item.tags.map((tag) => (
                          <Badge
                            key={tag}
                            className="inline-flex items-center justify-center gap-2.5 px-2 py-1 sm:py-1.5 bg-[#b5b5b5] dark:bg-[#333] rounded-[10px] border border-solid border-[#bababa] dark:border-[#555] hover:bg-[#b5b5b5] dark:hover:bg-[#444] cursor-default transition-colors duration-300"
                          >
                            <span className="[font-family:'Manrope',Helvetica] font-normal text-black dark:text-[#ddd] text-xs sm:text-sm tracking-[0] leading-[normal] transition-colors duration-300">
                              {tag}
                            </span>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* Right: About Me + contact links */}
        <motion.div
          className="flex flex-col w-full md:w-1/2 lg:w-[500px] items-start gap-6 lg:gap-[38px]"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        >
          <div className="flex flex-col items-start gap-4 lg:gap-[18px] w-full">
            <h2 className="w-full font-normal text-3xl sm:text-4xl md:text-[40px] [font-family:'Manrope',Helvetica] text-black dark:text-white tracking-[0] leading-[normal] transition-colors duration-300">
              <span className="font-semibold">👀</span>
              <span className="font-bold"> About M</span>
              <span className="font-semibold">e</span>
            </h2>

            <p className="w-full [font-family:'Manrope',Helvetica] font-normal text-black dark:text-[#ccc] text-lg sm:text-xl tracking-[1.00px] leading-[30px] sm:leading-[35px] transition-colors duration-300">
              I am an undergraduate scholar from Softwarica College of IT &amp;
              E-commerce, passionate about creativity and continuous learning. I
              enjoy building ideas, exploring design, and growing through every
              experience.
            </p>
          </div>

          {/* Contact buttons */}
          <div className="flex flex-wrap items-center gap-4 lg:gap-[22px]">
            {contactLinks.map((link) => (
              <motion.div
                key={link.id}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Button
                  variant="outline"
                  className="h-auto inline-flex p-2 sm:p-2.5 rounded-[10px] border border-solid border-[#aaaaaa] dark:border-[#555] items-center justify-center gap-2 sm:gap-2.5 bg-transparent hover:bg-gray-50 dark:hover:bg-[#ffffff10] transition-colors duration-300"
                >
                  <img className="w-5 h-5 sm:w-6 sm:h-6" alt={link.iconAlt} src={link.icon} />
                  <span className="[font-family:'Manrope',Helvetica] font-medium text-black dark:text-white text-base sm:text-xl tracking-[1.00px] leading-[normal] sm:leading-[35px] whitespace-nowrap transition-colors duration-300">
                    {link.label}
                  </span>
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

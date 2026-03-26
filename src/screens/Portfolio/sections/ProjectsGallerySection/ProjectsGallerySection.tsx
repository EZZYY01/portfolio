import { motion } from "framer-motion";

export const ProjectsGallerySection = (): JSX.Element => {
  return (
    <section className="relative flex flex-col w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)] lg:w-[calc(100%-6rem)] max-w-7xl bg-[#00000001] dark:bg-[#ffffff03] rounded-[20px] md:rounded-[30px] overflow-hidden border-t [border-top-style:solid] border-[#c0c0c0] dark:border-[#333] items-center justify-center gap-2.5 px-6 sm:px-12 md:px-20 lg:px-[120px] xl:px-[244px] py-16 md:py-24 xl:py-[120px] transition-all duration-300 mt-2 sm:mt-4">
      {/* Top shadow gradient below header */}
      <div className="absolute top-0 left-0 right-0 h-[60px] bg-gradient-to-b from-black/10 dark:from-black/40 to-transparent pointer-events-none z-10 transition-colors duration-300" />

      {/* Main content wrapper */}
      <div className="flex flex-col w-full max-w-[926px] items-center gap-16 md:gap-[122px]">
        {/* Top section: text + avatar + skill badges */}
        <div className="flex flex-col items-center md:items-start gap-[19px] w-full">
          {/* Name, description, and avatar row */}
          <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-10 md:gap-[121px] w-full text-center md:text-left">
            {/* Name and description */}
            <motion.div
              className="flex flex-col flex-1 items-center md:items-start gap-4 md:gap-5"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h1 className="w-full mt-[-1.00px] [font-family:'Manrope',Helvetica] font-semibold text-black dark:text-white text-3xl sm:text-4xl lg:text-[40px] tracking-[0] leading-[normal] transition-colors duration-300">
                Manish Shrestha
              </h1>
              <p className="w-full [font-family:'Manrope',Helvetica] font-normal text-[#636363] dark:text-[#a0a0a0] text-base sm:text-lg tracking-[0] leading-[normal] transition-colors duration-300">
                I am comfortable in UX/UI and graphic design, passionate about
                building meaningful and user-focused interfaces, and can develop
                visually engaging websites and apps.
              </p>
            </motion.div>

            {/* Profile avatar */}
            <motion.img
              className="w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] flex-shrink-0"
              alt="Frame"
              src="/frame-10.svg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            />
          </div>

          {/* Skill badges / tool icons strip */}
          <div className="w-full flex justify-center md:justify-start mt-6 md:mt-0">
            <div className="relative w-full max-w-[444px] h-[75px] overflow-hidden rounded-[20px] md:rounded-none">
              <img
                className="w-px absolute top-0 left-0 h-[75px] hidden sm:block"
                alt="Group"
                src="/group-2.png"
              />
              <div className="absolute top-0 left-0 h-[75px] flex animate-scroll-left" style={{ width: "calc(444px * 2 + 20px)" }}>
                <img
                  className="h-[75px] flex-shrink-0"
                  alt="Group"
                  src="/hero1.svg"
                  style={{ width: "444px" }}
                />
                <div className="w-[20px] flex-shrink-0" />
                <img
                  className="h-[75px] flex-shrink-0"
                  alt="Group"
                  src="/hero1.svg"
                  style={{ width: "444px" }}
                />
                <div className="w-[20px] flex-shrink-0" />
              </div>
              {/* Top ellipse mask */}
              <div className="absolute top-[-31px] left-1/2 -translate-x-1/2 w-[444px] h-[53px] bg-[#f8f8f8] dark:bg-[#121212] rounded-[222px/26.5px] transition-colors duration-300" />
              {/* Bottom ellipse mask */}
              <div className="absolute top-[52px] left-1/2 -translate-x-1/2 w-[444px] h-[53px] bg-[#f8f8f8] dark:bg-[#121212] rounded-[222px/26.5px] transition-colors duration-300" />
            </div>
          </div>
        </div>

        {/* Scroll indicator / bottom frame */}
        <motion.img
          className="flex-[0_0_auto] w-[40px] md:w-auto mt-4 md:mt-0"
          alt="Frame"
          src="/mouse.svg"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </section>
  );
};

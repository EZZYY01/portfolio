import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../../../../components/ui/button";

const navLinks = [{ label: "About" }, { label: "Resume" }];

export const PortfolioHeaderSection = (): JSX.Element => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains("dark")) {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  };

  return (
    <header className="flex w-full h-[80px] md:h-[100px] items-center justify-between gap-2 md:gap-[10px] px-4 sm:px-8 lg:px-[130px] py-2.5 bg-[#ffffffb2] dark:bg-[#1a1a1ab2] backdrop-blur-[10px] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),inset_1px_0_0_rgba(255,255,255,0.04),inset_0_-1px_1px_rgba(0,0,0,0.3),inset_-1px_0_1px_rgba(0,0,0,0.2)] transition-colors duration-300 z-50 sticky top-0">
      {/* Logo / Title */}
      <motion.div
        className="flex items-center justify-center gap-2.5 shrink-0"
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <span className="[font-family:'Manrope',Helvetica] font-bold text-2xl md:text-4xl text-black dark:text-white text-center tracking-[0] leading-[normal] transition-colors duration-300">
          Portfolio
        </span>
      </motion.div>

      {/* Right side: nav links + icon */}
      <div className="flex items-center justify-end gap-3 sm:gap-6 md:gap-10">
        <nav className="flex items-center gap-2 sm:gap-5">
          {navLinks.map((link) => (
            <motion.div
              key={link.label}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Button
                variant="outline"
                className="h-auto inline-flex items-center justify-center gap-1 sm:gap-2.5 px-3 sm:px-5 py-1 sm:py-[5px] bg-[#00000001] dark:bg-[#ffffff08] rounded-[333px] border border-solid border-[#aeaeae] dark:border-[#444] backdrop-blur-[2.0px] [font-family:'Manrope',Helvetica] font-normal text-black dark:text-white text-[15px] sm:text-lg md:text-2xl text-center tracking-[0] leading-[normal] hover:bg-[#00000008] dark:hover:bg-[#ffffff12] transition-colors duration-300"
              >
                {link.label}
              </Button>
            </motion.div>
          ))}
        </nav>

        {/* Dark mode / theme toggle icon */}
        <motion.div
          onClick={toggleTheme}
          className="cursor-pointer flex items-center justify-center w-[36px] h-[36px] rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
          whileTap={{ scale: 0.85 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.svg
                key="sun"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-yellow-400"
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
              </motion.svg>
            ) : (
              <motion.svg
                key="moon"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-gray-700"
                initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </header>
  );
};

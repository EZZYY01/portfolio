import { motion } from "framer-motion";
import { Button } from "../../../../components/ui/button";

const navLinks = ["home", "projects", "about", "portfolio"];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="flex flex-col w-full items-center justify-center gap-2.5 px-6 sm:px-12 md:px-[100px] pt-16 md:pt-[100px] pb-16 md:pb-24 transition-colors duration-300">
      <div className="flex flex-col md:flex-row w-full max-w-[787px] items-start md:items-center justify-between gap-12 md:gap-0">
        {/* Left: Thank you message and Contact button */}
        <motion.div
          className="flex flex-col items-start gap-6 sm:gap-[35px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex flex-col items-start gap-4 sm:gap-6">
            <h2 className="[font-family:'Manrope',Helvetica] font-bold text-black dark:text-white text-3xl sm:text-4xl md:text-[40px] tracking-[0] leading-[normal] transition-colors duration-300">
              Thank you for visiting!
            </h2>
            <p className="[font-family:'Manrope',Helvetica] font-normal text-black dark:text-[#bbb] text-lg sm:text-xl tracking-[0] leading-[normal] transition-colors duration-300">
              Got questions, comments or feedback?
              <br />
              Feel free to reach out and contact me :)
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Button className="w-[140px] sm:w-[180px] h-[50px] sm:h-[70px] bg-[#363636] dark:bg-[#e0e0e0] hover:bg-[#363636]/90 dark:hover:bg-[#ccc] rounded-[10px] [font-family:'Manrope',Helvetica] font-medium text-lg sm:text-xl text-white dark:text-[#121212] transition-colors duration-300">
              Contact
            </Button>
          </motion.div>
        </motion.div>

        {/* Right: Navigation links */}
        <motion.nav
          className="flex flex-col items-start gap-4 sm:gap-[35px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        >
          <h3 className="[font-family:'Manrope',Helvetica] font-semibold text-black dark:text-white text-xl sm:text-2xl tracking-[0] leading-[normal] transition-colors duration-300">
            Navigation
          </h3>
          <ul className="flex flex-col w-[81px] items-start gap-3 sm:gap-[15px]">
            {navLinks.map((link, index) => (
              <motion.li
                key={link}
                className="w-full"
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.08, duration: 0.3 }}
              >
                <a
                  href={`#${link}`}
                  className="[font-family:'Manrope',Helvetica] font-medium text-black dark:text-[#bbb] text-lg sm:text-xl tracking-[0] leading-[normal] hover:underline dark:hover:text-white transition-colors duration-200 capitalize"
                >
                  {link}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.nav>
      </div>
    </footer>
  );
};

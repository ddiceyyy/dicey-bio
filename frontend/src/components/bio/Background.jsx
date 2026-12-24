import { motion, useScroll, useTransform } from "framer-motion";
import { PROFILE } from "../../config";

export const Background = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#08090a]" aria-hidden>
      <motion.div
        className="absolute inset-[-10%] bg-cover bg-center grayscale will-change-transform"
        style={{ backgroundImage: `url(${PROFILE.background})`, y }}
        initial={{ scale: 1.18, opacity: 0 }}
        animate={{ scale: 1.06, opacity: 1 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_30%_20%,rgba(8,9,10,0.35)_0%,rgba(8,9,10,0.78)_60%,rgba(8,9,10,0.95)_100%)]" />
      <div className="grain" />
    </div>
  );
};

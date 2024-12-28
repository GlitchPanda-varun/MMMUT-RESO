import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "../../components/ui/button";
import { Play, ExternalLink } from "lucide-react";
import Lottie from "./clubscomponents/LottiePlayer";

export default function SamagraDownload() {
  const [isHovered, setIsHovered] = useState(false);

  const playStoreUrl =
    "https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share";

  const iconVariants = {
    initial: { x: 0 },
    hover: { x: 5 },
  };

  const textVariants = {
    initial: { x: 0 },
    hover: { x: -3 },
  };

  const bgVariants = {
    initial: { opacity: 0, scale: 0 },
    hover: { opacity: 1, scale: 100 },
  };

  return (
    <Button
      className="cursor-pointer relative overflow-hidden flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#8a52a8] to-[#1e1724] text-primary-foreground hover:bg-gradient-to-r hover:from-[#3498db] hover:to-[#2980b9]/90 group hover:cursor-pointer hover:translate-x-1"
      style={{ transition: "transform 0.4s ease-in-out" }}
      onClick={() => window.open(playStoreUrl, "_blank")}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="absolute top-1/2 left-1/2 w-0.5 h-0.5 bg-primary-foreground rounded-full -z-10"
        initial="initial"
        animate={isHovered ? "hover" : "initial"}
        variants={bgVariants}
        transition={{ duration: 0.3 }}
      />
      <Play className="w-5 h-5 relative z-10 text-white" />
      <motion.span
        className="relative z-10 text-white font-semibold font-sans"
        initial="initial"
        animate={isHovered ? "hover" : "initial"}
        variants={textVariants}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        Samagra App
      </motion.span>
      <motion.div
        initial="initial"
        animate={isHovered ? "hover" : "initial"}
        variants={iconVariants}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        {/* <ExternalLink className="w-4 h-4 relative z-10" />
         */}
        {/* <div className="relative rounded-full border-[1px] border-[#8d7272] bg-white h-[40px] w-[40px] mb-4 shadow-lg"> */}
        {isHovered && (
          <Lottie
            link="https://lottie.host/fca2e2e9-3fb9-4cff-a0a3-1ec9130b741a/spsIS0Edrz.json"
            wid={"50px"}
            hig={"50px"}
          />
        )}
        {useEffect(() => {
          const interval = setInterval(() => {
            setIsHovered((prev) => !prev);
          }, 60000);
          return () => clearInterval(interval);
        }, [])}
        {/* </div> */}
      </motion.div>
    </Button>
  );
}

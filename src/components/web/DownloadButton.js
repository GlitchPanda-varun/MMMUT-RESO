import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play, ExternalLink } from "lucide-react";

export default function SamagraDownload() {
  const [isHovered, setIsHovered] = useState(false);

  // Replace this URL with your actual Google Play Store app URL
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
      className="relative overflow-hidden flex items-center justify-center space-x-2 px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 group"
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
      <Play className="w-5 h-5 relative z-10" />
      <motion.span
        className="font-semibold relative z-10"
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
        <ExternalLink className="w-4 h-4 relative z-10" />
      </motion.div>
    </Button>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../../components/ui/button";
import { LogIn } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginB() {
  const [isHovered, setIsHovered] = useState(false);
  const router = useRouter();
  const iconVariants = {
    initial: { rotate: 0 },
    hover: { rotate: 180 },
  };

  const textVariants = {
    initial: { x: 0 },
    hover: { x: 5 },
  };

  const bgVariants = {
    initial: { opacity: 0 },
    hover: { opacity: 1 },
  };
  const handleRedirect = (e) => {
    try {
      router.push("/auth/Login");
    } catch (error) {
      return;
    }
  };

  return (
    <Button
      className="relative overflow-hidden px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleRedirect}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500"
        initial="initial"
        animate={isHovered ? "hover" : "initial"}
        variants={bgVariants}
        transition={{ duration: 0.3 }}
      />
      <div className="relative z-10 flex items-center justify-center space-x-2">
        <motion.div
          initial="initial"
          animate={isHovered ? "hover" : "initial"}
          variants={iconVariants}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
        >
          <LogIn className="w-5 h-5" />
        </motion.div>
        <motion.span
          className="font-semibold"
          initial="initial"
          animate={isHovered ? "hover" : "initial"}
          variants={textVariants}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          Student Login
        </motion.span>
      </div>
    </Button>
  );
}

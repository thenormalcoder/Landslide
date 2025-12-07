import React, { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

const Animate = () => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    const animation = animate(count, 5001, { duration: 3.5 });

    return animation.stop;
  }, []);

  return (
    <div className="flex justify-center bg-lime-600 p-4">
      <motion.h1
        className="text-5xl text-slate-700 font-bold"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        Lives Saved till now:
      </motion.h1>
      
      <motion.h1
        className="text-5xl text-white font-bold"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 3.5, ease: "easeInOut" }}
      >
        {rounded}
      </motion.h1>
    </div>
  );
};

export default Animate;

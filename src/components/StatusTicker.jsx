import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const HOLD = 2800; // ms d'affichage de chaque mot
const ease = [0.2, 0.8, 0.2, 1];

// « Disponible pour … » : chaque mot bascule en 3D lettre par lettre ; le trait lime dessous
// se remplit jusqu'au mot suivant.
const StatusTicker = ({ lead, items }) => {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % items.length), HOLD);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <span className="inline-flex items-center gap-2.5 text-base">
      <span className="sr-only">{lead} {items.join(", ")}</span>
      <span aria-hidden="true" className="text-ink/60">{lead}</span>
      <motion.span
        layout
        transition={{ layout: { duration: 0.4, ease } }}
        aria-hidden="true"
        className="relative inline-flex pb-1.5 overflow-hidden [perspective:500px] whitespace-nowrap"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={i} className="inline-flex font-medium text-ink">
            {[...items[i]].map((c, k) => (
              <motion.span
                key={k}
                initial={{ rotateX: -90, y: "50%", opacity: 0 }}
                animate={{ rotateX: 0, y: 0, opacity: 1 }}
                exit={{ rotateX: 90, y: "-50%", opacity: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.5, delay: k * 0.022, ease }}
                className="inline-block whitespace-pre [transform-origin:50%_50%_-8px]"
              >
                {c}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
        <motion.span
          key={`bar-${i}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: HOLD / 1000, ease: "linear" }}
          className="absolute left-0 right-0 bottom-0 h-[2px] bg-accent origin-left"
        />
        <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-line/10" />
      </motion.span>
    </span>
  );
};

export default StatusTicker;

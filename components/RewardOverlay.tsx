"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, animate } from "framer-motion";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useYapin } from "@/lib/store";
import { YAPIN_PERSONAJE_URL } from "@/lib/data";
import { Boton } from "./Boton";
import { YapitasBalanceMini } from "./YapitasBalance";
import { ImagePlaceholder } from "./ImagePlaceholder";

const CONFETTI = [
  { x: -68, y: -18, delay: 0.05, size: 7, color: "#E8821A", rotate: 15 },
  { x: 61, y: -32, delay: 0.1, size: 6, color: "#C06B12", rotate: -20 },
  { x: -50, y: 40, delay: 0.15, size: 5, color: "#F0C169", rotate: 40 },
  { x: 72, y: 25, delay: 0.08, size: 8, color: "#E8821A", rotate: -10 },
  { x: 0, y: -61, delay: 0.2, size: 6, color: "#C06B12", rotate: 25 },
  { x: -25, y: -54, delay: 0.12, size: 5, color: "#F0C169", rotate: -30 },
  { x: 32, y: 58, delay: 0.18, size: 6, color: "#E8821A", rotate: 10 },
  { x: -79, y: 11, delay: 0.22, size: 5, color: "#C06B12", rotate: 5 },
];

function AnimatedYapitas({ from, to }: { from: number; to: number }) {
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    const controls = animate(from, to, {
      duration: 0.7,
      delay: 0.25,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [from, to]);

  return <>{display}</>;
}

export function RewardOverlay() {
  const { rewardOpen, rewardPayload, closeReward, yapitasTotal } = useYapin();
  const router = useRouter();

  const handleClose = () => {
    closeReward();
  };

  const handleSeguirDescubriendo = () => {
    closeReward();
    router.push("/home");
  };

  const handleVerExperiencia = () => {
    closeReward();
    router.push("/mi-experiencia");
  };

  return (
    <AnimatePresence>
      {rewardOpen && rewardPayload && (
        <motion.div
          className="absolute inset-0 z-50 flex items-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-text-primary/55"
            onClick={handleClose}
          />
          <motion.div
            className="relative w-full bg-bg rounded-t-sheet px-6 pt-7 pb-8 flex flex-col gap-5 items-center overflow-hidden"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
          >
            <div className="w-9 h-1 rounded-full bg-border-default absolute top-2 left-1/2 -translate-x-1/2" />
            <button
              onClick={handleClose}
              className="absolute top-4 right-4"
              aria-label="Cerrar"
            >
              <X size={20} className="text-text-primary" />
            </button>

            <div className="relative flex flex-col items-center gap-3 pt-3">
              <div className="relative w-40 h-40 flex items-center justify-center">
                <div
                  className="absolute inset-[-50px] rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(232,130,26,0.35) 0%, rgba(232,130,26,0) 70%)",
                  }}
                />
                {CONFETTI.map((p, i) => (
                  <motion.span
                    key={i}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                      width: p.size,
                      height: p.size,
                      backgroundColor: p.color,
                      left: "50%",
                      top: "50%",
                    }}
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.3, rotate: 0 }}
                    animate={{ opacity: [0, 1, 0], x: p.x, y: p.y, scale: 1, rotate: p.rotate }}
                    transition={{ duration: 0.9, delay: p.delay, ease: "easeOut" }}
                  />
                ))}
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 15 }}
                >
                  <ImagePlaceholder src={YAPIN_PERSONAJE_URL} alt="Yapín" variant="illustration" brand />
                </motion.div>
              </div>
              <p className="text-lg font-medium text-text-primary text-center">
                Descubriste un nuevo beneficio Discover
              </p>
            </div>

            <p className="text-sm text-text-secondary text-center leading-relaxed">
              Ganaste +{rewardPayload.yapitas} Yapitas por tu beneficio en {rewardPayload.comercio}
            </p>

            <p className="text-[13px] text-yapin-text text-center -mt-2">
              Ya forma parte de tu experiencia Discover
            </p>

            <YapitasBalanceMini
              total={yapitasTotal}
              displayOverride={
                <AnimatedYapitas from={yapitasTotal - rewardPayload.yapitas} to={yapitasTotal} />
              }
            />

            <div className="w-full flex flex-col gap-2.5 pt-1">
              <Boton onClick={handleSeguirDescubriendo}>Seguir descubriendo</Boton>
              <Boton variant="secondary" onClick={handleVerExperiencia}>
                Ver mi experiencia
              </Boton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

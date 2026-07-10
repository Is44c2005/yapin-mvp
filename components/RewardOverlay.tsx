"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useYapin } from "@/lib/store";
import { Boton } from "./Boton";
import { YapitasBalanceMini } from "./YapitasBalance";

export function RewardOverlay() {
  const { rewardOpen, rewardPayload, closeReward, yapitasTotal } = useYapin();
  const router = useRouter();

  const handleClose = () => {
    closeReward();
  };

  const handleSeguirExplorando = () => {
    closeReward();
    router.push("/home");
  };

  const handleVerProgreso = () => {
    closeReward();
    router.push("/progreso");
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
            className="relative w-full bg-bg rounded-t-sheet px-6 pt-7 pb-8 flex flex-col gap-5 items-center"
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

            <div className="flex flex-col items-center gap-3 pt-3">
              <div className="w-20 h-20 rounded-full bg-teal-bg flex items-center justify-center">
                <Star size={36} className="text-teal-text" />
              </div>
              <p className="text-[28px] font-medium text-text-primary">
                +{rewardPayload.yapitas} Yapitas
              </p>
            </div>

            <p className="text-sm text-text-secondary text-center leading-relaxed">
              Sigue así, vas construyendo tu camino con Discover
            </p>

            <YapitasBalanceMini total={yapitasTotal} />

            <div className="w-full flex flex-col gap-2.5 pt-1">
              <Boton onClick={handleSeguirExplorando}>Seguir explorando</Boton>
              <Boton variant="secondary" onClick={handleVerProgreso}>
                Ver mi progreso
              </Boton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

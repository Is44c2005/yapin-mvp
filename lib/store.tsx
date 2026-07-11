"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

type RewardPayload = {
  yapitas: number;
  comercio: string;
};

type YapinState = {
  yapitasTotal: number;
  beneficiosReclamados: string[];
  beneficiosDescubiertos: string[];
  rewardOpen: boolean;
  rewardPayload: RewardPayload | null;
  reclamarBeneficio: (id: string, comercio: string, yapitas: number) => void;
  descubrirBeneficio: (id: string) => void;
  closeReward: () => void;
};

const YapinContext = createContext<YapinState | null>(null);

export function YapinProvider({ children }: { children: React.ReactNode }) {
  const [yapitasTotal, setYapitasTotal] = useState(340);
  const [beneficiosReclamados, setBeneficiosReclamados] = useState<string[]>([]);
  const [beneficiosDescubiertos, setBeneficiosDescubiertos] = useState<string[]>([]);
  const [rewardOpen, setRewardOpen] = useState(false);
  const [rewardPayload, setRewardPayload] = useState<RewardPayload | null>(null);

  const closeReward = useCallback(() => {
    setRewardOpen(false);
  }, []);

  const descubrirBeneficio = useCallback((id: string) => {
    setBeneficiosDescubiertos((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const reclamarBeneficio = useCallback(
    (id: string, comercio: string, yapitas: number) => {
      setBeneficiosDescubiertos((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setBeneficiosReclamados((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setYapitasTotal((prev) => prev + yapitas);
      setRewardPayload({ yapitas, comercio });
      setRewardOpen(true);
    },
    []
  );

  return (
    <YapinContext.Provider
      value={{
        yapitasTotal,
        beneficiosReclamados,
        beneficiosDescubiertos,
        rewardOpen,
        rewardPayload,
        reclamarBeneficio,
        descubrirBeneficio,
        closeReward,
      }}
    >
      {children}
    </YapinContext.Provider>
  );
}

export function useYapin() {
  const ctx = useContext(YapinContext);
  if (!ctx) throw new Error("useYapin debe usarse dentro de YapinProvider");
  return ctx;
}

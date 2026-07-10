"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

type RewardPayload = {
  yapitas: number;
  origen: "beneficio" | "microleccion";
  returnTo: string;
};

type YapinState = {
  carrera: string | null;
  interesesSeleccionados: string[];
  yapitasTotal: number;
  beneficiosReclamados: string[];
  microleccionesCompletadas: string[];
  rewardOpen: boolean;
  rewardPayload: RewardPayload | null;
  setCarrera: (c: string) => void;
  toggleInteres: (id: string) => void;
  reclamarBeneficio: (id: string, yapitas: number) => void;
  completarMicroleccion: (id: string, yapitas: number) => void;
  openReward: (payload: RewardPayload) => void;
  closeReward: () => void;
};

const YapinContext = createContext<YapinState | null>(null);

export function YapinProvider({ children }: { children: React.ReactNode }) {
  const [carrera, setCarreraState] = useState<string | null>(null);
  const [interesesSeleccionados, setInteresesSeleccionados] = useState<string[]>([]);
  const [yapitasTotal, setYapitasTotal] = useState(340);
  const [beneficiosReclamados, setBeneficiosReclamados] = useState<string[]>([]);
  const [microleccionesCompletadas, setMicroleccionesCompletadas] = useState<string[]>([]);
  const [rewardOpen, setRewardOpen] = useState(false);
  const [rewardPayload, setRewardPayload] = useState<RewardPayload | null>(null);

  const setCarrera = useCallback((c: string) => setCarreraState(c), []);

  const toggleInteres = useCallback((id: string) => {
    setInteresesSeleccionados((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }, []);

  const openReward = useCallback((payload: RewardPayload) => {
    setRewardPayload(payload);
    setYapitasTotal((prev) => prev + payload.yapitas);
    setRewardOpen(true);
  }, []);

  const closeReward = useCallback(() => {
    setRewardOpen(false);
  }, []);

  const reclamarBeneficio = useCallback(
    (id: string, yapitas: number) => {
      setBeneficiosReclamados((prev) => (prev.includes(id) ? prev : [...prev, id]));
    },
    []
  );

  const completarMicroleccion = useCallback((id: string, yapitas: number) => {
    setMicroleccionesCompletadas((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  return (
    <YapinContext.Provider
      value={{
        carrera,
        interesesSeleccionados,
        yapitasTotal,
        beneficiosReclamados,
        microleccionesCompletadas,
        rewardOpen,
        rewardPayload,
        setCarrera,
        toggleInteres,
        reclamarBeneficio,
        completarMicroleccion,
        openReward,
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

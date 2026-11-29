"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type NetworkStatus = "online" | "offline";

const NetworkStateContext = createContext<{ status: NetworkStatus; isOnline: boolean } | null>(null);

/** NetworkStateProvider — online/offline (twin of NetworkStateService). */
export function NetworkStateProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<NetworkStatus>("online");

  useEffect(() => {
    const update = () => setStatus(navigator.onLine ? "online" : "offline");
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return <NetworkStateContext.Provider value={{ status, isOnline: status === "online" }}>{children}</NetworkStateContext.Provider>;
}

export function useNetworkState() {
  const ctx = useContext(NetworkStateContext);
  if (!ctx) throw new Error("useNetworkState must be used within NetworkStateProvider");
  return ctx;
}

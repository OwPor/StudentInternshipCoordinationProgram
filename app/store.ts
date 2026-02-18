import { create } from "zustand";
import type { UserRole } from "./mockData";

type ActiveView = "dashboard" | "documents" | "messages";

interface PortalStore {
    role: UserRole;
    activeView: ActiveView;
    sidebarOpen: boolean;
    showLanding: boolean;
    setRole: (role: UserRole) => void;
    setActiveView: (view: ActiveView) => void;
    setSidebarOpen: (open: boolean) => void;
    toggleSidebar: () => void;
    enterPortal: () => void;
    goToLanding: () => void;
}

export const usePortalStore = create<PortalStore>((set) => ({
    role: "Admin",
    activeView: "dashboard",
    sidebarOpen: false,
    showLanding: true,
    setRole: (role) => set({ role }),
    setActiveView: (view) => set({ activeView: view, sidebarOpen: false }),
    setSidebarOpen: (open) => set({ sidebarOpen: open }),
    toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
    enterPortal: () => set({ showLanding: false }),
    goToLanding: () => set({ showLanding: true, sidebarOpen: false }),
}));

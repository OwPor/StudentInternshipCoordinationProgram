"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Bell } from "lucide-react";

import { usePortalStore } from "./store";
import { fadeVariants } from "./components/shared";

import Sidebar from "./components/Sidebar";
import AdminDashboard from "./components/AdminDashboard";
import StudentDashboard from "./components/StudentDashboard";
import CompanyFacultyDashboard from "./components/CompanyFacultyDashboard";
import DocumentsView from "./components/DocumentsView";
import MessagesView from "./components/MessagesView";
import LandingPage from "./components/LandingPage";

import { Button } from "@/components/ui/button";

export default function Group_3Portal() {
  const { role, activeView, toggleSidebar, showLanding } = usePortalStore();

  const viewTitles: Record<string, string> = {
    dashboard: `${role} Dashboard`,
    documents: "Source of Truth Library",
    messages: "Notifications & Messages",
  };

  return (
    <AnimatePresence mode="wait">
      {showLanding ? (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.4 }}
        >
          <LandingPage />
        </motion.div>
      ) : (
        <motion.div
          key="portal"
          initial={{ opacity: 1, scale: 1.01 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-screen bg-background"
        >
          <Sidebar />

          {/* Main Content — offset for desktop sidebar */}
          <main className="flex-1 overflow-auto lg:ml-64">
            {/* Top bar */}
            <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border/40 bg-background/80 px-4 py-3 backdrop-blur-md sm:px-6 sm:py-4 lg:px-8">
              <div className="flex items-center gap-3">
                {/* Hamburger — mobile only */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  onClick={toggleSidebar}
                >
                  <Menu className="h-5 w-5" />
                </Button>
                <div>
                  <h2 className="text-lg font-bold text-foreground sm:text-xl">
                    {viewTitles[activeView]}
                  </h2>
                  <p className="hidden text-xs text-muted-foreground sm:block">
                    {new Date().toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                    3
                  </span>
                </Button>
              </div>
            </header>

            {/* Dashboard Content with AnimatePresence for smooth transitions */}
            <div className="p-4 sm:p-6 lg:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${role}-${activeView}`}
                  variants={fadeVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {activeView === "dashboard" && (
                    <>
                      {role === "Admin" && <AdminDashboard />}
                      {role === "Student" && <StudentDashboard />}
                      {(role === "Company" || role === "Faculty") && (
                        <CompanyFacultyDashboard role={role} />
                      )}
                    </>
                  )}
                  {activeView === "documents" && <DocumentsView />}
                  {activeView === "messages" && <MessagesView />}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

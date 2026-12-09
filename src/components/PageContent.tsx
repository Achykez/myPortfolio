"use client";

import React, { useState, useEffect } from "react";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { useTheme } from "../contexts/ThemeContext";
import { featuredProjects, suspendedProjects } from "../data";
import { Navigation } from "./Navigation";
import { ComingSoonModal } from "./ComingSoonModal";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { Project } from "../types/project";
import { Backdrop } from "./sections/Backdrop";
import { Hero } from "./sections/Hero";
import { Services } from "./sections/Services";
import { TechStack } from "./sections/TechStack";
import { Projects } from "./sections/Projects";
import { Experience } from "./sections/Experience";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";

export function PageContent() {
  const { theme } = useTheme();
  // Featured live products always render; projects from the database are appended.
  const [projects, setProjects] = useState<Project[]>(featuredProjects);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [comingSoonModal, setComingSoonModal] = useState<{
    isOpen: boolean;
    storeType: "appstore" | "playstore";
  }>({ isOpen: false, storeType: "appstore" });

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const res = await fetch("/api/projects", { signal: controller.signal });
        const data = await res.json();
        if (res.ok) {
          const hidden = new Set(
            [...featuredProjects.map((p) => p.title), ...suspendedProjects].map((t) => t.toLowerCase())
          );
          const extra = (data.projects || []).filter(
            (p: Project) => !hidden.has(p.title.toLowerCase())
          );
          setProjects([...featuredProjects, ...extra]);
        }
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          console.error("Failed to fetch projects:", error);
        }
      } finally {
        setProjectsLoading(false);
      }
    })();
    return () => controller.abort();
  }, []);

  return (
    <StyledThemeProvider theme={theme}>
      <Backdrop />
      <Navigation />
      <main>
        <Hero />
        <Services />
        <TechStack />
        <Projects
          projects={projects}
          loading={projectsLoading}
          onComingSoon={(storeType) => setComingSoonModal({ isOpen: true, storeType })}
          onOpen={(p) => {
            setSelectedProject(p);
            setIsProjectModalOpen(true);
          }}
        />
        <Experience />
        <About />
        <Contact />
      </main>
      <ComingSoonModal
        isOpen={comingSoonModal.isOpen}
        onClose={() => setComingSoonModal({ isOpen: false, storeType: "appstore" })}
        storeType={comingSoonModal.storeType}
      />
      <ProjectDetailModal
        isOpen={isProjectModalOpen}
        onClose={() => {
          setIsProjectModalOpen(false);
          setSelectedProject(null);
        }}
        project={selectedProject}
        onComingSoon={(storeType) => {
          setIsProjectModalOpen(false);
          setComingSoonModal({ isOpen: true, storeType });
        }}
      />
    </StyledThemeProvider>
  );
}

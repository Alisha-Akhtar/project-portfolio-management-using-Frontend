import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { STORAGE_KEYS } from '../utils/storageKeys';
import { getItem, setItem } from '../utils/localStorage';
import { seedProjects } from '../data/seedProjects';

const ProjectContext = createContext(undefined);

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Seed localStorage with dummy data on first run, then load.
  useEffect(() => {
    const timer = setTimeout(() => {
      const existing = getItem(STORAGE_KEYS.PROJECTS, null);
      if (existing === null) {
        setItem(STORAGE_KEYS.PROJECTS, seedProjects);
        setProjects(seedProjects);
      } else {
        setProjects(existing);
      }
      setIsLoading(false);
    }, 500); // visible loading state for the dashboard/grid
    return () => clearTimeout(timer);
  }, []);

  const persist = useCallback((next) => {
    setProjects(next);
    setItem(STORAGE_KEYS.PROJECTS, next);
  }, []);

  const addProject = useCallback(
    (projectData) => {
      const newProject = {
        id: `proj-${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...projectData,
      };
      setProjects((prev) => {
        const next = [newProject, ...prev];
        setItem(STORAGE_KEYS.PROJECTS, next);
        return next;
      });
      return newProject;
    },
    []
  );

  const getProjectById = useCallback(
    (id) => projects.find((p) => p.id === id) || null,
    [projects]
  );

  const deleteProject = useCallback(
    (id) => {
      setProjects((prev) => {
        const next = prev.filter((p) => p.id !== id);
        setItem(STORAGE_KEYS.PROJECTS, next);
        return next;
      });
    },
    []
  );

  const stats = useMemo(() => {
    const total = projects.length;
    const completed = projects.filter((p) => p.status === 'Completed').length;
    const inProgress = projects.filter((p) => p.status === 'In Progress').length;
    const onHold = projects.filter((p) => p.status === 'On Hold').length;

    const categoryCounts = projects.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});

    const topCategory =
      Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

    return { total, completed, inProgress, onHold, categoryCounts, topCategory };
  }, [projects]);

  const value = useMemo(
    () => ({
      projects,
      isLoading,
      stats,
      addProject,
      getProjectById,
      deleteProject,
      persist,
    }),
    [projects, isLoading, stats, addProject, getProjectById, deleteProject, persist]
  );

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
}

export function useProjects() {
  const ctx = useContext(ProjectContext);
  if (!ctx) throw new Error('useProjects must be used within ProjectProvider');
  return ctx;
}

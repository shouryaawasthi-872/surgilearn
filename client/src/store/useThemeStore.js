import { create } from 'zustand';

const getInitialTheme = () => {
  const saved = localStorage.getItem('surgilearn_theme');
  if (saved) return saved === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const useThemeStore = create((set) => ({
  isDark: getInitialTheme(),
  toggleTheme: () =>
    set((state) => {
      const next = !state.isDark;
      localStorage.setItem('surgilearn_theme', next ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', next);
      return { isDark: next };
    }),
  initTheme: () =>
    set((state) => {
      document.documentElement.classList.toggle('dark', state.isDark);
      return state;
    }),
}));

export default useThemeStore;

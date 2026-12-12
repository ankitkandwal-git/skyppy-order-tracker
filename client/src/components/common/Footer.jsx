import { FaGithub } from "react-icons/fa";

const TECH_STACK = ["React", "Express", "PostgreSQL", "Socket.IO", "Leaflet"];

const Footer = () => (
  <footer className="border-t border-slate-200/80 bg-white/70 px-6 py-4 text-xs text-slate-500 backdrop-blur-sm dark:border-slate-800/80 dark:bg-slate-950/70 dark:text-slate-400">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TECH_STACK.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600 dark:bg-slate-800/80 dark:text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <span className="font-medium">v1.0.0</span>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub Repository"
          className="text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <FaGithub className="h-4 w-4" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;

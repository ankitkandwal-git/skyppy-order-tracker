import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiCompass } from "react-icons/fi";

const NotFound = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center"
  >
    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
      <FiCompass className="h-8 w-8" />
    </div>
    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
      404 — Page Not Found
    </h1>
    <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
      The page you are looking for doesn&apos;t exist or has been moved.
    </p>
    <Link
      to="/admin"
      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
    >
      <FiArrowLeft className="h-4 w-4" />
      Back to Dashboard
    </Link>
  </motion.div>
);

export default NotFound;

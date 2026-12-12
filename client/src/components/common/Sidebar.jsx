import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiBarChart2,
  FiChevronLeft,
  FiChevronRight,
  FiHome,
  FiMapPin,
  FiNavigation,
  FiPackage,
  FiSettings,
  FiX,
} from "react-icons/fi";

const NAV_ITEMS = [
  { label: "Dashboard", to: "/admin", icon: FiHome },
  { label: "Orders", to: "/admin#orders", icon: FiPackage },
  { label: "Live Tracking", to: "/orders/1", icon: FiMapPin },
  { label: "Simulator", to: "/admin#simulator", icon: FiNavigation },
  { label: "Analytics", to: "#", icon: FiBarChart2, soon: true },
  { label: "Settings", to: "#", icon: FiSettings, soon: true },
];

const SidebarContent = ({ collapsed, onCloseMobile }) => (
  <div className="flex h-full flex-col justify-between py-4">
    <nav className="space-y-1 px-3" aria-label="Sidebar navigation">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        if (item.soon) {
          return (
            <div
              key={item.label}
              className="flex cursor-not-allowed items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 dark:text-slate-600"
            >
              <div className="flex items-center gap-3">
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </div>
              {!collapsed && (
                <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  Soon
                </span>
              )}
            </div>
          );
        }

        return (
          <NavLink
            key={item.label}
            to={item.to}
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isActive
                  ? "bg-blue-50 text-blue-700 shadow-sm dark:bg-blue-950/60 dark:text-blue-300"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100"
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110" />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        );
      })}
    </nav>
  </div>
);

const Sidebar = ({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-slate-200/80 bg-white/70 backdrop-blur-sm transition-all duration-200 dark:border-slate-800/80 dark:bg-slate-950/70 lg:flex lg:flex-col ${
          collapsed ? "w-[72px]" : "w-60"
        }`}
      >
        <div className="flex justify-end px-3 pt-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            {collapsed ? (
              <FiChevronRight className="h-4 w-4" />
            ) : (
              <FiChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>
        <SidebarContent collapsed={collapsed} />
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: "spring", damping: 25, stiffness: 260 }}
              className="relative z-10 flex w-64 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close navigation menu"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>
              <SidebarContent collapsed={false} onCloseMobile={onCloseMobile} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;

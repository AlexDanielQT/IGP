import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--color-bg-secondary)] text-[var(--color-text)]">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-col flex-1 min-w-0">
        <Topbar onOpenSidebar={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>

      {/* Botón flotante de ayuda — permanente en todo el dashboard (H10 Nielsen) */}
      <button
        type="button"
        aria-label="Abrir ayuda"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-[var(--color-primary)] text-[var(--color-primary-text)]
          h-12 px-4 rounded-full shadow-lg hover:opacity-90 transition-opacity
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
      >
        <HelpCircle size={18} aria-hidden="true" />
        <span className="text-sm font-medium hidden sm:inline">Ayuda</span>
      </button>
    </div>
  );
}

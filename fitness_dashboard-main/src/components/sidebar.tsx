'use client';

import { LayoutDashboard, User, Settings, Zap, Database, FileText, Plus, BookOpen } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-sidebar-background p-6 md:relative md:h-auto md:w-auto md:border-r md:p-0">
      {/* Logo */}
      <div className="mb-8 flex items-center gap-2 md:hidden">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
          <span className="text-lg font-bold">G</span>
        </div>
        <span className="text-xl font-bold text-foreground">Gymove</span>
      </div>

      {/* Navigation Links */}
      <nav className="space-y-2">
        <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent cursor-pointer transition-colors">
          <LayoutDashboard size={20} />
          <span className="text-sm font-medium">Dashboard</span>
          <span className="ml-auto text-xs">&gt;</span>
        </div>
        <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent cursor-pointer transition-colors">
          <User size={20} />
          <span className="text-sm font-medium">Profile</span>
          <span className="ml-auto text-xs">&gt;</span>
        </div>
        <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent cursor-pointer transition-colors">
          <Settings size={20} />
          <span className="text-sm font-medium">Account</span>
          <span className="ml-auto text-xs">&gt;</span>
        </div>
        <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent cursor-pointer transition-colors">
          <Zap size={20} />
          <span className="text-sm font-medium">Apps</span>
          <span className="ml-auto text-xs">&gt;</span>
        </div>
        <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent cursor-pointer transition-colors">
          <Zap size={20} />
          <span className="text-sm font-medium">AIKit</span>
          <span className="ml-auto text-xs">&gt;</span>
        </div>
        <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent cursor-pointer transition-colors">
          <Database size={20} />
          <span className="text-sm font-medium">CMS</span>
          <span className="ml-auto text-xs">&gt;</span>
        </div>
        <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent cursor-pointer transition-colors">
          <FileText size={20} />
          <span className="text-sm font-medium">Pages</span>
          <span className="ml-auto text-xs">&gt;</span>
        </div>
      </nav>

      {/* Action Buttons */}
      <div className="mt-8 space-y-3">
        <button className="flex w-full items-center gap-3 rounded-lg bg-primary px-4 py-3 text-white hover:opacity-90 transition-opacity">
          <Plus size={18} />
          <div className="text-left">
            <div className="font-semibold text-sm">Create</div>
            <div className="text-xs opacity-90">Workout Plan Now</div>
          </div>
        </button>
        <button className="flex w-full items-center gap-3 rounded-lg bg-green-500 px-4 py-3 text-white hover:opacity-90 transition-opacity">
          <BookOpen size={18} />
          <div className="text-left">
            <div className="font-semibold text-sm">Docs &</div>
            <div className="text-xs opacity-90">Components</div>
          </div>
        </button>
      </div>
    </aside>
  );
}

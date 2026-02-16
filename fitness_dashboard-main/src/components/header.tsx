import { Search, Plus, Moon, Maximize2, Bell, MessageCircle, Gift, Accessibility, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

interface HeaderProps {
  onMenuClick?: () => void;
  isSidebarOpen?: boolean;
}

export default function Header({ onMenuClick, isSidebarOpen = true }: HeaderProps) {
  const IconBtn = ({ children, showDot = false }: { children: React.ReactNode; showDot?: boolean }) => (
    <button className="relative hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#e3e6f2] transition-colors hover:bg-[#d9ddef]">
      {children}
      {showDot && <span className="absolute right-1.5 top-1 h-3.5 w-3.5 rounded-full border-2 border-[#f3f4f6] bg-[#f4b321]" />}
    </button>
  );

  return (
    <header className="sticky top-0 z-30 border-b border-[#e2e3e8] bg-[#f3f4f6]">
      <div className="flex min-h-[78px] items-center justify-between gap-4 px-4 md:px-0">
        <div
          className={`hidden h-[78px] items-center gap-4 border-r border-[#e2e3e8] pl-5 pr-4 transition-all duration-300 md:flex ${
            isSidebarOpen ? 'w-[210px]' : 'w-13 justify-center pl-0 pr-0'
          }`}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#6f2cff] to-[#3925c5] text-white">
            <Accessibility size={20} strokeWidth={2.2} />
          </div>
          {isSidebarOpen && (
            <div className="text-[20px] font-bold leading-none text-[#1a1a1a]">
              Gy<span className="text-[#2247c7]">move.</span>
            </div>
          )}
        </div>

        <div className="flex min-w-0 items-center gap-4 md:gap-6 md:px-8">
          <button
            className="rounded-xl p-2 transition-colors hover:bg-slate-200"
            onClick={onMenuClick}
            aria-label="Toggle sidebar"
          >
            {isSidebarOpen ? (
              <PanelLeftClose size={28} className="text-[#2247c7]" />
            ) : (
              <PanelLeftOpen size={28} className="text-[#2247c7]" />
            )}
          </button>
          <h1 className="truncate text-2xl font-bold tracking-tight text-[#152246] md:text-[22px]">Dashboard</h1>
        </div>

        <div className="hidden flex-1 justify-center px-4 md:flex">
          <div className="relative w-full max-w-[320px] lg:max-w-[380px]">
            <Search size={19} strokeWidth={1.8} className="absolute left-4 top-1/2 -translate-y-1/2 text-black" />
            <input
              type="text"
              placeholder="Search here"
              className="h-11 w-full rounded-2xl bg-[#d8dce8] px-4 pl-11 text-base text-black placeholder:text-black focus:outline-none"
            />
          </div>
        </div>

       
      </div>
    </header>
  );
}

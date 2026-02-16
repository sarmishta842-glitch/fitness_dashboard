import Header from '@/components/header';
import { StatsCard } from '@/components/stats-card';
import { Activity, Zap, Bike, Lightbulb, LayoutDashboard, User, Settings, Grid3x3, Sparkles, FileText, Files, Dumbbell, BookOpen, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function App() {
    const [filterDropdown, setFilterDropdown] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Start with sidebar closed on mobile, open on desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setIsSidebarOpen(false);
            } else {
                setIsSidebarOpen(true);
            }
        };

        // Set initial state
        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="min-h-screen bg-background">
            <Header
                onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
                isSidebarOpen={isSidebarOpen}
            />

            <div className="flex flex-col md:min-h-[calc(100vh-78px)] md:flex-row">
                {/* Sidebar - Collapsable */}
                <div className={`fixed left-0 top-[78px] bottom-0 z-50 transition-all duration-300 ease-in-out border-r border-border bg-white shadow-2xl overflow-hidden md:static md:inset-y-0 md:z-40 md:w-auto md:bg-sidebar-background md:shadow-none ${isSidebarOpen ? 'translate-x-0 w-[86vw] max-w-[320px] md:w-[260px]' : '-translate-x-full w-0 md:translate-x-0 md:w-20'
                    }`}>
                    <div className={`sticky  transition-all duration-300 ${isSidebarOpen ? 'p-6' : 'p-0 md:p-3'}`}>
                        {/* Navigation Links */}
                        <nav className="space-y-2">
                            <div className={`flex items-center gap-3 rounded-lg text-foreground hover:bg-secondary cursor-pointer transition-colors ${isSidebarOpen ? 'px-4 py-3' : 'md:px-2 md:py-3 md:justify-center px-4 py-3'
                                }`}>
                                <LayoutDashboard size={20} className="text-muted-foreground flex-shrink-0" />
                                {isSidebarOpen && (
                                    <>
                                        <span className="text-sm font-medium">Dashboard</span>
                                        <ChevronDown size={16} className="ml-auto text-muted-foreground" />
                                    </>
                                )}
                            </div>
                            <div className={`flex items-center gap-3 rounded-lg text-foreground hover:bg-secondary cursor-pointer transition-colors ${isSidebarOpen ? 'px-4 py-3' : 'md:px-2 md:py-3 md:justify-center px-4 py-3'
                                }`}>
                                <User size={20} className="text-muted-foreground flex-shrink-0" />
                                {isSidebarOpen && (
                                    <>
                                        <span className="text-sm font-medium">Profile</span>
                                        <ChevronDown size={16} className="ml-auto text-muted-foreground" />
                                    </>
                                )}
                            </div>
                            <div className={`flex items-center gap-3 rounded-lg text-foreground hover:bg-secondary cursor-pointer transition-colors ${isSidebarOpen ? 'px-4 py-3' : 'md:px-2 md:py-3 md:justify-center px-4 py-3'
                                }`}>
                                <Settings size={20} className="text-muted-foreground flex-shrink-0" />
                                {isSidebarOpen && (
                                    <>
                                        <span className="text-sm font-medium">Account</span>
                                        <ChevronDown size={16} className="ml-auto text-muted-foreground" />
                                    </>
                                )}
                            </div>
                            <div className={`flex items-center gap-3 rounded-lg text-foreground hover:bg-secondary cursor-pointer transition-colors ${isSidebarOpen ? 'px-4 py-3' : 'md:px-2 md:py-3 md:justify-center px-4 py-3'
                                }`}>
                                <Grid3x3 size={20} className="text-muted-foreground flex-shrink-0" />
                                {isSidebarOpen && (
                                    <>
                                        <span className="text-sm font-medium">Apps</span>
                                        <ChevronDown size={16} className="ml-auto text-muted-foreground" />
                                    </>
                                )}
                            </div>
                            <div className={`flex items-center gap-3 rounded-lg text-foreground hover:bg-secondary cursor-pointer transition-colors ${isSidebarOpen ? 'px-4 py-3' : 'md:px-2 md:py-3 md:justify-center px-4 py-3'
                                }`}>
                                <Sparkles size={20} className="text-muted-foreground flex-shrink-0" />
                                {isSidebarOpen && (
                                    <>
                                        <span className="text-sm font-medium">AIKit</span>
                                        <ChevronDown size={16} className="ml-auto text-muted-foreground" />
                                    </>
                                )}
                            </div>
                            <div className={`flex items-center gap-3 rounded-lg text-foreground hover:bg-secondary cursor-pointer transition-colors ${isSidebarOpen ? 'px-4 py-3' : 'md:px-2 md:py-3 md:justify-center px-4 py-3'
                                }`}>
                                <FileText size={20} className="text-muted-foreground flex-shrink-0" />
                                {isSidebarOpen && (
                                    <>
                                        <span className="text-sm font-medium">CMS</span>
                                        <ChevronDown size={16} className="ml-auto text-muted-foreground" />
                                    </>
                                )}
                            </div>
                            <div className={`flex items-center gap-3 rounded-lg text-foreground hover:bg-secondary cursor-pointer transition-colors ${isSidebarOpen ? 'px-4 py-3' : 'md:px-2 md:py-3 md:justify-center px-4 py-3'
                                }`}>
                                <Files size={20} className="text-muted-foreground flex-shrink-0" />
                                {isSidebarOpen && (
                                    <>
                                        <span className="text-sm font-medium">Pages</span>
                                        <ChevronDown size={16} className="ml-auto text-muted-foreground" />
                                    </>
                                )}
                            </div>
                        </nav>


                    </div>
                </div>

                {/* Main Content */}
                <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
                    {/* Stats Grid */}
                    <div className="grid gap-6 md:grid-cols-2">
                        {/* Weekly Progress */}
                        <StatsCard
                            title="Weekly Progress"
                            value="42%"
                            iconBgColor="bg-green-100"
                            icon={<Activity size={40} className="text-green-500" />}
                            barColor="bg-green-500"
                        />

                        {/* Weekly Running */}
                        <StatsCard
                            title="Weekly Running"
                            value="42km"
                            iconBgColor="bg-purple-100"
                            icon={<Zap size={40} className="text-purple-500" />}
                            barColor="bg-purple-500"
                        />

                        {/* Daily Cycling */}
                        <StatsCard
                            title="Daily Cycling"
                            value="230 Km"
                            iconBgColor="bg-pink-100"
                            icon={<Bike size={40} className="text-pink-500" />}
                            barColor="bg-pink-500"
                        />

                        {/* Morning Yoga */}
                        <StatsCard
                            title="Morning Yoga"
                            value="18:34:21"
                            iconBgColor="bg-yellow-100"
                            icon={<Lightbulb size={40} className="text-yellow-500" />}
                            barColor="bg-yellow-500"
                        />
                    </div>



                    {/* Settings Button */}
                    <button className="fixed bottom-6 right-6 md:bottom-8 md:right-8 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:opacity-90 transition-opacity z-20">
                        <Activity size={24} />
                    </button>
                </main>

            </div>
        </div>
    );
}

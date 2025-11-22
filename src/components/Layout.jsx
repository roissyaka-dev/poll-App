import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BarChart3, Plus, Home } from 'lucide-react';

const Layout = ({ children }) => {
    const location = useLocation();

    return (
        <div className="min-h-screen flex flex-col">
            <nav className="glass sticky top-0 z-50">
                <div className="container flex items-center justify-between py-4">
                    <Link to="/" className="text-2xl font-bold text-gradient flex items-center gap-2">
                        <BarChart3 className="text-primary" />
                        PollMaster
                    </Link>

                    <div className="flex gap-4">
                        <Link to="/" className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${location.pathname === '/' ? 'bg-white/10 text-white' : 'text-muted hover:text-white'}`}>
                            <Home size={20} />
                            <span className="hidden sm:inline">Home</span>
                        </Link>
                        <Link to="/create" className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${location.pathname === '/create' ? 'bg-primary text-white shadow-neon' : 'text-muted hover:text-white'}`}>
                            <Plus size={20} />
                            <span className="hidden sm:inline">Create Poll</span>
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="flex-grow container animate-fade-in">
                {children}
            </main>

            <footer className="py-8 text-center text-muted text-sm">
                <p>© {new Date().getFullYear()} PollMaster. Premium Polling Experience.</p>
            </footer>
        </div>
    );
};

export default Layout;

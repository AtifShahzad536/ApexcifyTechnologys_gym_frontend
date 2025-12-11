import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useContext, useState } from 'react';
import AuthContext from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, LogOut, LayoutDashboard, Calendar, Users, CreditCard, ClipboardList, CheckSquare, Sparkles, Dumbbell, MessageSquare } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // if (!user) return null; // REMOVED to show navbar for public

    const isActive = (path) => location.pathname === path;

    const NavLink = ({ to, icon: Icon, children, mobile = false }) => (
        <Link
            to={to}
            onClick={() => mobile && setIsOpen(false)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-200 ${isActive(to)
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
                : 'text-gray-300 hover:text-white hover:bg-white/5'
                } ${mobile ? 'w-full' : ''}`}
        >
            <Icon className="w-5 h-5" />
            <span className="font-medium">{children}</span>
        </Link>
    );

    return (
        <nav className="bg-gray-900/80 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 hidden sm:block">
                            Gym Apexify
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-2">
                        {user ? (
                            <>
                                <NavLink to="/dashboard" icon={LayoutDashboard}>Dashboard</NavLink>

                                {(user.role === 'member' || user.role === 'customer') && (
                                    <>
                                        <NavLink to="/classes" icon={Calendar}>Classes</NavLink>
                                        <NavLink to="/my-plan" icon={ClipboardList}>My Plan</NavLink>
                                        <NavLink to="/trainers" icon={Users}>Trainers</NavLink>
                                        <NavLink to="/messages" icon={MessageSquare}>Messages</NavLink>
                                        <NavLink to="/subscription" icon={CreditCard}>Subscription</NavLink>
                                    </>
                                )}

                                {user.role === 'trainer' && (
                                    <>
                                        <NavLink to="/classes" icon={Calendar}>Schedule</NavLink>
                                        <NavLink to="/create-plan" icon={ClipboardList}>Create Plan</NavLink>
                                        <NavLink to="/attendance" icon={CheckSquare}>Attendance</NavLink>
                                        <NavLink to="/members" icon={Users}>Members</NavLink>
                                        <NavLink to="/messages" icon={MessageSquare}>Messages</NavLink>
                                    </>
                                )}

                                {user.role === 'admin' && (
                                    <>
                                        <NavLink to="/classes" icon={Calendar}>Classes</NavLink>
                                        <NavLink to="/trainers" icon={Users}>Trainers</NavLink>
                                    </>
                                )}
                            </>
                        ) : (
                            // Public Links
                            <>
                                <NavLink to="/" icon={LayoutDashboard}>Home</NavLink>
                                <NavLink to="/classes" icon={Calendar}>Classes</NavLink>
                                <NavLink to="/trainers" icon={Users}>Trainers</NavLink>
                            </>
                        )}
                    </div>

                    {/* User Menu / Login Buttons */}
                    <div className="hidden lg:flex items-center gap-3">
                        {user ? (
                            <>
                                <Link
                                    to="/profile"
                                    className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-white/5 hover:border-white/10"
                                >
                                    <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/20">
                                        <User className="w-5 h-5 text-white" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-semibold text-white">{user.name}</p>
                                        <p className="text-xs text-gray-400 capitalize">{user.role}</p>
                                    </div>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="p-3 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-300 hover:text-white font-medium px-4 py-2">
                                    Login
                                </Link>
                                <Link to="/signup" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-blue-500/25">
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2 rounded-xl text-gray-300 hover:bg-white/5"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden border-t border-white/10 bg-gray-900/95 backdrop-blur-xl"
                    >
                        <div className="px-4 py-6 space-y-2">
                            {user ? (
                                <>
                                    {/* User Info */}
                                    <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 mb-4">
                                        <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                                            <User className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-white">{user.name}</p>
                                            <p className="text-sm text-gray-400 capitalize">{user.role}</p>
                                        </div>
                                    </div>

                                    {/* Navigation Links */}
                                    <NavLink to="/dashboard" icon={LayoutDashboard} mobile>Dashboard</NavLink>

                                    {(user.role === 'member' || user.role === 'customer') && (
                                        <>
                                            <NavLink to="/classes" icon={Calendar} mobile>Classes</NavLink>
                                            <NavLink to="/my-plan" icon={ClipboardList} mobile>My Plan</NavLink>
                                            <NavLink to="/trainers" icon={Users} mobile>Trainers</NavLink>
                                            <NavLink to="/subscription" icon={CreditCard} mobile>Subscription</NavLink>
                                        </>
                                    )}

                                    {user.role === 'trainer' && (
                                        <>
                                            <NavLink to="/classes" icon={Calendar} mobile>Schedule</NavLink>
                                            <NavLink to="/create-plan" icon={ClipboardList} mobile>Create Plan</NavLink>
                                            <NavLink to="/attendance" icon={CheckSquare} mobile>Attendance</NavLink>
                                            <NavLink to="/members" icon={Users} mobile>Members</NavLink>
                                        </>
                                    )}

                                    <NavLink to="/profile" icon={User} mobile>Profile</NavLink>

                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-red-400 hover:bg-red-500/10 transition-all w-full"
                                    >
                                        <LogOut className="w-5 h-5" />
                                        <span className="font-medium">Logout</span>
                                    </button>
                                </>
                            ) : (
                                <>
                                    <NavLink to="/" icon={LayoutDashboard} mobile>Home</NavLink>
                                    <NavLink to="/classes" icon={Calendar} mobile>Classes</NavLink>
                                    <NavLink to="/trainers" icon={Users} mobile>Trainers</NavLink>
                                    <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-4">
                                        <Link to="/login" onClick={() => setIsOpen(false)} className="flex items-center justify-center px-4 py-3 rounded-xl bg-white/5 text-white font-medium">
                                            Login
                                        </Link>
                                        <Link to="/signup" onClick={() => setIsOpen(false)} className="flex items-center justify-center px-4 py-3 rounded-xl bg-blue-600 text-white font-medium">
                                            Sign Up
                                        </Link>
                                    </div>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;

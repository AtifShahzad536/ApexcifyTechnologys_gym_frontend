import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import MemberDashboard from './MemberDashboard';
import TrainerDashboard from './TrainerDashboard';
import AdminDashboard from './AdminDashboard';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { user } = useContext(AuthContext);

    console.log('Dashboard - User:', user); // Debug log

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="space-y-8"
                >
                    <motion.div variants={item} className="text-center mb-12">
                        <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-4 tracking-tight">
                            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">{user?.name}</span>
                        </h1>
                        <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto font-sans">
                            Here's what's happening with your fitness journey today.
                        </p>
                        <motion.div
                            variants={item}
                            className="inline-flex items-center gap-2 mt-4 px-4 py-1 rounded-full bg-white/5 border border-white/10"
                        >
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">{user?.role}</p>
                        </motion.div>
                    </motion.div>

                    {user?.role === 'admin' && <AdminDashboard />}
                    {user?.role === 'trainer' && <TrainerDashboard />}
                    {(user?.role === 'member' || user?.role === 'customer') && <MemberDashboard />}
                </motion.div>
            </main>
        </div>
    );
};

export default Dashboard;

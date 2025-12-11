import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, ArrowRight, Shield, Activity, DollarSign, Server, Database, Calendar } from 'lucide-react';
import Card from '../components/ui/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({
        totalUsers: 0,
        activeTrainers: 0,
        totalRevenue: 0,
        systemHealth: '100%'
    });
    const [revenueData, setRevenueData] = useState([]);
    const [loading, setLoading] = useState(true);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };

                const [statsRes, revenueRes] = await Promise.all([
                    axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/admin/stats`, config),
                    axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/admin/revenue`, config)
                ]);

                setStats(statsRes.data);
                setRevenueData(revenueRes.data);
            } catch (error) {
                console.error("Error fetching admin data:", error);
                toast.error("Failed to load dashboard data");
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchData();
        }
    }, [user]);

    const cards = [
        {
            title: "Manage Users",
            desc: "Promote users to trainers/admins or delete accounts.",
            icon: Users,
            link: "/admin/users",
            gradient: "from-blue-600 to-cyan-500",
            btnText: "Manage Users"
        },
        {
            title: "Manage Classes",
            desc: "View schedule and delete classes.",
            icon: Calendar,
            link: "/classes",
            gradient: "from-purple-600 to-indigo-600",
            btnText: "Go to Schedule"
        },
        {
            title: "Mark Attendance",
            desc: "Track attendance for any class.",
            icon: Activity,
            link: "/attendance",
            gradient: "from-emerald-500 to-green-600",
            btnText: "Go to Attendance"
        }
    ];

    const statCards = [
        { label: "Total Users", value: stats.totalUsers, change: "Live", icon: Users, color: "text-blue-400" },
        { label: "Active Trainers", value: stats.activeTrainers, change: "Live", icon: Shield, color: "text-purple-400" },
        { label: "Total Revenue", value: `$${stats.totalRevenue.toLocaleString()}`, change: "Live", icon: DollarSign, color: "text-green-400" },
        { label: "System Health", value: stats.systemHealth, change: "Stable", icon: Activity, color: "text-emerald-400" },
    ];

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center text-white">Loading Admin Dashboard...</div>;
    }

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8 min-h-screen py-8 px-4 max-w-7xl mx-auto"
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-4xl font-display font-bold text-white mb-2">Admin Command Center</h1>
                    <p className="text-gray-400">System overview and management controls.</p>
                </div>
                <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-3 rounded-2xl border border-white/10 shadow-2xl">
                    <Shield className="h-6 w-6 text-white" />
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => (
                    <motion.div key={index} variants={item}>
                        <Card variant="default" className="border-white/5 bg-white/5">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-2 rounded-lg bg-gray-800 ${stat.color}`}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <span className="text-xs font-medium text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
                                    {stat.change}
                                </span>
                            </div>
                            <h3 className="text-2xl font-display font-bold text-white mb-1">{stat.value}</h3>
                            <p className="text-gray-400 text-sm">{stat.label}</p>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Revenue Chart */}
                <motion.div variants={item} className="lg:col-span-2">
                    <Card variant="strong">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                                <DollarSign className="h-5 w-5 text-green-400" /> Revenue Analytics (Last 7 Days)
                            </h2>
                        </div>
                        <div className="h-72 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={revenueData.length > 0 ? revenueData : [{ name: 'No Data', revenue: 0 }]}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                    <XAxis dataKey="name" stroke="#9ca3af" />
                                    <YAxis stroke="#9ca3af" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                                    />
                                    <Area type="monotone" dataKey="revenue" stroke="#10B981" fillOpacity={1} fill="url(#colorRevenue)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </motion.div>

                {/* Management Links */}
                <div className="space-y-6">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Link to={card.link}>
                                <Card hover className="h-full border-t border-white/10">
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                                        <card.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <h2 className="text-xl font-display font-bold text-white mb-2">{card.title}</h2>
                                    <p className="text-gray-400 text-sm mb-6">{card.desc}</p>
                                    <div className="flex items-center text-sm font-semibold text-white group-hover:gap-2 transition-all">
                                        {card.btnText} <ArrowRight className="ml-2 w-4 h-4" />
                                    </div>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default AdminDashboard;

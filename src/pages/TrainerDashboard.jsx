import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ClipboardList, CheckSquare, ArrowRight, TrendingUp, MessageSquare, Clock, Users, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import AuthContext from '../context/AuthContext';
import Chat from '../components/Chat';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const TrainerDashboard = () => {
    const { user } = useContext(AuthContext);
    const [conversations, setConversations] = useState([]);
    const [selectedChatPartner, setSelectedChatPartner] = useState(null);

    useEffect(() => {
        const fetchConversations = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/messages/conversations`, config);
                setConversations(data.slice(0, 5)); // Show top 5 recent
            } catch (error) {
                console.error('Error fetching conversations:', error);
            }
        };

        if (user) {
            fetchConversations();
        }
    }, [user, selectedChatPartner]);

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

    // Mock data for class attendance
    const data = [
        { name: 'Yoga', attendance: 18, capacity: 20 },
        { name: 'HIIT', attendance: 15, capacity: 20 },
        { name: 'Cardio', attendance: 12, capacity: 20 },
        { name: 'Strength', attendance: 20, capacity: 20 },
        { name: 'Pilates', attendance: 10, capacity: 15 },
    ];

    const cards = [
        {
            title: "Manage Schedule",
            desc: "Create and manage your class schedule.",
            icon: Calendar,
            link: "/classes",
            gradient: "from-blue-600 to-cyan-500",
            btnText: "Go to Schedule"
        },
        {
            title: "Create Plans",
            desc: "Design workout and diet plans for members.",
            icon: ClipboardList,
            link: "/create-plan",
            gradient: "from-purple-600 to-pink-600",
            btnText: "Create Plan"
        },
        {
            title: "Mark Attendance",
            desc: "Track member attendance for your classes.",
            icon: CheckSquare,
            link: "/attendance",
            gradient: "from-emerald-500 to-green-600",
            btnText: "Take Attendance"
        }
    ];

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8 min-h-screen py-8 px-4 max-w-7xl mx-auto"
        >
            {/* Header Section */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-4xl font-display font-bold text-white mb-2">Trainer Dashboard</h1>
                    <p className="text-gray-400">Manage your classes and clients efficiently.</p>
                </div>
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-2xl glow-blue">
                    <Activity className="h-6 w-6 text-white" />
                </div>
            </div>

            {/* Analytics Section */}
            <motion.div variants={item}>
                <Card variant="strong" className="border-blue-500/20">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-blue-400" /> Class Attendance Overview
                        </h2>
                    </div>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <defs>
                                    <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.8} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                                <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} />
                                <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                                <Tooltip
                                    cursor={{ fill: '#374151', opacity: 0.4 }}
                                    contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff', borderRadius: '0.75rem' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Bar dataKey="attendance" fill="url(#colorAttendance)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Recent Messages Section - 2 columns on large screens if needed, otherwise stacked */}
                <motion.div variants={item} className="lg:col-span-2">
                    <Card variant="glass">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                                <MessageSquare className="h-5 w-5 text-purple-400" /> Recent Messages
                            </h2>
                            <Link to="/messages" className="text-sm text-purple-400 hover:text-purple-300">View All</Link>
                        </div>
                        <div className="space-y-3">
                            {conversations.length === 0 ? (
                                <p className="text-gray-400 text-center py-8">No recent messages.</p>
                            ) : (
                                conversations.map((conv) => {
                                    const sender = conv.lastMessage.sender;
                                    const receiver = conv.lastMessage.receiver;
                                    if (!sender || !receiver) return null;
                                    const partner = sender._id === user._id ? receiver : sender;

                                    return (
                                        <div
                                            key={conv._id}
                                            onClick={() => setSelectedChatPartner(partner)}
                                            className="p-4 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-between group"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="relative">
                                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg">
                                                        {(partner.name || '?').charAt(0).toUpperCase()}
                                                    </div>
                                                    {conv.unreadCount > 0 && (
                                                        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-gray-900 animate-pulse"></div>
                                                    )}
                                                </div>
                                                <div>
                                                    <h3 className="text-white font-semibold group-hover:text-purple-400 transition-colors">
                                                        {partner.name || 'Unknown User'}
                                                    </h3>
                                                    <p className="text-sm text-gray-400 line-clamp-1">
                                                        {sender._id === user._id && <span className="text-gray-500">You: </span>}
                                                        {conv.lastMessage.content}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-2">
                                                <div className="text-xs text-gray-500 flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    {new Date(conv.lastMessage.createdAt).toLocaleDateString()}
                                                </div>
                                                {conv.unreadCount > 0 && (
                                                    <span className="bg-purple-600 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-lg shadow-purple-900/50">
                                                        {conv.unreadCount} new
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </Card>
                </motion.div>

                {/* Quick Actions Stacked on the right */}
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

            <AnimatePresence>
                {selectedChatPartner && (
                    <Chat
                        partner={selectedChatPartner}
                        onClose={() => setSelectedChatPartner(null)}
                    />
                )}
            </AnimatePresence>
        </motion.div >
    );
};

export default TrainerDashboard;

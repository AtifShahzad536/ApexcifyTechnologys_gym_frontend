import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ClipboardList, CreditCard, ArrowRight, Activity, Crown, Zap, TrendingUp, Users, Dumbbell, Utensils, Coffee, CheckCircle2, Lock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const MemberDashboard = () => {
    const { user } = useContext(AuthContext);
    const [subscription, setSubscription] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSubscription = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/payments/my-subscription`, config);
                if (data && data.plan) {
                    setSubscription(data);
                }
            } catch (error) {
                console.error('Error fetching subscription:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchSubscription();
    }, [user]);

    // Mock data for the chart
    const activityData = [
        { name: 'Mon', workout: 45 },
        { name: 'Tue', workout: 30 },
        { name: 'Wed', workout: 60 },
        { name: 'Thu', workout: 40 },
        { name: 'Fri', workout: 50 },
        { name: 'Sat', workout: 90 },
        { name: 'Sun', workout: 30 },
    ];

    const planIcons = {
        Basic: Zap,
        Pro: TrendingUp,
        Elite: Crown
    };

    const quickActions = [
        {
            title: 'Browse Classes',
            description: 'Book your next workout session',
            icon: Calendar,
            link: '/classes',
            gradient: 'from-blue-600 to-cyan-500',
            available: true
        },
        {
            title: 'My Workout Plan',
            description: 'View your personalized routine',
            icon: ClipboardList,
            link: '/my-plan',
            gradient: 'from-purple-600 to-pink-600',
            available: subscription?.plan !== 'Basic'
        },
        {
            title: 'Find Trainers',
            description: 'Connect with expert trainers',
            icon: Users,
            link: '/trainers',
            gradient: 'from-emerald-500 to-teal-500',
            available: true
        },
        {
            title: 'Upgrade Plan',
            description: 'Unlock premium features',
            icon: Crown,
            link: '/subscription',
            gradient: 'from-amber-500 to-orange-600',
            available: true
        }
    ];

    const stats = [
        { label: "Total Workouts", value: "24", subtext: "This month", icon: Dumbbell, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
        { label: "Calories Burned", value: "12.5K", subtext: "Weekly goal", icon: Activity, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
        { label: "Streak Days", value: "7", subtext: "Personal best", icon: TrendingUp, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    const PlanIcon = subscription?.plan ? planIcons[subscription.plan] : Zap;

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8"
        >
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Top Grid: Membership Card + Stats */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* 1. Membership Widget (With Loading & Fallback States) */}
                    <motion.div variants={item} className="col-span-1">
                        {loading ? (
                            // Loading Skeleton
                            <Card className="h-full border-none bg-white/5 animate-pulse">
                                <div className="h-full flex flex-col justify-between">
                                    <div className="flex justify-between">
                                        <div className="w-10 h-10 rounded-lg bg-white/10"></div>
                                        <div className="w-16 h-6 rounded-full bg-white/10"></div>
                                    </div>
                                    <div className="space-y-3 mt-4">
                                        <div className="w-24 h-3 rounded bg-white/10"></div>
                                        <div className="w-32 h-8 rounded bg-white/10"></div>
                                    </div>
                                </div>
                            </Card>
                        ) : subscription ? (
                            // Active Subscription Card
                            <Card className="h-full relative overflow-hidden border-none shadow-xl">
                                {/* Dynamic Gradient Background based on plan */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${subscription.plan === 'Elite' ? 'from-purple-600 to-indigo-900' :
                                    subscription.plan === 'Pro' ? 'from-blue-600 to-cyan-800' :
                                        'from-gray-700 to-gray-900'
                                    }`}></div>

                                {/* Decorative Circles */}
                                <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 rounded-full bg-white/10 blur-xl"></div>
                                <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-20 h-20 rounded-full bg-black/20 blur-xl"></div>

                                <div className="relative z-10 flex flex-col justify-between h-full text-white">
                                    <div className="flex justify-between items-start">
                                        <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm border border-white/10">
                                            <PlanIcon className="h-6 w-6" />
                                        </div>
                                        <div className="px-2 py-1 rounded-full bg-green-500/20 border border-green-500/30 text-green-300 text-xs font-bold flex items-center gap-1">
                                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                                            Active
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <p className="text-blue-100 text-xs font-medium tracking-wider uppercase opacity-80">Current Plan</p>
                                        <h3 className="text-2xl font-display font-bold tracking-wide">{subscription.plan} Member</h3>
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                                        <span className="text-xs text-blue-100/70">Renews monthly</span>
                                        <Link to="/subscription" className="p-1.5 bg-white/10 rounded-lg hover:bg-white/20 transition-colors cursor-pointer group">
                                            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        ) : (
                            // No Subscription / Free Tier Card
                            <Card className="h-full relative overflow-hidden border-none shadow-xl group cursor-pointer">
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 group-hover:from-gray-700 group-hover:to-gray-800 transition-colors"></div>

                                <div className="relative z-10 flex flex-col justify-between h-full text-white">
                                    <div className="flex justify-between items-start">
                                        <div className="p-2 bg-white/5 rounded-lg border border-white/5">
                                            <Zap className="h-6 w-6 text-gray-400" />
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <p className="text-gray-400 text-xs font-medium tracking-wider uppercase">Current Plan</p>
                                        <h3 className="text-2xl font-display font-bold tracking-wide text-gray-300">Free Member</h3>
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-white/5">
                                        <Link to="/subscription" className="flex items-center justify-between w-full px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors">
                                            <span className="text-sm font-bold">Upgrade Now</span>
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        )}
                    </motion.div>

                    {/* 2. Stats (Existing) */}
                    {stats.map((stat, index) => (
                        <motion.div key={index} variants={item}>
                            <Card variant="glass" className={`h-full border-t ${stat.border} hover:bg-white/5 transition-colors border-white/5`}>
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <p className="text-gray-400 text-sm font-medium mb-1">{stat.label}</p>
                                        <h3 className="text-3xl font-display font-bold text-white">{stat.value}</h3>
                                    </div>
                                    <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                                        <stat.icon className="h-6 w-6" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                    <TrendingUp className="h-3 w-3" />
                                    {stat.subtext}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* 3. Premium Benefits Grid */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <Crown className="h-6 w-6 text-gold" />
                            <h2 className="text-2xl font-display font-bold text-white">Premium Benefits</h2>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Nutrition Card */}
                        <motion.div variants={item}>
                            <Link to={subscription?.plan !== 'Basic' ? '/nutrition' : '/subscription'}>
                                <Card hover className={`h-full relative overflow-hidden group border-green-500/20 ${subscription?.plan === 'Basic' ? 'opacity-75' : ''}`}>
                                    <div className="absolute top-0 right-0 p-3">
                                        {subscription?.plan !== 'Basic' ? (
                                            <div className="bg-green-500/20 text-green-400 p-1.5 rounded-lg"><CheckCircle2 className="h-5 w-5" /></div>
                                        ) : (
                                            <div className="bg-gray-700/50 text-gray-400 p-1.5 rounded-lg"><Lock className="h-5 w-5" /></div>
                                        )}
                                    </div>
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mb-4 shadow-lg shadow-green-900/20">
                                        <Utensils className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">Nutrition & Diet</h3>
                                    <p className="text-gray-400 text-sm mb-4">Personalized meal plans and macro tracking.</p>
                                    <div className="text-green-400 text-sm font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                        {subscription?.plan !== 'Basic' ? 'View Plan' : 'Upgrade to Unlock'} <ArrowRight className="h-4 w-4" />
                                    </div>
                                </Card>
                            </Link>
                        </motion.div>

                        {/* Sauna Card */}
                        <motion.div variants={item}>
                            <Card hover className="h-full relative overflow-hidden group border-orange-500/20">
                                <div className="absolute top-0 right-0 p-3">
                                    {subscription?.plan !== 'Basic' ? (
                                        <div className="bg-orange-500/20 text-orange-400 p-1.5 rounded-lg"><CheckCircle2 className="h-5 w-5" /></div>
                                    ) : (
                                        <div className="bg-gray-700/50 text-gray-400 p-1.5 rounded-lg"><Lock className="h-5 w-5" /></div>
                                    )}
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4 shadow-lg shadow-orange-900/20">
                                    <Coffee className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Sauna & Spa</h3>
                                <p className="text-gray-400 text-sm mb-4">Book your recovery sessions.</p>
                                <Button variant="secondary" size="sm" className="w-full mt-auto" disabled={subscription?.plan === 'Basic'}>
                                    {subscription?.plan !== 'Basic' ? 'Book Session' : 'Locked'}
                                </Button>
                            </Card>
                        </motion.div>

                        {/* Trainer Card */}
                        <motion.div variants={item}>
                            <Card hover className="h-full relative overflow-hidden group border-purple-500/20">
                                <div className="absolute top-0 right-0 p-3">
                                    {subscription?.plan === 'Elite' ? (
                                        <div className="bg-purple-500/20 text-purple-400 p-1.5 rounded-lg"><CheckCircle2 className="h-5 w-5" /></div>
                                    ) : (
                                        <div className="bg-gray-700/50 text-gray-400 p-1.5 rounded-lg"><Lock className="h-5 w-5" /></div>
                                    )}
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mb-4 shadow-lg shadow-purple-900/20">
                                    <Crown className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Private Trainer</h3>
                                <p className="text-gray-400 text-sm mb-4">1-on-1 coaching sessions.</p>
                                <Link to={subscription?.plan === 'Elite' ? '/trainers' : '/subscription'}>
                                    <div className="text-purple-400 text-sm font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                        {subscription?.plan === 'Elite' ? 'Find Trainer' : 'Elite Only'} <ArrowRight className="h-4 w-4" />
                                    </div>
                                </Link>
                            </Card>
                        </motion.div>
                    </div>
                </div>

                {/* 4. Quick Actions & Activity Chart Split */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column: Activity Chart (2 cols wide) */}
                    <motion.div variants={item} className="lg:col-span-2">
                        <Card variant="strong" className="h-full">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-2xl font-display font-bold text-white mb-1">Weekly Activity</h3>
                                    <p className="text-gray-400 text-sm">Workout intensity breakdown</p>
                                </div>
                                <div className="p-2 bg-purple-500/10 rounded-lg">
                                    <Activity className="h-6 w-6 text-purple-400" />
                                </div>
                            </div>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={activityData}>
                                        <defs>
                                            <linearGradient id="colorWorkout" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.6} />
                                                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                                        <XAxis dataKey="name" stroke="#9CA3AF" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                                        <YAxis stroke="#9CA3AF" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: '#1E293B',
                                                border: '1px solid #374151',
                                                borderRadius: '12px',
                                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                            }}
                                            itemStyle={{ color: '#E2E8F0' }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="workout"
                                            stroke="#8B5CF6"
                                            strokeWidth={3}
                                            fillOpacity={1}
                                            fill="url(#colorWorkout)"
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>
                    </motion.div>

                    {/* Right Column: Quick Actions (1 col wide, stacked) */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-display font-bold text-white mb-2 ml-1">Quick Actions</h3>
                        {quickActions.map((action, index) => (
                            <motion.div
                                key={index}
                                variants={item}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <Link to={action.available ? action.link : '#'}>
                                    <Card hover={action.available} className={`border-t border-white/10 ${!action.available ? 'opacity-60' : ''}`}>
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shadow-lg`}>
                                                <action.icon className="h-6 w-6 text-white" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-lg font-bold text-white">{action.title}</h3>
                                                <p className="text-xs text-gray-400">{action.description}</p>
                                            </div>
                                            {action.available && <ArrowRight className="h-5 w-5 text-gray-500" />}
                                        </div>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default MemberDashboard;

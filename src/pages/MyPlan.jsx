import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Dumbbell, Utensils, Clock, Flame, CalendarCheck, ChefHat } from 'lucide-react';
import Card from '../components/ui/Card';

const MyPlan = () => {
    const { user } = useContext(AuthContext);
    const [workoutPlan, setWorkoutPlan] = useState(null);
    const [dietPlan, setDietPlan] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` },
                };

                const [workoutRes, dietRes] = await Promise.all([
                    axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/plans/workout/my`, config),
                    axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/plans/diet/my`, config)
                ]);

                setWorkoutPlan(workoutRes.data.length > 0 ? workoutRes.data[workoutRes.data.length - 1] : null);
                setDietPlan(dietRes.data.length > 0 ? dietRes.data[dietRes.data.length - 1] : null);
            } catch (error) {
                console.error('Error fetching plans:', error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchPlans();
        }
    }, [user]);

    if (loading) return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
    );

    const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
    const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-4 tracking-tight">
                            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Personal Plan</span>
                        </h1>
                        <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto font-sans">
                            Customized routines and nutrition strategies crafted just for you.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                >
                    {/* Workout Plan Section */}
                    <motion.div variants={item} className="h-full">
                        <Card variant="strong" className="h-full border-blue-500/20 overflow-hidden p-0 gap-0">
                            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4 flex items-center justify-between">
                                <h2 className="text-xl font-display font-bold text-white flex items-center gap-3">
                                    <Dumbbell className="h-6 w-6" /> Workout Program
                                </h2>
                                {workoutPlan && (
                                    <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2 py-1 rounded text-white border border-white/20 backdrop-blur-sm">
                                        Active
                                    </span>
                                )}
                            </div>

                            <div className="p-6">
                                {workoutPlan ? (
                                    <div>
                                        <div className="mb-6">
                                            <h3 className="text-2xl font-bold text-white mb-2">{workoutPlan.title}</h3>
                                            <p className="text-gray-400 leading-relaxed text-sm">{workoutPlan.description}</p>
                                        </div>

                                        <div className="space-y-4">
                                            {workoutPlan.exercises.map((ex, index) => (
                                                <motion.div
                                                    key={index}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 0.2 + (index * 0.05) }}
                                                    className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-all flex flex-col justify-center"
                                                >
                                                    <div className="flex justify-between items-center mb-2">
                                                        <span className="font-semibold text-white text-lg">{ex.name}</span>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-xs font-mono text-blue-300 bg-blue-500/10 px-2 py-1 rounded border border-blue-500/20">
                                                                {ex.sets} SETS
                                                            </span>
                                                            <span className="text-xs font-mono text-purple-300 bg-purple-500/10 px-2 py-1 rounded border border-purple-500/20">
                                                                {ex.reps} REPS
                                                            </span>
                                                        </div>
                                                    </div>
                                                    {ex.notes && (
                                                        <div className="flex items-start gap-2 text-sm text-gray-500 mt-2 bg-black/20 p-2 rounded-lg">
                                                            <Clock className="h-4 w-4 mt-0.5 text-blue-400 shrink-0" />
                                                            <span>{ex.notes}</span>
                                                        </div>
                                                    )}
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center py-16">
                                        <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-500/20">
                                            <CalendarCheck className="h-10 w-10 text-blue-400" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-2">No Workout Plan</h3>
                                        <p className="text-gray-400 max-w-xs mx-auto text-sm">Your trainer hasn't assigned a routine yet. Check back soon!</p>
                                    </div>
                                )}
                            </div>
                        </Card>
                    </motion.div>

                    {/* Diet Plan Section */}
                    <motion.div variants={item} className="h-full">
                        <Card variant="strong" className="h-full border-green-500/20 overflow-hidden p-0 gap-0">
                            <div className="bg-gradient-to-r from-emerald-600 to-green-700 px-6 py-4 flex items-center justify-between">
                                <h2 className="text-xl font-display font-bold text-white flex items-center gap-3">
                                    <Utensils className="h-6 w-6" /> Nutrition Plan
                                </h2>
                                {dietPlan && (
                                    <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2 py-1 rounded text-white border border-white/20 backdrop-blur-sm">
                                        Active
                                    </span>
                                )}
                            </div>

                            <div className="p-6">
                                {dietPlan ? (
                                    <div>
                                        <div className="mb-6">
                                            <h3 className="text-2xl font-bold text-white mb-2">{dietPlan.title}</h3>
                                            <p className="text-gray-400 leading-relaxed text-sm">{dietPlan.description}</p>
                                        </div>

                                        <div className="space-y-4">
                                            {dietPlan.meals.map((meal, index) => (
                                                <motion.div
                                                    key={index}
                                                    initial={{ opacity: 0, x: 10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 0.3 + (index * 0.05) }}
                                                    className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 hover:border-emerald-500/30 transition-all"
                                                >
                                                    <div className="flex justify-between items-start mb-3">
                                                        <span className="font-semibold text-white text-lg">{meal.name}</span>
                                                        <span className="flex items-center gap-1 text-emerald-400 font-bold font-mono text-sm bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                                                            <Flame className="h-3 w-3" /> {meal.calories} kcal
                                                        </span>
                                                    </div>

                                                    <div className="grid grid-cols-3 gap-2 text-xs">
                                                        <div className="bg-black/20 p-2 rounded border border-white/5 text-center">
                                                            <span className="block text-gray-500 mb-1 uppercase tracking-wider text-[10px]">Protein</span>
                                                            <span className="text-white font-bold">{meal.protein}g</span>
                                                        </div>
                                                        <div className="bg-black/20 p-2 rounded border border-white/5 text-center">
                                                            <span className="block text-gray-500 mb-1 uppercase tracking-wider text-[10px]">Carbs</span>
                                                            <span className="text-white font-bold">{meal.carbs}g</span>
                                                        </div>
                                                        <div className="bg-black/20 p-2 rounded border border-white/5 text-center">
                                                            <span className="block text-gray-500 mb-1 uppercase tracking-wider text-[10px]">Fats</span>
                                                            <span className="text-white font-bold">{meal.fats}g</span>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center py-16">
                                        <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/20">
                                            <ChefHat className="h-10 w-10 text-emerald-400" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-2">No Diet Plan</h3>
                                        <p className="text-gray-400 max-w-xs mx-auto text-sm">Your custom nutrition guide isn't ready just yet.</p>
                                    </div>
                                )}
                            </div>
                        </Card>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default MyPlan;

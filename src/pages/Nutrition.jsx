import { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { Utensils, Apple, Coffee, AlignLeft, CheckCircle2, Lock } from 'lucide-react';
import AuthContext from '../context/AuthContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';

const Nutrition = () => {
    const { user } = useContext(AuthContext);
    const [waterIntake, setWaterIntake] = useState(1.5);
    const [activePlanId, setActivePlanId] = useState(0);

    // Mock data - in a real app this would come from the backend based on user's plan
    const mealPlans = [
        {
            id: 0,
            title: 'Muscle Gain',
            calories: '2800 kcal',
            description: 'High protein mix for maximum hypertrophy',
            image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 1,
            title: 'Fat Loss',
            calories: '1800 kcal',
            description: 'Deficit-focused nutrient dense meals',
            image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 2,
            title: 'Balanced',
            calories: '2200 kcal',
            description: 'Maintenance macros for sustained energy',
            image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800'
        }
    ];

    const handleAddWater = () => {
        setWaterIntake(prev => Math.min(prev + 0.25, 3.5)); // Max 3.5L
    };

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <motion.h1
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl font-display font-bold text-white mb-2"
                        >
                            Nutrition & Diet
                        </motion.h1>
                        <p className="text-gray-400">Personalized meal plans included with your membership</p>
                    </div>
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-3 rounded-2xl glow-green">
                        <Utensils className="h-6 w-6 text-white" />
                    </div>
                </div>

                {/* Daily Overview */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="grid md:grid-cols-3 gap-6 mb-8"
                >
                    <Card variant="strong" className="md:col-span-2">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Apple className="h-5 w-5 text-green-400" /> Today's Macroutrients
                            </h3>
                            <span className="text-sm text-gray-400">Target: {mealPlans[activePlanId].calories}</span>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                <p className="text-gray-400 text-sm mb-1">Protein</p>
                                <p className="text-2xl font-bold text-blue-400">180g</p>
                                <div className="w-full bg-gray-700 h-2 rounded-full mt-2">
                                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                                </div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                <p className="text-gray-400 text-sm mb-1">Carbs</p>
                                <p className="text-2xl font-bold text-yellow-400">250g</p>
                                <div className="w-full bg-gray-700 h-2 rounded-full mt-2">
                                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                                </div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                <p className="text-gray-400 text-sm mb-1">Fats</p>
                                <p className="text-2xl font-bold text-red-400">70g</p>
                                <div className="w-full bg-gray-700 h-2 rounded-full mt-2">
                                    <div className="bg-red-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card variant="default">
                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                            <Coffee className="h-5 w-5 text-orange-400" /> Hydration
                        </h3>
                        <div className="flex flex-col items-center justify-center h-[140px]">
                            <p className="text-5xl font-display font-bold text-blue-400 mb-2">{waterIntake.toFixed(2)}<span className="text-xl text-gray-500">L</span></p>
                            <p className="text-gray-400 text-sm">Target: 2.5L</p>
                            <div className="w-full bg-gray-700 h-2 rounded-full mt-4 max-w-[150px]">
                                <motion.div
                                    className="bg-blue-500 h-2 rounded-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(waterIntake / 2.5) * 100}%` }}
                                ></motion.div>
                            </div>
                        </div>
                        <Button variant="secondary" className="w-full mt-2" onClick={handleAddWater}>Add Water (+250ml)</Button>
                    </Card>
                </motion.div>

                {/* Meal Plans */}
                <h2 className="text-2xl font-display font-bold text-white mb-6">Available Meal Plans</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {mealPlans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + index * 0.1 }}
                        >
                            <Card className={`p-0 overflow-hidden group h-full flex flex-col ${activePlanId === plan.id ? 'border-2 border-green-500/50' : 'border border-white/5'}`}>
                                <div className="relative h-48 overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                                    <img
                                        src={plan.image}
                                        alt={plan.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute bottom-4 left-4 z-20">
                                        <h3 className="text-xl font-bold text-white">{plan.title}</h3>
                                        <p className="text-gray-300 text-sm">{plan.calories}</p>
                                    </div>
                                    {activePlanId === plan.id && (
                                        <div className="absolute top-4 right-4 z-20 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                                            <CheckCircle2 className="h-3 w-3" /> Active
                                        </div>
                                    )}
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <p className="text-gray-400 text-sm mb-6 flex-1">{plan.description}</p>
                                    <Button
                                        variant={activePlanId === plan.id ? "primary" : "secondary"}
                                        className="w-full"
                                        onClick={() => setActivePlanId(plan.id)}
                                    >
                                        {activePlanId === plan.id ? 'Active Plan' : 'Switch to this Plan'}
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Nutrition;

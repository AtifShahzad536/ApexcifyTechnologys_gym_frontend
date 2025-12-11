import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Award, User, MessageSquare, ArrowRight, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Card from '../components/ui/Card';

const TrainerList = () => {
    const { user } = useContext(AuthContext);
    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTrainers = async () => {
            try {
                setLoading(true);
                const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users/trainers`);
                console.log('Trainers fetched:', data);
                setTrainers(data);
            } catch (error) {
                console.error('Error fetching trainers:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTrainers();
    }, []);

    const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
    const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 relative">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-4 tracking-tight">
                            Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Experts</span>
                        </h1>
                        <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto font-sans">
                            World-class professionals dedicated to helping you achieve your peak performance.
                        </p>
                    </motion.div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loader className="h-10 w-10 text-blue-500 animate-spin" />
                    </div>
                ) : trainers.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-400 text-xl">No trainers found available at the moment.</p>
                    </div>
                ) : (
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {trainers.map((trainer) => (
                            <motion.div key={trainer._id} variants={item}>
                                <Card hover className="h-full flex flex-col p-0 overflow-hidden border-white/5 relative group">
                                    {/* Header / Background Avatar */}
                                    <div className="h-32 bg-gradient-to-r from-blue-900 to-indigo-900 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-black/20"></div>
                                        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                                        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl"></div>
                                    </div>

                                    <div className="px-6 pb-6 relative flex-1 flex flex-col">
                                        {/* Avatar */}
                                        <div className="-mt-12 mb-4 flex justify-center">
                                            <div className="w-24 h-24 rounded-full p-1 bg-gray-900 border border-gray-700 shadow-xl">
                                                <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-3xl font-display font-bold text-white shadow-inner">
                                                    {trainer.name.charAt(0).toUpperCase()}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Info */}
                                        <div className="text-center mb-6">
                                            <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{trainer.name}</h2>
                                            <div className="flex items-center justify-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4 bg-blue-500/10 py-1 px-3 rounded-full border border-blue-500/20 w-fit mx-auto">
                                                <Award className="h-3 w-3" /> Certified Trainer
                                            </div>

                                            <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 min-h-[60px]">
                                                {trainer.profile?.goals || 'Specializing in strength training, cardio, and personalized nutrition strategies to optimize your health.'}
                                            </p>
                                        </div>

                                        {/* Actions */}
                                        <div className="mt-auto grid grid-cols-2 gap-3 pt-6 border-t border-white/5">
                                            <Link
                                                to={`/trainers/${trainer._id}`}
                                                className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white px-4 py-2.5 rounded-xl transition-all text-sm font-medium border border-white/5 hover:border-white/10"
                                            >
                                                <User className="h-4 w-4" /> Profile
                                            </Link>
                                            <Link
                                                to="/messages"
                                                state={{ partner: trainer }}
                                                className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-4 py-2.5 rounded-xl transition-all text-sm font-medium shadow-lg shadow-blue-900/20 group-hover:shadow-blue-500/20"
                                            >
                                                <MessageSquare className="h-4 w-4" /> Message
                                            </Link>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default TrainerList;

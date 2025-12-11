import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Mail, Award, Calendar, Dumbbell, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import Chat from '../components/Chat';

const TrainerProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [trainer, setTrainer] = useState(null);
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [chatOpen, setChatOpen] = useState(false);

    useEffect(() => {
        const fetchTrainerData = async () => {
            try {
                // Fetch trainer details
                const { data: trainerData } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users/trainers`);
                const foundTrainer = trainerData.find(t => t._id === id);
                setTrainer(foundTrainer);

                // Fetch trainer's classes
                const { data: classesData } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/classes`);
                const trainerClasses = classesData.filter(c => c.trainer?._id === id);
                setClasses(trainerClasses);
            } catch (error) {
                console.error('Error fetching trainer data:', error);
                toast.error('Failed to load trainer profile');
            } finally {
                setLoading(false);
            }
        };

        fetchTrainerData();
    }, [id]);

    const handleStartChat = () => {
        setChatOpen(true);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!trainer) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-400 text-xl mb-4">Trainer not found</p>
                    <button onClick={() => navigate('/trainers')} className="text-blue-400 hover:text-blue-300">
                        ← Back to Trainers
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                {/* Back Button */}
                <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => navigate('/trainers')}
                    className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
                >
                    <ArrowLeft className="h-5 w-5" /> Back to Trainers
                </motion.button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="lg:col-span-1"
                    >
                        <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl border border-gray-700 sticky top-8">
                            <div className="h-32 bg-gradient-to-r from-blue-600 to-purple-600 relative">
                                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
                                    <div className="w-24 h-24 rounded-full bg-gray-800 p-1">
                                        <div className="w-full h-full rounded-full bg-gray-700 flex items-center justify-center text-4xl font-bold text-white border-2 border-gray-600">
                                            {trainer.name.charAt(0).toUpperCase()}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-16 pb-6 px-6 text-center">
                                <h1 className="text-2xl font-bold text-white mb-1">{trainer.name}</h1>
                                <div className="flex items-center justify-center gap-2 text-blue-400 text-sm font-medium mb-4">
                                    <Award className="h-4 w-4" />
                                    <span>Certified Trainer</span>
                                </div>

                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                                        <Mail className="h-4 w-4" />
                                        <span>{trainer.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                                        <Calendar className="h-4 w-4" />
                                        <span>{classes.length} Active Classes</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleStartChat}
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
                                >
                                    <MessageCircle className="h-5 w-5" /> Start Chat
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Details Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        {/* About */}
                        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
                            <h2 className="text-xl font-bold text-white mb-4">About</h2>
                            <p className="text-gray-400 leading-relaxed">
                                {trainer.profile?.goals || 'Experienced fitness professional specializing in strength training, cardio, and personalized nutrition plans. Dedicated to helping clients achieve their fitness goals through customized workout programs and ongoing support.'}
                            </p>
                        </div>

                        {/* Specialties */}
                        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
                            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <Dumbbell className="h-5 w-5 text-blue-500" /> Specialties
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {['Strength Training', 'Cardio', 'Weight Loss', 'Muscle Building', 'Nutrition'].map((specialty, index) => (
                                    <span key={index} className="bg-blue-500/10 text-blue-400 px-3 py-1.5 rounded-full text-sm font-medium border border-blue-500/20">
                                        {specialty}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Classes */}
                        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
                            <h2 className="text-xl font-bold text-white mb-4">Classes</h2>
                            {classes.length === 0 ? (
                                <p className="text-gray-500">No active classes at the moment.</p>
                            ) : (
                                <div className="space-y-3">
                                    {classes.slice(0, 5).map((cls) => (
                                        <div key={cls._id} className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 hover:border-blue-500/50 transition-colors">
                                            <h3 className="font-semibold text-white mb-1">{cls.title}</h3>
                                            <p className="text-gray-400 text-sm mb-2">{cls.description}</p>
                                            <div className="flex items-center justify-between text-xs text-gray-500">
                                                <span>{new Date(cls.startTime).toLocaleString()}</span>
                                                <span>{cls.enrolledMembers.length}/{cls.capacity} enrolled</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Chat Modal */}
                <AnimatePresence>
                    {chatOpen && trainer && (
                        <Chat trainer={trainer} onClose={() => setChatOpen(false)} />
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default TrainerProfile;

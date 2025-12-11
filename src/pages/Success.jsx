import { useEffect, useState, useContext, useRef } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, ArrowRight, Gift, Star, Loader2 } from 'lucide-react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import toast from 'react-hot-toast';

const Success = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(true);
    const activationAttempted = useRef(false);

    useEffect(() => {
        const selectedPlan = localStorage.getItem('selectedPlan');
        if (selectedPlan) {
            setPlan(selectedPlan);
        }
    }, []);

    useEffect(() => {
        const activateSubscription = async () => {
            const sessionId = searchParams.get('session_id');

            // Prevent double activation
            if (!sessionId || !user || activationAttempted.current) {
                setLoading(false);
                return;
            }

            activationAttempted.current = true;

            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };

                // Retrieve plan from local storage if possible, or it might be in metadata but we need it for the UI
                const currentPlan = localStorage.getItem('selectedPlan');

                await axios.post(
                    `${import.meta.env.VITE_BACKEND_URL}/api/payments/subscription`,
                    {
                        sessionId,
                        plan: currentPlan // Send plan if needed by backend, though backend usually relies on session
                    },
                    config
                );

                toast.success('Subscription activated successfully!');

                // Clear local storage
                localStorage.removeItem('selectedPlan');

            } catch (error) {
                console.error('Activation Error:', error);
                // If error is "already active" or duplicate, we might just ignore it or show a different message
                if (error.response?.status !== 400) { // Assuming 400 is for duplicate/invalid
                    toast.error('Could not verify subscription. Please contact support.');
                }
            } finally {
                setLoading(false);
            }
        };

        activateSubscription();
    }, [searchParams, user]);

    const planFeatures = {
        Basic: ['Gym equipment access', 'Locker room', '1 Free PT session'],
        Pro: ['Unlimited classes', 'Progress tracking', 'Sauna access'],
        Elite: ['Personal trainer', 'Custom meal plans', '24/7 support']
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden bg-gray-900">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-950 to-purple-950">
                <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="relative z-10 w-full max-w-2xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card rounded-3xl p-8 md:p-12 text-center border border-white/10 shadow-2xl backdrop-blur-xl"
                >
                    {/* Success Icon */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
                        className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full shadow-lg shadow-green-500/30 mb-8"
                    >
                        {loading ? (
                            <Loader2 className="h-10 w-10 text-white animate-spin" />
                        ) : (
                            <CheckCircle2 className="h-12 w-12 text-white" />
                        )}
                    </motion.div>

                    {/* Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl md:text-6xl font-display font-bold text-white mb-6 tracking-tight"
                    >
                        {loading ? 'Activating...' : 'Welcome to the Club!'}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl text-gray-300 mb-10 font-light"
                    >
                        {loading ? 'Please wait while we confirm your payment.' : 'Your subscription has been activated successfully.'}
                    </motion.p>

                    {/* Plan Details Card */}
                    {plan && !loading && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="bg-white/5 rounded-2xl p-6 mb-10 border border-white/5"
                        >
                            <div className="flex items-center justify-center gap-3 mb-6">
                                <Sparkles className="h-6 w-6 text-yellow-400" />
                                <h2 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500">
                                    {plan} Plan
                                </h2>
                            </div>

                            <div className="grid md:grid-cols-3 gap-4">
                                {planFeatures[plan]?.map((feature, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.6 + index * 0.1 }}
                                        className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                                            <CheckCircle2 className="h-5 w-5 text-green-400" />
                                        </div>
                                        <span className="text-sm text-gray-300 font-medium">{feature}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Action Buttons */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Button
                            onClick={() => navigate('/dashboard')}
                            variant="primary"
                            size="lg"
                            className="w-full sm:w-auto min-w-[200px] bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 border-none shadow-lg shadow-blue-500/25"
                        >
                            Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>

                        <Button
                            onClick={() => navigate('/classes')}
                            variant="secondary"
                            size="lg"
                            className="w-full sm:w-auto min-w-[200px] bg-white/10 hover:bg-white/20 border-white/10 backdrop-blur-sm"
                        >
                            Book a Class
                        </Button>
                    </motion.div>

                    <div className="mt-8 text-sm text-gray-500">
                        Check your email for your receipt and welcome guide.
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Success;

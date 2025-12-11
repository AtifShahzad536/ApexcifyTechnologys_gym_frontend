import { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Check, Star, Zap, Crown, Sparkles, TrendingUp, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Subscription = () => {
    const { user } = useContext(AuthContext);
    const [currentSubscription, setCurrentSubscription] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSubscription = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/payments/my-subscription`, config);
                if (data && data.plan) {
                    setCurrentSubscription(data);
                }
            } catch (error) {
                console.error('Error fetching subscription:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchSubscription();
    }, [user]);

    const handleCancel = async () => {
        if (!window.confirm('Are you sure you want to cancel your subscription? You will lose access to premium features at the end of your billing period.')) {
            return;
        }

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/payments/subscription/cancel`, {}, config);
            toast.success('Subscription cancelled successfully');

            // Refresh subscription data
            const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/payments/my-subscription`, config);
            if (data && data.plan) {
                setCurrentSubscription(data);
            } else {
                setCurrentSubscription(null);
            }
        } catch (error) {
            console.error('Error cancelling subscription:', error);
            toast.error(error.response?.data?.message || 'Failed to cancel subscription');
        }
    };

    const handleSubscribe = async (priceId, planName) => {
        try {
            localStorage.setItem('selectedPlan', planName);

            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                    'Content-Type': 'application/json',
                },
            };

            const { data } = await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/payments/create-checkout-session`,
                { priceId, plan: planName },
                config
            );

            if (data.url) {
                window.location.href = data.url;
            }
        } catch (error) {
            console.error('Error creating checkout session:', error);
            toast.error(error.response?.data?.message || 'Failed to start subscription process');
        }
    };

    const plans = [
        {
            name: 'Basic',
            price: '29',
            priceId: 'price_basic_test',
            features: [
                'Access to gym equipment',
                'Locker room access',
                '1 Free personal training session',
                'Basic workout plans'
            ],
            icon: Star,
            gradient: 'from-blue-600 to-cyan-500',
            popular: false
        },
        {
            name: 'Pro',
            price: '59',
            priceId: 'price_pro_test',
            features: [
                'All Basic features',
                'Unlimited group classes',
                'Monthly progress assessment',
                'Sauna & spa access',
                'Priority booking',
                'Nutrition guidance'
            ],
            icon: Zap,
            gradient: 'from-purple-600 to-pink-600',
            popular: true
        },
        {
            name: 'Elite',
            price: '99',
            priceId: 'price_elite_test',
            features: [
                'All Pro features',
                'Personal trainer (2x/week)',
                'Custom meal plans',
                'Priority support 24/7',
                'Exclusive events access',
                'Guest passes (5/month)',
                'Premium supplements discount'
            ],
            icon: Crown,
            gradient: 'from-yellow-500 to-orange-500',
            popular: false
        }
    ];

    return (
        <div className="min-h-screen py-12 px-4">
            {/* Header */}
            <div className="max-w-7xl mx-auto text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm"
                >
                    <Sparkles className="h-5 w-5 text-yellow-400" />
                    <span className="text-sm font-medium text-gray-300">Premium Membership Plans</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-6xl font-display font-bold text-white mb-6"
                >
                    Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Journey</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-gray-400 max-w-2xl mx-auto"
                >
                    Unlock your full potential with our premium membership plans designed for every fitness goal
                </motion.p>

                {currentSubscription && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/20"
                    >
                        <Check className="h-5 w-5" />
                        <span className="font-semibold">Current Plan: {currentSubscription.plan}</span>
                    </motion.div>
                )}
            </div>

            {/* Pricing Cards */}
            <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
                {plans.map((plan, index) => (
                    <motion.div
                        key={plan.name}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="relative h-full"
                    >
                        {plan.popular && (
                            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                                <div className="px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30">
                                    Most Popular
                                </div>
                            </div>
                        )}

                        <Card
                            variant={plan.popular ? "strong" : "default"}
                            className={`h-full flex flex-col ${plan.popular ? 'border-2 border-purple-500/30 scale-105 relative z-10' : ''}`}
                        >
                            {/* Icon */}
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${plan.gradient} flex items-center justify-center shadow-lg mb-6`}>
                                <plan.icon className="h-8 w-8 text-white" />
                            </div>

                            {/* Plan Name */}
                            <h3 className="text-2xl font-display font-bold text-white mb-2">
                                {plan.name}
                            </h3>

                            {/* Price */}
                            <div className="flex items-baseline gap-2 mb-6">
                                <span className="text-5xl font-bold text-white">${plan.price}</span>
                                <span className="text-gray-400">/month</span>
                            </div>

                            {/* Features */}
                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Check className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                                        <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA Button */}
                            <div className="mt-auto pt-6 border-t border-white/5">
                                {currentSubscription?.plan === plan.name ? (
                                    <Button
                                        onClick={handleCancel}
                                        variant="danger"
                                        size="lg"
                                        className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/50"
                                        disabled={currentSubscription.status === 'cancelled'}
                                    >
                                        {currentSubscription.status === 'cancelled' ? (
                                            'Cancelling at period end'
                                        ) : (
                                            <>
                                                <AlertTriangle className="h-5 w-5 mr-2" />
                                                Cancel Subscription
                                            </>
                                        )}
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={() => handleSubscribe(plan.priceId, plan.name)}
                                        variant={plan.popular ? "primary" : "secondary"}
                                        size="lg"
                                        className={`w-full ${plan.popular ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-lg shadow-purple-500/25 border-none' : ''}`}
                                        disabled={loading}
                                    >
                                        <TrendingUp className="h-5 w-5 mr-2" />
                                        {loading ? 'Loading...' : 'Get Started'}
                                    </Button>
                                )}
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Additional Info */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="max-w-4xl mx-auto mt-16 text-center"
            >
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                    <p className="text-gray-400">
                        All plans include a <span className="text-white font-semibold">30-day money-back guarantee</span>.
                        Cancel anytime, no questions asked.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Subscription;

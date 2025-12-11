import { Link } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Dumbbell, Users, TrendingUp, Star, Zap, Crown } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Home = () => {
    const { user } = useContext(AuthContext);

    const features = [
        {
            icon: Dumbbell,
            title: 'Premium Equipment',
            description: 'State-of-the-art gym equipment for all fitness levels',
            gradient: 'from-blue-600 to-cyan-500'
        },
        {
            icon: Users,
            title: 'Expert Trainers',
            description: 'Certified professionals to guide your journey',
            gradient: 'from-purple-600 to-pink-600'
        },
        {
            icon: TrendingUp,
            title: 'Track Progress',
            description: 'Advanced analytics to monitor your improvements',
            gradient: 'from-emerald to-cyan'
        }
    ];

    const stats = [
        { value: '10K+', label: 'Active Members' },
        { value: '50+', label: 'Expert Trainers' },
        { value: '100+', label: 'Classes Weekly' },
        { value: '98%', label: 'Success Rate' }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="relative min-h-screen flex items-center overflow-hidden">
                {/* Background removed - handled by Layout */}

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-20">
                    <div className="text-center">
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8"
                        >
                            <Sparkles className="h-5 w-5 text-gold" />
                            <span className="text-sm font-medium text-gray-300">Premium Fitness Experience</span>
                        </motion.div>

                        {/* Heading */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-6xl lg:text-8xl font-display font-bold text-white mb-6 leading-tight"
                        >
                            Transform Your
                            <br />
                            <span className="text-gradient-ocean">Body & Mind</span>
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl lg:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto"
                        >
                            Join Gym Apexify and unlock your full potential with world-class trainers, personalized plans, and a supportive community
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            {user ? (
                                <Link to="/dashboard">
                                    <Button variant="primary" size="lg" icon={ArrowRight} className="bg-gradient-ocean glow-blue">
                                        Go to Dashboard
                                    </Button>
                                </Link>
                            ) : (
                                <>
                                    <Link to="/signup">
                                        <Button variant="primary" size="lg" icon={ArrowRight} className="bg-gradient-ocean glow-blue">
                                            Start Free Trial
                                        </Button>
                                    </Link>
                                    <Link to="/subscription">
                                        <Button variant="secondary" size="lg">
                                            View Plans
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20"
                        >
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-4xl lg:text-5xl font-display font-bold text-gradient-ocean mb-2">
                                        {stat.value}
                                    </div>
                                    <div className="text-gray-400">{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-display font-bold text-white mb-4">
                            Why Choose <span className="text-gradient-ocean">Apexify</span>
                        </h2>
                        <p className="text-xl text-gray-400">
                            Everything you need to reach your fitness goals
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card hover className="text-center h-full">
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mx-auto mb-6`}>
                                        <feature.icon className="h-8 w-8 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-display font-bold text-white mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-400">
                                        {feature.description}
                                    </p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="py-24 px-4">
                <div className="max-w-4xl mx-auto">
                    <Card variant="strong" className="text-center relative overflow-hidden">
                        {/* Background Gradient */}
                        <div className="absolute inset-0 bg-gradient-ocean opacity-10"></div>

                        <div className="relative z-10">
                            <h2 className="text-5xl font-display font-bold text-white mb-6">
                                Ready to Start Your Journey?
                            </h2>
                            <p className="text-xl text-gray-400 mb-8">
                                Join thousands of members transforming their lives
                            </p>
                            <div className="flex justify-center">
                                <Link to={user ? "/dashboard" : "/signup"}>
                                    <Button variant="primary" size="lg" icon={ArrowRight} className="bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg shadow-purple-500/25">
                                        {user ? "Go to Dashboard" : "Get Started Today"}
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Home;

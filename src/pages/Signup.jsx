import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Lock, UserPlus, ArrowLeft, Users, Dumbbell } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('member');
    const [loading, setLoading] = useState(false);
    const { register, user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const res = await register(name, email, password, role);
        setLoading(false);

        if (res.success) {
            toast.success('Account created successfully! 🎉');
            navigate('/dashboard');
        } else {
            toast.error(res.error || 'Signup failed');
        }
    };

    const roles = [
        { value: 'member', label: 'Member', icon: Users, description: 'Join as a gym member' },
        { value: 'trainer', label: 'Trainer', icon: Dumbbell, description: 'Join as a trainer' },
    ];

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-12">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-navy-base via-navy-card to-navy-base">
                <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-luxury rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-gradient-ocean rounded-full mix-blend-multiply filter blur-3xl opacity-20" style={{ animation: 'float 8s ease-in-out infinite 2s' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-premium rounded-full mix-blend-multiply filter blur-3xl opacity-10" style={{ animation: 'float 10s ease-in-out infinite 4s' }}></div>
            </div>

            {/* Signup Card */}
            <Card variant="strong" hover={false} className="w-full max-w-md z-10 relative">
                {/* Header */}
                <div className="text-center mb-8">
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
                        className="inline-flex items-center justify-center w-20 h-20 bg-gradient-luxury rounded-2xl mb-6 glow-purple"
                    >
                        <UserPlus className="h-10 w-10 text-white" />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-display font-bold text-white mb-3"
                    >
                        Join Us Today
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-gray-400 text-lg"
                    >
                        Start your premium fitness journey
                    </motion.p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name Input */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="relative group"
                    >
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Full Name
                        </label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-purple-400 transition-colors" />
                            <input
                                type="text"
                                placeholder="John Doe"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full pl-12 pr-4 py-4 bg-navy-elevated/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                            />
                        </div>
                    </motion.div>

                    {/* Email Input */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 }}
                        className="relative group"
                    >
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-purple-400 transition-colors" />
                            <input
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full pl-12 pr-4 py-4 bg-navy-elevated/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                            />
                        </div>
                    </motion.div>

                    {/* Password Input */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 }}
                        className="relative group"
                    >
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-purple-400 transition-colors" />
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full pl-12 pr-4 py-4 bg-navy-elevated/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                            />
                        </div>
                    </motion.div>

                    {/* Role Selection */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                    >
                        <label className="block text-sm font-medium text-gray-300 mb-3">
                            Join as
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            {roles.map((r) => (
                                <button
                                    key={r.value}
                                    type="button"
                                    onClick={() => setRole(r.value)}
                                    className={`p-4 rounded-xl border-2 transition-all ${role === r.value
                                            ? 'border-purple-500 bg-purple-500/10'
                                            : 'border-gray-700 bg-navy-elevated/30 hover:border-gray-600'
                                        }`}
                                >
                                    <r.icon className={`h-6 w-6 mx-auto mb-2 ${role === r.value ? 'text-purple-400' : 'text-gray-400'}`} />
                                    <p className={`text-sm font-medium ${role === r.value ? 'text-white' : 'text-gray-400'}`}>
                                        {r.label}
                                    </p>
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Submit Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                        className="pt-2"
                    >
                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            loading={loading}
                            icon={UserPlus}
                            className="w-full bg-gradient-luxury glow-purple"
                        >
                            Create Account
                        </Button>
                    </motion.div>
                </form>

                {/* Divider */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.0 }}
                    className="mt-8 text-center"
                >
                    <p className="text-gray-400">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="text-purple-400 hover:text-purple-300 font-semibold transition-colors inline-flex items-center gap-1"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Sign In
                        </Link>
                    </p>
                </motion.div>

                {/* Footer Note */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1 }}
                    className="mt-6 text-center"
                >
                    <p className="text-xs text-gray-500">
                        By creating an account, you agree to our Terms of Service and Privacy Policy
                    </p>
                </motion.div>
            </Card>
        </div>
    );
};

export default Signup;

import { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Shield, Save, Camera, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Profile = () => {
    const { user } = useContext(AuthContext);
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            toast.success('Profile updated successfully!');
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12 text-center"
                >
                    <h1 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
                        My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Profile</span>
                    </h1>
                    <p className="text-gray-400 text-lg">Manage your account settings and preferences</p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <Card variant="strong" className="text-center h-full border-blue-500/20">
                            <div className="relative inline-block mb-6 pt-4">
                                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-2xl shadow-blue-500/20 mx-auto p-1">
                                    <div className="w-full h-full rounded-full bg-black/20 flex items-center justify-center uppercase text-4xl font-display font-bold text-white">
                                        {user.name.charAt(0)}
                                    </div>
                                </div>
                                <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-blue-500 hover:bg-blue-400 flex items-center justify-center text-white shadow-lg transition-colors border-4 border-gray-800">
                                    <Camera className="h-5 w-5" />
                                </button>
                            </div>

                            <h3 className="text-2xl font-display font-bold text-white mb-2">
                                {user.name}
                            </h3>
                            <p className="text-blue-400 mb-6 font-medium tracking-wide uppercase text-sm px-3 py-1 bg-blue-500/10 rounded-full w-fit mx-auto border border-blue-500/20">
                                {user.role} Account
                            </p>

                            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                                <p className="text-xs text-gray-400 mb-1 uppercase tracking-wider">Member Since</p>
                                <p className="text-white font-semibold">January 2024</p>
                            </div>
                        </Card>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        <Card variant="default">
                            <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-6">
                                <div className="p-2 bg-blue-500/10 rounded-lg">
                                    <User className="h-6 w-6 text-blue-400" />
                                </div>
                                <h3 className="text-2xl font-display font-bold text-white">
                                    Account Information
                                </h3>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Name Input */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-gray-300 ml-1">
                                        Full Name
                                    </label>
                                    <div className="relative group">
                                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full pl-12 pr-4 py-4 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:bg-gray-900"
                                            placeholder="Enter your name"
                                        />
                                    </div>
                                </div>

                                {/* Email Input */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-gray-300 ml-1">
                                        Email Address
                                    </label>
                                    <div className="relative group">
                                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full pl-12 pr-4 py-4 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:bg-gray-900"
                                            placeholder="Enter your email"
                                        />
                                    </div>
                                </div>

                                {/* Role (Read-only) */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-gray-300 ml-1">
                                        Account Type
                                    </label>
                                    <div className="relative">
                                        <Shield className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-600" />
                                        <input
                                            type="text"
                                            value={user.role}
                                            disabled
                                            className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-700 rounded-xl text-gray-500 capitalize cursor-not-allowed"
                                        />
                                    </div>
                                </div>

                                {/* Save Button */}
                                <div className="pt-4">
                                    <Button
                                        type="submit"
                                        variant="primary"
                                        size="lg"
                                        loading={loading}
                                        className="w-full bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-500/20"
                                    >
                                        <Save className="h-5 w-5 mr-2" />
                                        Save Changes
                                    </Button>
                                </div>
                            </form>
                        </Card>

                        {/* Security Section */}
                        <Card variant="glass" className="border-white/5 hover:border-white/10 transition-colors">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/5 rounded-xl">
                                        <Lock className="h-6 w-6 text-gray-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">Security Settings</h3>
                                        <p className="text-gray-400 text-sm">Update password and secure your account</p>
                                    </div>
                                </div>
                                <Button variant="secondary" className="border-white/10 hover:bg-white/10">
                                    Change Password
                                </Button>
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Profile;

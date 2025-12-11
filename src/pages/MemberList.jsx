import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, User, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import Chat from '../components/Chat';
import AuthContext from '../context/AuthContext';

const MemberList = () => {
    const { user } = useContext(AuthContext);
    const [members, setMembers] = useState([]);
    const [selectedMember, setSelectedMember] = useState(null);

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users/members`, config);
                setMembers(data);
            } catch (error) {
                console.error('Error fetching members:', error);
            }
        };
        fetchMembers();
    }, [user.token]);

    return (
        <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl font-bold text-white mb-4">Gym Members</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        View and manage your clients. Message them directly to coordinate training sessions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {members.map((member, index) => (
                        <motion.div
                            key={member._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl border border-gray-700 hover:border-blue-500/50 transition-all group"
                        >
                            <div className="h-32 bg-gradient-to-r from-blue-600 to-cyan-600 relative">
                                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
                                    <div className="w-24 h-24 rounded-full bg-gray-800 p-1">
                                        <div className="w-full h-full rounded-full bg-gray-700 flex items-center justify-center text-3xl font-bold text-white border-2 border-gray-600">
                                            {member.name.charAt(0).toUpperCase()}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-16 pb-8 px-6 text-center">
                                <h2 className="text-2xl font-bold text-white mb-1">{member.name}</h2>
                                <p className="text-gray-400 text-sm mb-4">{member.email}</p>

                                <div className="flex justify-center gap-4">
                                    {/* Placeholder for future Profile link if needed */}
                                    <Link
                                        to="/messages"
                                        state={{ partner: member }}
                                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors text-sm font-medium shadow-lg shadow-blue-500/20"
                                    >
                                        <MessageSquare className="h-4 w-4" /> Message
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MemberList;

import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, Plus, Trash2, User, CheckCircle, Search, Filter } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const ClassSchedule = () => {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newClass, setNewClass] = useState({
        title: '',
        description: '',
        startTime: '',
        duration: 60,
        capacity: 20,
        trainerId: '',
    });

    const [trainers, setTrainers] = useState([]);

    // Fetch classes on mount
    useEffect(() => {
        fetchClasses();
        if (user && user.role === 'admin') {
            fetchTrainers();
        }
    }, [user]);

    const fetchTrainers = async () => {
        try {
            const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users/trainers`);
            setTrainers(data);
        } catch (error) {
            console.error('Error fetching trainers:', error);
        }
    };

    const fetchClasses = async () => {
        try {
            setLoading(true);
            let url = `${import.meta.env.VITE_BACKEND_URL}/api/classes`;
            let config = {};

            if (user && user.role === 'admin') {
                url = `${import.meta.env.VITE_BACKEND_URL}/api/classes/admin-all`;
                config = { headers: { Authorization: `Bearer ${user.token}` } };
            }

            const { data } = await axios.get(url, config);
            if (data) {
                setClasses(data);
            }
        } catch (error) {
            console.error('Error fetching classes:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEnroll = async (classId) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/classes/${classId}/enroll`, {}, config);
            fetchClasses();
        } catch (error) {
            console.error('Error enrolling:', error);
        }
    };

    const handleDelete = async (classId) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/classes/${classId}`, config);
            fetchClasses();
        } catch (error) {
            console.error('Error deleting class:', error);
        }
    };

    const handleCreateClass = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/classes`, newClass, config);
            setNewClass({ title: '', description: '', startTime: '', duration: 60, capacity: 20 });
            setShowCreateForm(false);
            fetchClasses();
        } catch (error) {
            console.error('Error creating class:', error);
        }
    };

    const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
    const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-12">
                {/* Centered Header */}
                <div className="text-center relative">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-4 tracking-tight">
                            Class <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Schedule</span>
                        </h1>
                        <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto font-sans">
                            Book your next session and crush your fitness goals.
                        </p>
                    </motion.div>

                    {/* Trainer & Admin Action */}
                    {(user.role === 'trainer' || user.role === 'admin') && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mt-8 flex justify-center"
                        >
                            <Button
                                onClick={() => setShowCreateForm(!showCreateForm)}
                                className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 shadow-lg shadow-blue-900/20"
                            >
                                <Plus className="h-5 w-5" /> {showCreateForm ? 'Cancel Creation' : 'Create New Class'}
                            </Button>
                        </motion.div>
                    )}
                </div>

                {/* Create Class Form (Trainer & Admin Only) */}
                <AnimatePresence>
                    {showCreateForm && (
                        <motion.div
                            initial={{ opacity: 0, height: 0, y: -20 }}
                            animate={{ opacity: 1, height: 'auto', y: 0 }}
                            exit={{ opacity: 0, height: 0, y: -20 }}
                            className="overflow-hidden"
                        >
                            <Card variant="strong" className="border-blue-500/30">
                                <div className="flex items-center gap-2 mb-6">
                                    <h2 className="text-2xl font-bold text-white">New Class Details</h2>
                                </div>
                                <form onSubmit={handleCreateClass} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-gray-400 text-sm font-medium">Class Title</label>
                                        <input
                                            type="text"
                                            className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                            value={newClass.title}
                                            onChange={(e) => setNewClass({ ...newClass, title: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-gray-400 text-sm font-medium">Description</label>
                                        <input
                                            type="text"
                                            className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                            value={newClass.description}
                                            onChange={(e) => setNewClass({ ...newClass, description: e.target.value })}
                                            required
                                        />
                                    </div>

                                    {/* Admin Trainer Selection */}
                                    {user.role === 'admin' && (
                                        <div className="space-y-2">
                                            <label className="text-gray-400 text-sm font-medium">Assign Trainer</label>
                                            <select
                                                className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                                value={newClass.trainerId}
                                                onChange={(e) => setNewClass({ ...newClass, trainerId: e.target.value })}
                                            >
                                                <option value="">Select a Trainer</option>
                                                {trainers.map((t) => (
                                                    <option key={t._id} value={t._id}>{t.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                    )}
                                    <div className="space-y-2">
                                        <label className="text-gray-400 text-sm font-medium">Start Time</label>
                                        <input
                                            type="datetime-local"
                                            className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors scheme-dark"
                                            value={newClass.startTime}
                                            onChange={(e) => setNewClass({ ...newClass, startTime: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-gray-400 text-sm font-medium">Duration (min)</label>
                                            <input
                                                type="number"
                                                className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                                value={newClass.duration}
                                                onChange={(e) => setNewClass({ ...newClass, duration: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-gray-400 text-sm font-medium">Capacity</label>
                                            <input
                                                type="number"
                                                className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                                value={newClass.capacity}
                                                onChange={(e) => setNewClass({ ...newClass, capacity: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="md:col-span-2 pt-4">
                                        <Button type="submit" variant="primary" className="w-full bg-blue-600 hover:bg-blue-500">
                                            Publish Class
                                        </Button>
                                    </div>
                                </form>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Classes Grid */}
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                    </div>
                ) : classes.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <Card className="text-center py-16 border-dashed border-gray-700 bg-white/5">
                            <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Calendar className="h-10 w-10 text-gray-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">No Scheduled Classes</h3>
                            <p className="text-gray-400 max-w-md mx-auto">It looks a bit quiet here. Check back later or contact a trainer to request a session.</p>
                        </Card>
                    </motion.div>
                ) : (
                    <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {classes.map((cls) => (
                            <motion.div key={cls._id} variants={item}>
                                <Card hover className="h-full flex flex-col relative overflow-hidden group border-white/5">
                                    {/* Glass Accent */}
                                    <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
                                        <div className="w-16 h-16 bg-blue-500/20 blur-2xl rounded-full"></div>
                                    </div>

                                    <div className="p-1 mb-4">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold border border-blue-500/20">
                                                {cls.duration} min
                                            </span>
                                            {cls.enrolledMembers.length >= cls.capacity && (
                                                <span className="px-2 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-bold border border-red-500/20">Full</span>
                                            )}
                                        </div>
                                        <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                            {cls.title}
                                        </h3>
                                        <p className="text-gray-400 text-sm line-clamp-2 min-h-[40px]">{cls.description}</p>
                                    </div>

                                    <div className="space-y-4 mb-6">
                                        <div className="flex items-center text-gray-300 text-sm bg-white/5 p-2 rounded-lg">
                                            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center mr-3 text-xs font-bold">
                                                {cls.trainer?.name?.charAt(0) || 'T'}
                                            </div>
                                            <span className="font-medium">{cls.trainer?.name || 'Unknown Trainer'}</span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 text-sm">
                                            <div className="flex items-center text-gray-400">
                                                <Clock className="h-4 w-4 mr-2 text-blue-400" />
                                                <span>{new Date(cls.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                            <div className="flex items-center text-gray-400">
                                                <Calendar className="h-4 w-4 mr-2 text-blue-400" />
                                                <span>{new Date(cls.startTime).toLocaleDateString()}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <div className="flex justify-between text-xs text-gray-400">
                                                <span>Capacity</span>
                                                <span>{cls.enrolledMembers.length} / {cls.capacity}</span>
                                            </div>
                                            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${cls.enrolledMembers.length >= cls.capacity ? 'bg-red-500' : 'bg-blue-500'}`}
                                                    style={{ width: `${(cls.enrolledMembers.length / cls.capacity) * 100}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-auto">
                                        {(user.role === 'member' || user.role === 'customer') && (
                                            <Button
                                                onClick={() => handleEnroll(cls._id)}
                                                disabled={cls.enrolledMembers.includes(user._id) || cls.enrolledMembers.length >= cls.capacity}
                                                variant={cls.enrolledMembers.includes(user._id) ? "secondary" : "primary"}
                                                className={`w-full ${cls.enrolledMembers.includes(user._id) ? 'bg-green-500/20 text-green-400 border-green-500/30' : ''}`}
                                            >
                                                {cls.enrolledMembers.includes(user._id) ? (
                                                    <><CheckCircle className="h-4 w-4 mr-2" /> Booked</>
                                                ) : (
                                                    'Book Now'
                                                )}
                                            </Button>
                                        )}
                                        {(user.role === 'admin' || (user.role === 'trainer' && cls.trainer?._id === user._id)) && (
                                            <Button
                                                onClick={() => handleDelete(cls._id)}
                                                variant="danger"
                                                size="sm"
                                                className="w-full"
                                            >
                                                <Trash2 className="h-4 w-4 mr-2" /> {user.role === 'admin' ? 'Delete Class' : 'Cancel Class'}
                                            </Button>
                                        )}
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

export default ClassSchedule;

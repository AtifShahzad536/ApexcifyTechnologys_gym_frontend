import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckSquare, User, Check, X, Calendar, Search, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';

const Attendance = () => {
    const { user } = useContext(AuthContext);
    const [classes, setClasses] = useState([]);
    const [selectedClass, setSelectedClass] = useState('');
    const [enrolledMembers, setEnrolledMembers] = useState([]);
    const [attendanceStatus, setAttendanceStatus] = useState({});
    const [loading, setLoading] = useState(true);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const [trainers, setTrainers] = useState([]);
    const [selectedTrainer, setSelectedTrainer] = useState('');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        const fetchClasses = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/classes/trainer-classes`, config);
                setClasses(data);

                // Fetch trainers if admin
                if (user.role === 'admin') {
                    const { data: trainerData } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users/trainers`);
                    setTrainers(trainerData);
                }
            } catch (error) {
                console.error('Error fetching classes:', error);
                toast.error('Failed to load classes');
            } finally {
                setLoading(false);
            }
        };
        fetchClasses();
    }, [user]);

    useEffect(() => {
        if (selectedClass) {
            fetchClassDetails(selectedClass, selectedDate);
        }
    }, [selectedClass, selectedDate]);

    // Filter classes based on selected trainer (for admins)
    const filteredClasses = selectedTrainer
        ? classes.filter(c => c.trainer?._id === selectedTrainer)
        : classes;

    const fetchClassDetails = async (classId, date) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data: allMembers } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users/members`, config);

            // Fetch existing attendance for this date
            const { data: existingAttendance } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/attendance/class/${classId}?date=${date}`, config);

            const cls = classes.find(c => c._id === classId);
            const enrolled = allMembers.filter(m => cls.enrolledMembers.includes(m._id));
            setEnrolledMembers(enrolled);

            const initialStatus = {};
            enrolled.forEach(m => {
                // Check if already marked
                const record = existingAttendance.find(a => a.member._id === m._id);
                initialStatus[m._id] = record ? record.status : ''; // Empty if not marked
            });
            setAttendanceStatus(initialStatus);

        } catch (error) {
            console.error("Error fetching details", error);
            toast.error('Failed to load member details');
        }
    }

    const handleStatusChange = (memberId, status) => {
        setAttendanceStatus({ ...attendanceStatus, [memberId]: status });
    };

    const handleSubmit = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };

            const promises = enrolledMembers.map(member => {
                if (!attendanceStatus[member._id]) return null; // Skip if not marked
                return axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/attendance`, {
                    classId: selectedClass,
                    memberId: member._id,
                    status: attendanceStatus[member._id],
                    date: selectedDate // Use selected date
                }, config);
            }).filter(p => p !== null);

            await Promise.all(promises);
            toast.success('Attendance updated successfully!');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error marking attendance');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl font-bold text-white mb-8 flex items-center gap-3"
                >
                    <CheckSquare className="h-8 w-8 text-purple-500" /> Mark Attendance
                </motion.h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {/* Admin Trainer Filter */}
                    {user.role === 'admin' && (
                        <div className="bg-gray-800 rounded-xl shadow-xl border border-gray-700 p-6">
                            <label className="block text-gray-400 mb-2 font-medium">Filter by Trainer</label>
                            <select
                                className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                value={selectedTrainer}
                                onChange={(e) => {
                                    setSelectedTrainer(e.target.value);
                                    setSelectedClass(''); // Reset class when trainer changes
                                }}
                            >
                                <option value="">All Trainers</option>
                                {trainers.map(t => (
                                    <option key={t._id} value={t._id}>{t.name}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Date Picker */}
                    <div className="bg-gray-800 rounded-xl shadow-xl border border-gray-700 p-6">
                        <label className="block text-gray-400 mb-2 font-medium">Attendance Date</label>
                        <input
                            type="date"
                            className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:outline-none scheme-dark"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                        />
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-gray-800 rounded-xl shadow-xl border border-gray-700 p-6 mb-8"
                >
                    <label className="block text-gray-400 mb-2 font-medium">Select Class</label>
                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="w-full bg-gray-900 border border-gray-600 rounded-lg pl-10 pr-10 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:outline-none text-left flex items-center justify-between transition-all"
                        >
                            <div className="flex items-center gap-3 overflow-hidden">
                                <Calendar className="h-5 w-5 text-gray-500 flex-shrink-0" />
                                <span className={`truncate ${!selectedClass ? 'text-gray-400' : ''}`}>
                                    {selectedClass
                                        ? classes.find(c => c._id === selectedClass)
                                            ? `${classes.find(c => c._id === selectedClass).title} • ${new Date(classes.find(c => c._id === selectedClass).startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                                            : 'Class not found'
                                        : filteredClasses.length === 0 ? 'No classes found' : '-- Choose a Class --'
                                    }
                                </span>
                            </div>
                            <ChevronDown className={`h-5 w-5 text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {isDropdownOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="absolute z-50 w-full mt-2 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl overflow-hidden max-h-60 overflow-y-auto"
                                >
                                    {filteredClasses.length === 0 ? (
                                        <div className="p-4 text-center text-gray-500">No classes found</div>
                                    ) : (
                                        filteredClasses.map((cls) => (
                                            <button
                                                key={cls._id}
                                                onClick={() => {
                                                    setSelectedClass(cls._id);
                                                    setIsDropdownOpen(false);
                                                }}
                                                className="w-full text-left px-4 py-3 text-white hover:bg-gray-700 transition-colors border-b border-gray-700/50 last:border-0 flex flex-col"
                                            >
                                                <span className="font-medium truncate">{cls.title} <span className="text-gray-500 font-normal">- {cls.trainer?.name}</span></span>
                                                <span className="text-sm text-gray-400">
                                                    {new Date(cls.startTime).toLocaleDateString()} • {new Date(cls.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </button>
                                        ))
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

                <AnimatePresence>
                    {selectedClass && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-gray-800 rounded-xl shadow-xl border border-gray-700 overflow-hidden"
                        >
                            <div className="p-6 border-b border-gray-700 flex justify-between items-center">
                                <h3 className="text-xl font-bold text-white">Enrolled Members ({selectedDate})</h3>
                                <span className="bg-purple-500/10 text-purple-400 px-3 py-1 rounded-full text-sm font-medium border border-purple-500/20">
                                    {enrolledMembers.length} Students
                                </span>
                            </div>

                            {enrolledMembers.length === 0 ? (
                                <div className="p-12 text-center text-gray-500">
                                    <User className="h-12 w-12 mx-auto mb-4 opacity-20" />
                                    <p>No members enrolled in this class yet.</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-gray-700">
                                    {enrolledMembers.map((member, index) => (
                                        <motion.div
                                            key={member._id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-700/50 transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                                    {member.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-white font-medium truncate">{member.name}</p>
                                                    <p className="text-gray-400 text-sm truncate">{member.email}</p>
                                                </div>
                                            </div>

                                            <div className="flex bg-gray-900 rounded-lg p-1 border border-gray-600 w-full sm:w-auto">
                                                <button
                                                    onClick={() => handleStatusChange(member._id, 'present')}
                                                    className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-all ${attendanceStatus[member._id] === 'present'
                                                        ? 'bg-green-600 text-white shadow-lg'
                                                        : 'text-gray-400 hover:text-white'
                                                        }`}
                                                >
                                                    <Check className="h-4 w-4" /> Present
                                                </button>
                                                <button
                                                    onClick={() => handleStatusChange(member._id, 'absent')}
                                                    className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-all ${attendanceStatus[member._id] === 'absent'
                                                        ? 'bg-red-600 text-white shadow-lg'
                                                        : 'text-gray-400 hover:text-white'
                                                        }`}
                                                >
                                                    <X className="h-4 w-4" /> Absent
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}

                            {enrolledMembers.length > 0 && (
                                <div className="p-6 bg-gray-800 border-t border-gray-700">
                                    <button
                                        onClick={handleSubmit}
                                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2"
                                    >
                                        <CheckSquare className="h-5 w-5" /> Save Attendance
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Attendance;

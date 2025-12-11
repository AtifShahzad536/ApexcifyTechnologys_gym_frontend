import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle, XCircle, ArrowLeft, BarChart2 } from 'lucide-react';
import Card from '../components/ui/Card';

const AdminUserAttendance = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [attendanceData, setAttendanceData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/attendance/user/${id}`, config);
                setAttendanceData(data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching attendance:", error);
                setLoading(false);
            }
        };

        if (user) {
            fetchAttendance();
        }
    }, [id, user]);

    if (loading) return <div className="text-center text-white mt-10">Loading Attendance...</div>;
    if (!attendanceData) return <div className="text-center text-white mt-10">No attendance data found.</div>;

    const { stats, attendance } = attendanceData;

    return (
        <div className="min-h-screen py-10 px-4 max-w-5xl mx-auto">
            <Link to="/admin/users" className="text-gray-400 hover:text-white flex items-center gap-2 mb-6 transition-colors">
                <ArrowLeft className="h-5 w-5" /> Back to Users
            </Link>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-3xl font-display font-bold text-white mb-6 flex items-center gap-3">
                    <BarChart2 className="h-8 w-8 text-blue-500" /> Attendance History
                </h1>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <Card className="bg-gray-800 border-gray-700 text-center">
                        <p className="text-gray-400 text-sm uppercase">Attendance Rate</p>
                        <p className={`text-2xl font-bold ${stats.rate >= 75 ? 'text-green-400' : 'text-yellow-400'}`}>
                            {stats.rate}%
                        </p>
                    </Card>
                    <Card className="bg-gray-800 border-gray-700 text-center">
                        <p className="text-gray-400 text-sm uppercase">Total Classes</p>
                        <p className="text-2xl font-bold text-white">{stats.total}</p>
                    </Card>
                    <Card className="bg-gray-800 border-gray-700 text-center">
                        <p className="text-gray-400 text-sm uppercase">Present</p>
                        <p className="text-2xl font-bold text-green-400">{stats.present}</p>
                    </Card>
                    <Card className="bg-gray-800 border-gray-700 text-center">
                        <p className="text-gray-400 text-sm uppercase">Absent</p>
                        <p className="text-2xl font-bold text-red-400">{stats.absent}</p>
                    </Card>
                </div>

                {/* History List */}
                <Card className="bg-gray-800 border-gray-700">
                    <h2 className="text-xl font-bold text-white mb-4">Recent Activity</h2>
                    <div className="space-y-4">
                        {attendance.length === 0 ? (
                            <p className="text-gray-400">No attendance records found.</p>
                        ) : (
                            attendance.map((record) => (
                                <div key={record._id} className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2 rounded-full ${record.status === 'present' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                            {record.status === 'present' ? <CheckCircle className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                                        </div>
                                        <div>
                                            <h3 className="text-white font-medium">{record.classId?.title || 'Unknown Class'}</h3>
                                            <div className="flex items-center text-sm text-gray-400 gap-2">
                                                <Calendar className="h-3 w-3" />
                                                <span>{new Date(record.date).toLocaleDateString()}</span>
                                                <span>•</span>
                                                <span>{new Date(record.date).toLocaleTimeString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <span className={`text-sm font-bold uppercase ${record.status === 'present' ? 'text-green-400' : 'text-red-400'}`}>
                                        {record.status}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </Card>
            </motion.div>
        </div>
    );
};

export default AdminUserAttendance;

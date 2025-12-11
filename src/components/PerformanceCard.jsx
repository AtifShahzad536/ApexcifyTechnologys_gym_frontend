import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { TrendingUp, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const PerformanceCard = () => {
    const { user } = useContext(AuthContext);
    const [attendanceData, setAttendanceData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/attendance/my`, config);
                setAttendanceData(data);
            } catch (error) {
                console.error('Error fetching attendance:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchAttendance();
    }, [user]);

    if (loading) {
        return (
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
                <div className="animate-pulse">
                    <div className="h-6 bg-gray-700 rounded w-1/3 mb-4"></div>
                    <div className="h-32 bg-gray-700 rounded"></div>
                </div>
            </div>
        );
    }

    if (!attendanceData || attendanceData.stats.total === 0) {
        return (
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-500" /> Performance
                </h2>
                <p className="text-gray-400 text-center py-8">No attendance data yet. Start attending classes!</p>
            </div>
        );
    }

    const { stats, attendance } = attendanceData;

    const pieData = [
        { name: 'Present', value: stats.present, color: '#10b981' },
        { name: 'Absent', value: stats.absent, color: '#ef4444' },
    ];

    return (
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-500" /> Your Performance
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Stats */}
                <div className="space-y-4">
                    <div className="bg-gray-900/50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-400 text-sm">Attendance Rate</span>
                            <span className={`text-2xl font-bold ${stats.rate >= 75 ? 'text-green-500' : stats.rate >= 50 ? 'text-yellow-500' : 'text-red-500'}`}>
                                {stats.rate}%
                            </span>
                        </div>
                        <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full ${stats.rate >= 75 ? 'bg-green-500' : stats.rate >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                style={{ width: `${stats.rate}%` }}
                            ></div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-1">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span className="text-green-500 text-xs font-medium">Present</span>
                            </div>
                            <p className="text-2xl font-bold text-white">{stats.present}</p>
                        </div>
                        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-1">
                                <XCircle className="h-4 w-4 text-red-500" />
                                <span className="text-red-500 text-xs font-medium">Absent</span>
                            </div>
                            <p className="text-2xl font-bold text-white">{stats.absent}</p>
                        </div>
                    </div>
                </div>

                {/* Pie Chart */}
                <div className="flex items-center justify-center">
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                innerRadius={50}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                            />
                            <Legend
                                wrapperStyle={{ color: '#fff' }}
                                iconType="circle"
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Attendance */}
            <div className="mt-6">
                <h3 className="text-sm font-semibold text-gray-400 mb-3 flex items-center gap-2">
                    <Calendar className="h-4 w-4" /> Recent Classes
                </h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                    {attendance.slice(0, 5).map((record, index) => (
                        <div key={index} className="flex items-center justify-between bg-gray-900/30 p-2 rounded">
                            <div>
                                <p className="text-white text-sm font-medium">{record.class?.title || 'Class'}</p>
                                <p className="text-gray-500 text-xs">
                                    {new Date(record.date).toLocaleDateString()}
                                </p>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${record.status === 'present'
                                ? 'bg-green-500/20 text-green-500'
                                : 'bg-red-500/20 text-red-500'
                                }`}>
                                {record.status}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PerformanceCard;

import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Search, Trash2, Shield, User, Award, Check, ClipboardList, Utensils } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminUsers = () => {
    const { user } = useContext(AuthContext);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchUsers();
    }, [user, searchTerm]);

    const fetchUsers = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
                params: { keyword: searchTerm }
            };
            const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/admin/users`, config);
            setUsers(data.users);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching users:", error);
            toast.error("Failed to load users");
            setLoading(false);
        }
    };

    const handleRoleUpdate = async (id, newRole) => {
        if (!window.confirm(`Are you sure you want to change this user's role to ${newRole}?`)) return;

        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            await axios.put(`${import.meta.env.VITE_BACKEND_URL}/api/admin/users/${id}/role`, { role: newRole }, config);
            toast.success(`User role updated to ${newRole}`);
            fetchUsers();
        } catch (error) {
            toast.error("Failed to update user role");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure? This action cannot be undone.")) return;

        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/admin/users/${id}`, config);
            toast.success("User deleted successfully");
            fetchUsers();
        } catch (error) {
            toast.error("Failed to delete user");
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
                >
                    <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
                        <Shield className="h-8 w-8 text-blue-500" /> User Management
                    </h1>

                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search users..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full md:w-64 bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                </motion.div>

                {loading ? (
                    <div className="text-center text-white">Loading...</div>
                ) : (
                    <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden border border-gray-700">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-900/50 border-b border-gray-700">
                                        <th className="p-4 text-gray-400 font-medium uppercase text-xs">User</th>
                                        <th className="p-4 text-gray-400 font-medium uppercase text-xs">Email</th>
                                        <th className="p-4 text-gray-400 font-medium uppercase text-xs">Role</th>
                                        <th className="p-4 text-gray-400 font-medium uppercase text-xs text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-700">
                                    {users.map((u) => (
                                        <tr key={u._id} className="hover:bg-gray-700/30 transition-colors">
                                            <td className="p-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                                                        {u.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <span className="text-white font-medium">{u.name}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 text-gray-300">{u.email}</td>
                                            <td className="p-4">
                                                <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase
                                                    ${u.role === 'admin' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                                                        u.role === 'trainer' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                                                            'bg-green-500/10 text-green-400 border border-green-500/20'}`}>
                                                    {u.role}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right space-x-2">
                                                <div className="flex items-center justify-end gap-2">
                                                    {u.role !== 'admin' && (
                                                        <button
                                                            onClick={() => handleRoleUpdate(u._id, 'admin')}
                                                            title="Promote to Admin"
                                                            className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-red-400 transition-colors"
                                                        >
                                                            <Shield className="h-4 w-4" />
                                                        </button>
                                                    )}
                                                    {u.role !== 'trainer' && (
                                                        <button
                                                            onClick={() => handleRoleUpdate(u._id, 'trainer')}
                                                            title="Promote to Trainer"
                                                            className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-purple-400 transition-colors"
                                                        >
                                                            <Award className="h-4 w-4" />
                                                        </button>
                                                    )}
                                                    {u.role !== 'member' && (
                                                        <button
                                                            onClick={() => handleRoleUpdate(u._id, 'member')}
                                                            title="Demote to Member"
                                                            className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-green-400 transition-colors"
                                                        >
                                                            <User className="h-4 w-4" />
                                                        </button>
                                                    )}

                                                    {/* New Actions */}
                                                    <Link
                                                        to={`/admin/users/${u._id}/attendance`}
                                                        title="View Attendance"
                                                        className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-blue-400 transition-colors"
                                                    >
                                                        <ClipboardList className="h-4 w-4" />
                                                    </Link>
                                                    <Link
                                                        to={`/admin/users/${u._id}/diet`}
                                                        title="Manage Diet Plan"
                                                        className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-orange-400 transition-colors"
                                                    >
                                                        <Utensils className="h-4 w-4" />
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(u._id)}
                                                        title="Delete User"
                                                        className="p-2 bg-red-900/20 hover:bg-red-900/40 rounded-lg text-red-500 transition-colors ml-2"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminUsers;

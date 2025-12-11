import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, ArrowLeft, Plus, Trash2, Calendar } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

const AdminUserDiet = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    // New Plan State
    const [newPlan, setNewPlan] = useState({
        title: '',
        description: '',
        startDate: '',
        endDate: '',
        meals: [] // Simplified for now, could be detailed
    });

    useEffect(() => {
        fetchPlans();
    }, [id, user]);

    const fetchPlans = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/plans/diet/user/${id}`, config);
            setPlans(data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching diet plans:", error);
            toast.error("Failed to fetch diet plans");
            setLoading(false);
        }
    };

    const handleDelete = async (planId) => {
        if (!window.confirm("Delete this diet plan?")) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/plans/diet/${planId}`, config);
            toast.success("Diet plan deleted");
            fetchPlans();
        } catch (error) {
            toast.error("Failed to delete plan");
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/plans/diet`, {
                ...newPlan,
                memberId: id,
                meals: [{ name: "General Plan", items: [], calories: 0 }] // Default dummy meal structure if not detailed
            }, config);
            toast.success("Diet plan assigned");
            setShowForm(false);
            setNewPlan({ title: '', description: '', startDate: '', endDate: '', meals: [] });
            fetchPlans();
        } catch (error) {
            console.error(error);
            toast.error("Failed to create plan");
        }
    };

    if (loading) return <div className="text-center text-white mt-10">Loading plans...</div>;

    return (
        <div className="min-h-screen py-10 px-4 max-w-5xl mx-auto">
            <Link to="/admin/users" className="text-gray-400 hover:text-white flex items-center gap-2 mb-6 transition-colors">
                <ArrowLeft className="h-5 w-5" /> Back to Users
            </Link>

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
                    <Utensils className="h-8 w-8 text-orange-500" /> Manage Diet Plans
                </h1>
                <Button onClick={() => setShowForm(!showForm)} className="bg-orange-600 hover:bg-orange-500 text-white">
                    <Plus className="h-5 w-5 mr-2" /> Assign New Plan
                </Button>
            </div>

            <AnimatePresence>
                {showForm && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-8 overflow-hidden"
                    >
                        <Card className="border-orange-500/30">
                            <h2 className="text-xl font-bold text-white mb-4">New Diet Plan Details</h2>
                            <form onSubmit={handleCreate} className="space-y-4">
                                <div>
                                    <label className="text-gray-400 text-sm">Title</label>
                                    <input
                                        type="text"
                                        className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white"
                                        value={newPlan.title}
                                        onChange={e => setNewPlan({ ...newPlan, title: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="text-gray-400 text-sm">Description/Notes</label>
                                    <textarea
                                        className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white h-24"
                                        value={newPlan.description}
                                        onChange={e => setNewPlan({ ...newPlan, description: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-gray-400 text-sm">Start Date</label>
                                        <input
                                            type="date"
                                            className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white scheme-dark"
                                            value={newPlan.startDate}
                                            onChange={e => setNewPlan({ ...newPlan, startDate: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="text-gray-400 text-sm">End Date</label>
                                        <input
                                            type="date"
                                            className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white scheme-dark"
                                            value={newPlan.endDate}
                                            onChange={e => setNewPlan({ ...newPlan, endDate: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-500">Save Plan</Button>
                            </form>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="space-y-4">
                {plans.length === 0 ? (
                    <p className="text-gray-400 text-center py-10">No active diet plans for this user.</p>
                ) : (
                    plans.map(plan => (
                        <Card key={plan._id} className="border-gray-700 bg-gray-800">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">{plan.title}</h3>
                                    <p className="text-gray-400 mb-4">{plan.description}</p>
                                    <div className="flex items-center gap-4 text-sm text-gray-500">
                                        <div className="flex items-center">
                                            <Calendar className="h-4 w-4 mr-1" />
                                            {new Date(plan.startDate).toLocaleDateString()} - {new Date(plan.endDate).toLocaleDateString()}
                                        </div>
                                        <span>Assigned by: {plan.trainer?.name || 'Admin'}</span>
                                    </div>
                                </div>
                                <Button
                                    onClick={() => handleDelete(plan._id)}
                                    variant="danger"
                                    size="sm"
                                    className="bg-red-900/20 text-red-400 hover:bg-red-900/40"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
};

export default AdminUserDiet;

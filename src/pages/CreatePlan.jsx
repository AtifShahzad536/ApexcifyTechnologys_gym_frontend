import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, Plus, Trash2, Save, Dumbbell, Utensils, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

const CreatePlan = () => {
    const { user } = useContext(AuthContext);
    const [members, setMembers] = useState([]);
    const [planType, setPlanType] = useState('workout');
    const [formData, setFormData] = useState({
        memberId: '',
        title: '',
        description: '',
        startDate: '',
        endDate: '',
    });
    const [items, setItems] = useState([]);

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` },
                };
                const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users/members`, config);
                setMembers(data);
            } catch (error) {
                console.error('Error fetching members:', error);
                toast.error('Failed to load members');
            }
        };
        fetchMembers();
    }, [user]);

    const handleAddItem = () => {
        if (planType === 'workout') {
            setItems([...items, { name: '', sets: '', reps: '', notes: '' }]);
        } else {
            setItems([...items, { name: '', quantity: '', calories: '', protein: '', carbs: '', fats: '' }]);
        }
    };

    const handleItemChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const handleRemoveItem = (index) => {
        const newItems = items.filter((_, i) => i !== index);
        setItems(newItems);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };

            const payload = {
                ...formData,
                member: formData.memberId,
                trainer: user._id,
                [planType === 'workout' ? 'exercises' : 'meals']: items,
            };

            await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/plans/${planType}`, payload, config);
            toast.success(`${planType.charAt(0).toUpperCase() + planType.slice(1)} plan created successfully!`);

            setFormData({
                memberId: '',
                title: '',
                description: '',
                startDate: '',
                endDate: '',
            });
            setItems([]);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error creating plan');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl font-bold text-white mb-8 flex items-center gap-3"
                >
                    <ClipboardList className="h-8 w-8 text-blue-500" /> Create New Plan
                </motion.h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Settings Panel */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-1 space-y-6"
                    >
                        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
                            <h2 className="text-xl font-bold text-white mb-4">Plan Settings</h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-gray-400 mb-2 text-sm">Plan Type</label>
                                    <div className="grid grid-cols-2 gap-2 bg-gray-900 p-1 rounded-lg border border-gray-700">
                                        <button
                                            onClick={() => { setPlanType('workout'); setItems([]); }}
                                            className={`flex items-center justify-center gap-2 py-2 rounded-md transition-all ${planType === 'workout' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white'
                                                }`}
                                        >
                                            <Dumbbell className="h-4 w-4" /> Workout
                                        </button>
                                        <button
                                            onClick={() => { setPlanType('diet'); setItems([]); }}
                                            className={`flex items-center justify-center gap-2 py-2 rounded-md transition-all ${planType === 'diet' ? 'bg-green-600 text-white shadow' : 'text-gray-400 hover:text-white'
                                                }`}
                                        >
                                            <Utensils className="h-4 w-4" /> Diet
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-gray-400 mb-2 text-sm">Assign To</label>
                                    <select
                                        className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        value={formData.memberId}
                                        onChange={(e) => setFormData({ ...formData, memberId: e.target.value })}
                                    >
                                        <option value="">Select Member</option>
                                        {members.map((m) => (
                                            <option key={m._id} value={m._id}>{m.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-gray-400 mb-2 text-sm">Duration</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="relative">
                                            <Calendar className="absolute left-2 top-3 h-4 w-4 text-gray-500" />
                                            <input
                                                type="date"
                                                className="w-full bg-gray-900 border border-gray-600 rounded-lg pl-8 pr-2 py-2 text-white text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                value={formData.startDate}
                                                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                            />
                                        </div>
                                        <div className="relative">
                                            <Calendar className="absolute left-2 top-3 h-4 w-4 text-gray-500" />
                                            <input
                                                type="date"
                                                className="w-full bg-gray-900 border border-gray-600 rounded-lg pl-8 pr-2 py-2 text-white text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                value={formData.endDate}
                                                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content Panel */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-2"
                    >
                        <form onSubmit={handleSubmit} className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg">
                            <div className="mb-6 space-y-4">
                                <input
                                    type="text"
                                    placeholder="Plan Title (e.g., 'Weight Loss Phase 1')"
                                    className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white text-lg font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                />
                                <textarea
                                    placeholder="Description and instructions..."
                                    className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none h-24 resize-none"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="mb-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                        {planType === 'workout' ? <Dumbbell className="h-5 w-5" /> : <Utensils className="h-5 w-5" />}
                                        {planType === 'workout' ? 'Exercises' : 'Meals'}
                                    </h3>
                                    <button
                                        type="button"
                                        onClick={handleAddItem}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1 transition-colors"
                                    >
                                        <Plus className="h-4 w-4" /> Add Item
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    <AnimatePresence>
                                        {items.map((item, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 relative group"
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveItem(index)}
                                                    className="absolute top-2 right-2 text-gray-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>

                                                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                                                    <div className="md:col-span-4">
                                                        <input
                                                            type="text"
                                                            placeholder="Name"
                                                            className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:border-blue-500"
                                                            value={item.name}
                                                            onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                                                            required
                                                        />
                                                    </div>

                                                    {planType === 'workout' ? (
                                                        <>
                                                            <div className="md:col-span-2">
                                                                <input type="number" placeholder="Sets" className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:border-blue-500" value={item.sets} onChange={(e) => handleItemChange(index, 'sets', e.target.value)} required />
                                                            </div>
                                                            <div className="md:col-span-2">
                                                                <input type="number" placeholder="Reps" className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:border-blue-500" value={item.reps} onChange={(e) => handleItemChange(index, 'reps', e.target.value)} required />
                                                            </div>
                                                            <div className="md:col-span-4">
                                                                <input type="text" placeholder="Notes" className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:border-blue-500" value={item.notes} onChange={(e) => handleItemChange(index, 'notes', e.target.value)} />
                                                            </div>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <div className="md:col-span-2">
                                                                <input type="text" placeholder="Qty" className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:border-blue-500" value={item.quantity} onChange={(e) => handleItemChange(index, 'quantity', e.target.value)} required />
                                                            </div>
                                                            <div className="md:col-span-2">
                                                                <input type="number" placeholder="Kcal" className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:border-blue-500" value={item.calories} onChange={(e) => handleItemChange(index, 'calories', e.target.value)} required />
                                                            </div>
                                                            <div className="md:col-span-4 grid grid-cols-3 gap-1">
                                                                <input type="number" placeholder="P" className="bg-gray-800 border border-gray-600 rounded px-1 py-1.5 text-white text-sm text-center focus:outline-none focus:border-blue-500" value={item.protein} onChange={(e) => handleItemChange(index, 'protein', e.target.value)} />
                                                                <input type="number" placeholder="C" className="bg-gray-800 border border-gray-600 rounded px-1 py-1.5 text-white text-sm text-center focus:outline-none focus:border-blue-500" value={item.carbs} onChange={(e) => handleItemChange(index, 'carbs', e.target.value)} />
                                                                <input type="number" placeholder="F" className="bg-gray-800 border border-gray-600 rounded px-1 py-1.5 text-white text-sm text-center focus:outline-none focus:border-blue-500" value={item.fats} onChange={(e) => handleItemChange(index, 'fats', e.target.value)} />
                                                            </div>
                                                        </>
                                                    )}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>

                                    {items.length === 0 && (
                                        <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-700 rounded-lg">
                                            <p>No items added yet. Click "Add Item" to start.</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
                            >
                                <Save className="h-5 w-5" /> Save Plan
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default CreatePlan;

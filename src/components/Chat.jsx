import { useState, useEffect, useContext, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Minimize2 } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import AuthContext from '../context/AuthContext';
import axios from 'axios';

const Chat = ({ partner, onClose }) => {
    const { user } = useContext(AuthContext);
    const { messages, sendMessage, markAsRead, setMessages } = useChat();
    const [input, setInput] = useState('');
    const [isMinimized, setIsMinimized] = useState(false);
    const messagesEndRef = useRef(null);

    // Provide fallback if partner is undefined (shouldn't happen if used correctly)
    if (!partner) return null;

    const conversationId = [user._id, partner._id].sort().join('_');
    const conversationMessages = messages[conversationId] || [];

    useEffect(() => {
        // Fetch conversation history
        const fetchHistory = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                const { data } = await axios.get(
                    `${import.meta.env.VITE_BACKEND_URL}/api/messages/conversation/${partner._id}`,
                    config
                );
                setMessages(prev => ({
                    ...prev,
                    [conversationId]: data
                }));
            } catch (error) {
                console.error('Error fetching messages:', error);
            }
        };

        fetchHistory();
        markAsRead(conversationId);
    }, [partner._id]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [conversationMessages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (input.trim()) {
            sendMessage(partner._id, input.trim());
            setInput('');
        }
    };

    if (isMinimized) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="fixed bottom-4 right-4 bg-gray-800 rounded-lg shadow-xl border border-gray-700 p-4 cursor-pointer hover:bg-gray-750 transition-colors"
                onClick={() => setIsMinimized(false)}
            >
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                        {(partner.name || '?').charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p className="text-white font-medium">{partner.name || 'User'}</p>
                        <p className="text-gray-400 text-xs">Click to expand</p>
                    </div>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-4 right-4 w-[90vw] sm:w-80 h-[500px] bg-gray-900 rounded-2xl shadow-2xl border border-gray-700 flex flex-col overflow-hidden z-50 font-sans"
        >
            {/* Header */}
            <div className="bg-gray-800 p-3 border-b border-gray-700 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                        {(partner.name || '?').charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p className="text-white text-sm font-semibold leading-tight">{partner.name || 'User'}</p>
                        <p className="text-blue-400 text-[10px] uppercase tracking-wider font-medium">{partner.role || 'Chat'}</p>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-white hover:bg-gray-700/50 p-1.5 rounded-lg transition-colors"
                >
                    <X className="h-4 w-4" />
                </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-900">
                {conversationMessages.length === 0 ? (
                    <div className="text-center text-gray-500 mt-8">
                        <p>No messages yet. Start the conversation!</p>
                    </div>
                ) : (
                    conversationMessages.map((msg, index) => {
                        const isMe = msg.sender._id === user._id || msg.sender === user._id;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[70%] px-4 py-2 rounded-lg ${isMe
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-700 text-gray-100'
                                        }`}
                                >
                                    <p className="text-sm">{msg.content}</p>
                                    <p className={`text-xs mt-1 ${isMe ? 'text-blue-200' : 'text-gray-400'}`}>
                                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 bg-gray-800 border-t border-gray-700">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors"
                    >
                        <Send className="h-5 w-5" />
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

export default Chat;

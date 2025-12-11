import { useState, useEffect, useContext, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { Send, Search, MoreVertical, ArrowLeft, Clock } from 'lucide-react';
import AuthContext from '../context/AuthContext';
import { useChat } from '../context/ChatContext';

const Messages = () => {
    const { user } = useContext(AuthContext);
    const { messages, sendMessage, markAsRead, setMessages } = useChat();
    const location = useLocation();

    // State
    const [conversations, setConversations] = useState([]);
    const [activeChat, setActiveChat] = useState(null);
    const [input, setInput] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const messagesEndRef = useRef(null);

    // Handle mobile view - if activeChat is set, we hide the sidebar on mobile
    const isMobileChatOpen = !!activeChat;

    // Load initial conversation from navigation state if present
    useEffect(() => {
        if (location.state?.partner) {
            setActiveChat(location.state.partner);
        }
    }, [location.state]);

    // Fetch conversation list
    useEffect(() => {
        const fetchConversations = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/messages/conversations`, config);
                setConversations(data);
            } catch (error) {
                console.error('Error fetching conversations:', error);
            }
        };

        if (user) fetchConversations();
    }, [user, messages]); // Refresh when new messages arrive

    // Initialize/Fetch active chat history
    useEffect(() => {
        if (!activeChat) return;

        const conversationId = [user._id, activeChat._id].sort().join('_');

        const fetchHistory = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                // Only fetch if we don't have it or want to refresh (basic optimization)
                const { data } = await axios.get(
                    `${import.meta.env.VITE_BACKEND_URL}/api/messages/conversation/${activeChat._id}`,
                    config
                );

                setMessages(prev => ({
                    ...prev,
                    [conversationId]: data
                }));

                markAsRead(conversationId);
            } catch (error) {
                console.error('Error fetching active chat:', error);
            }
        };

        fetchHistory();
    }, [activeChat, user._id]);

    // Scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [activeChat, messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (input.trim() && activeChat) {
            sendMessage(activeChat._id, input.trim());
            setInput('');
        }
    };

    const getPartner = (conv) => {
        const sender = conv.lastMessage.sender;
        const receiver = conv.lastMessage.receiver;
        if (!sender || !receiver) return { name: 'Unknown', _id: 'unknown' };
        return sender._id === user._id ? receiver : sender;
    };

    // Filter conversations
    const filteredConversations = conversations.filter(conv => {
        const partner = getPartner(conv);
        return partner.name.toLowerCase().includes(searchTerm.toLowerCase());
    });

    const conversationId = activeChat ? [user._id, activeChat._id].sort().join('_') : null;
    const currentMessages = conversationId ? (messages[conversationId] || []) : [];

    return (
        <div className="flex h-[calc(100vh-5rem)] bg-gray-900 overflow-hidden">
            {/* Sidebar - Conversation List */}
            <div className={`${isMobileChatOpen ? 'hidden md:flex' : 'flex'} w-full md:w-96 flex-col border-r border-gray-700 bg-gray-800`}>
                {/* Search Header */}
                <div className="p-4 border-b border-gray-700">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search chats..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-gray-700 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                    </div>
                </div>

                {/* Conversation List */}
                <div className="flex-1 overflow-y-auto">
                    {filteredConversations.map((conv) => {
                        const sender = conv.lastMessage.sender;
                        const receiver = conv.lastMessage.receiver;

                        // Robustly identify partner, handling missing/deleted users
                        let partner;
                        if (!sender || !receiver) {
                            partner = { _id: 'unknown', name: 'Unknown User', email: '' }; // Fallback
                        } else {
                            partner = sender._id === user._id ? receiver : sender;
                        }

                        // Special case: If we have an active chat partner in state but they are 'unknown' here
                        // (e.g. looking at a chat with someone whose user doc is missing), we keep 'unknown'.

                        const isSelected = activeChat?._id === partner._id;

                        return (
                            <div
                                key={conv._id}
                                onClick={() => setActiveChat(partner)}
                                className={`p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-700/50 transition-colors border-b border-gray-700/50 ${isSelected ? 'bg-gray-700' : ''}`}
                            >
                                <div className="relative">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                                        {(partner.name || '?').charAt(0).toUpperCase()}
                                    </div>
                                    {conv.unreadCount > 0 && (
                                        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-gray-800 flex items-center justify-center text-xs font-bold text-white">
                                            {conv.unreadCount}
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="text-white font-semibold truncate">{partner.name}</h3>
                                        <span className="text-xs text-gray-400">
                                            {new Date(conv.lastMessage.createdAt).toLocaleDateString(undefined, { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                    <p className={`text-sm truncate ${conv.unreadCount > 0 ? 'text-white font-medium' : 'text-gray-400'}`}>
                                        {sender && sender._id === user._id && 'You: '}
                                        {conv.lastMessage.content}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className={`${!isMobileChatOpen ? 'hidden md:flex' : 'flex'} flex-1 flex-col bg-gray-900 relative`}>
                {!activeChat ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                        <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-4">
                            <Send className="w-10 h-10 text-gray-600" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-400 mb-2">Your Messages</h2>
                        <p>Select a chat to start messaging</p>
                    </div>
                ) : (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 bg-gray-800 border-b border-gray-700 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setActiveChat(null)}
                                    className="md:hidden text-gray-400 hover:text-white"
                                >
                                    <ArrowLeft className="w-6 h-6" />
                                </button>
                                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center text-white font-bold">
                                    {(activeChat.name || '?').charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h2 className="text-white font-bold">{activeChat.name}</h2>
                                    <p className="text-xs text-blue-400 capitalize">{activeChat.role}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-gray-400">
                                <MoreVertical className="w-5 h-5 cursor-pointer hover:text-white" />
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-900 custom-scrollbar">
                            {currentMessages.map((msg, index) => {
                                const isMe = msg.sender._id === user._id;
                                return (
                                    <div
                                        key={index}
                                        className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div
                                            className={`max-w-[70%] rounded-2xl px-4 py-3 ${isMe
                                                ? 'bg-blue-600 text-white rounded-tr-none'
                                                : 'bg-gray-800 text-white rounded-tl-none'
                                                }`}
                                        >
                                            <p>{msg.content}</p>
                                            <p className={`text-[10px] mt-1 text-right ${isMe ? 'text-blue-200' : 'text-gray-400'}`}>
                                                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-gray-800 border-t border-gray-700">
                            <form onSubmit={handleSend} className="flex gap-4">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Type a message..."
                                    className="flex-1 bg-gray-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <button
                                    type="submit"
                                    className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition-colors shadow-lg shadow-blue-600/20"
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            </form>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Messages;

import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import AuthContext from './AuthContext';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const { user } = useContext(AuthContext);
    const [socket, setSocket] = useState(null);
    const [messages, setMessages] = useState({});
    const [unreadCounts, setUnreadCounts] = useState({});
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        if (user) {
            // Connect to Socket.IO server
            const newSocket = io(import.meta.env.VITE_BACKEND_URL);

            newSocket.on('connect', () => {
                console.log('Connected to chat server');
                setIsConnected(true);
                newSocket.emit('join', user._id);
            });

            newSocket.on('disconnect', () => {
                console.log('Disconnected from chat server');
                setIsConnected(false);
            });

            newSocket.on('receiveMessage', (message) => {
                const conversationId = message.conversationId;
                setMessages(prev => ({
                    ...prev,
                    [conversationId]: [...(prev[conversationId] || []), message]
                }));

                // Increment unread count
                setUnreadCounts(prev => ({
                    ...prev,
                    [conversationId]: (prev[conversationId] || 0) + 1
                }));
            });

            newSocket.on('messageSent', (message) => {
                const conversationId = message.conversationId;
                setMessages(prev => ({
                    ...prev,
                    [conversationId]: [...(prev[conversationId] || []), message]
                }));
            });

            setSocket(newSocket);

            return () => {
                newSocket.close();
            };
        }
    }, [user]);

    const sendMessage = (receiverId, content) => {
        if (socket && user) {
            socket.emit('sendMessage', {
                senderId: user._id,
                receiverId,
                content
            });
        }
    };

    const markAsRead = (conversationId) => {
        setUnreadCounts(prev => ({
            ...prev,
            [conversationId]: 0
        }));
    };

    const value = {
        socket,
        messages,
        unreadCounts,
        isConnected,
        sendMessage,
        markAsRead,
        setMessages,
    };

    return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChat = () => {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChat must be used within ChatProvider');
    }
    return context;
};

export default ChatContext;

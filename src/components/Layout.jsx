import { Toaster } from 'react-hot-toast';
import Navbar from './Navbar';
import Footer from './Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const location = useLocation();

    return (
        <div className="min-h-screen bg-navy-base text-white font-sans selection:bg-blue-500 selection:text-white flex flex-col relative overflow-hidden">
            {/* Global Animated Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-navy-base via-navy-card to-navy-base"></div>
                <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-gradient-ocean rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
                <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-gradient-luxury rounded-full mix-blend-multiply filter blur-3xl opacity-20" style={{ animation: 'float 10s ease-in-out infinite 2s' }}></div>
            </div>

            <Toaster
                position="top-center"
                toastOptions={{
                    style: {
                        background: '#1f2937',
                        color: '#fff',
                        border: '1px solid #374151',
                    },
                    success: {
                        iconTheme: {
                            primary: '#10b981',
                            secondary: '#fff',
                        },
                    },
                    error: {
                        iconTheme: {
                            primary: '#ef4444',
                            secondary: '#fff',
                        },
                    },
                }}
            />
            {/* Content Wrapper */}
            <div className="relative z-10 flex flex-col min-h-screen">
                <Navbar />
                <AnimatePresence mode="wait">
                    <motion.main
                        key={location.pathname}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="w-full flex-grow"
                    >
                        {children}
                    </motion.main>
                </AnimatePresence>
                <Footer />
            </div>
        </div>
    );
};

export default Layout;

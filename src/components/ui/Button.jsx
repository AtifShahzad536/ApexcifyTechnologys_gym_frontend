import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    loading = false,
    icon: Icon,
    className = '',
    ...props
}) => {
    const baseStyles = 'font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-gradient-ocean text-white glow-blue hover:glow-purple',
        secondary: 'glass-strong text-white hover:bg-opacity-90',
        outline: 'border-2 border-primary-600 text-primary-400 hover:bg-primary-600/10',
        gold: 'bg-gradient-premium text-white glow-gold',
        success: 'bg-gradient-success text-white glow-cyan',
        ghost: 'text-gray-300 hover:bg-white/5',
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3',
        lg: 'px-8 py-4 text-lg',
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={loading}
            {...props}
        >
            {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
            ) : Icon ? (
                <Icon className="h-5 w-5" />
            ) : null}
            {children}
        </motion.button>
    );
};

export default Button;

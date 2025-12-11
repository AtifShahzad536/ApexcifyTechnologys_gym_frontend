import { motion } from 'framer-motion';

const Card = ({
    children,
    variant = 'default',
    hover = true,
    className = '',
    ...props
}) => {
    const variants = {
        default: 'glass-card',
        strong: 'glass-strong',
        light: 'glass-light',
    };

    const hoverClass = hover ? 'hover-lift' : '';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`${variants[variant]} ${hoverClass} rounded-2xl p-6 ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;

import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: 'spring',
            stiffness: 100,
            damping: 20,
        },
    },
};

const CollaborationsSection = ({ collaboration }) => {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-white px-4 flex flex-col items-center py-12"
        >
            <motion.h2
                className="text-2xl md:text-3xl font-semibold text-center mb-2 md:mb-12 font-josefin"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                viewport={{ once: true }}
            >
                COLLABORATIONS
            </motion.h2>

            <motion.div
                variants={containerVariants}
                className="grid grid-cols-2 md:grid-cols-4 max-w-7xl w-full"
            >
                {collaboration.map((item, index) => (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        className="p-8 h-full flex flex-col justify-between border"
                    >
                        {item.image ? (
                            <img
                                src={item.image}
                                alt={`Collaboration ${index + 1}`}
                                className="w-full object-cover mb-3 rounded h-[200px]"
                            />
                        ) : item.text ? (
                            <p className="text-sm leading-snug flex items-center justify-center h-full text-center">
                                {item.text}
                            </p>
                        ) : null}
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
};

export default CollaborationsSection;

import { motion } from "framer-motion";

export function StaggerContainer({
    children,
    delayChildren = 0,
    amount = 0.1,
}) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount }}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: 0.2,
                        delayChildren,
                    },
                },
            }}
        >
            {children}
        </motion.div>
    );
}

export function StaggerItem({ children, className = "", direction = "up" }) {
    return (
        <motion.div
            className={className}
            variants={{
                hidden: {
                    opacity: 0,
                    x:
                        direction === "left"
                            ? -50
                            : direction === "right"
                                ? 50
                                : 0,
                    y: direction === "up" ? 40 : 0,
                },
                visible: {
                    opacity: 1,
                    x: 0,
                    y: 0,
                },
            }}
            transition={{
                duration: 0.6,
                ease: "easeOut",
            }}
        >
            {children}
        </motion.div>
    );
}
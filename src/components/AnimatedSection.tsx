import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

interface AnimatedSectionProps {
    children: ReactNode
    id: string
}

export default function AnimatedSection({
    children,
    id,
}: AnimatedSectionProps) {
    const reduceMotion = useReducedMotion()

    return (
    <motion.section
        id={id}
        initial={reduceMotion ? false : { opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
        duration: reduceMotion ? 0 : 0.8,
        ease: 'easeOut',
        }}
        className="min-h-screen flex flex-col justify-center px-6 py-20"
    >
        {children}
    </motion.section>
    )
}
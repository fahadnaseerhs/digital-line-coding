import { motion } from 'framer-motion'

// Stagger container — wraps a page's children
export const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

// Each direct child of PageWrapper gets this
export const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function PageWrapper({ children }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.div>
  )
}

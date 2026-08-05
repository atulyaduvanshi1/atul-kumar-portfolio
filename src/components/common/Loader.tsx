import { AnimatePresence, motion } from 'framer-motion'

export function Loader({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative h-12 w-12">
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-border"
                aria-hidden="true"
              />
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-accent border-t-transparent"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                aria-hidden="true"
              />
            </div>
            <span className="text-sm font-medium tracking-wide text-muted-foreground">
              Loading portfolio…
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

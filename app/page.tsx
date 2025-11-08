'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import DynamicGrid from '@/components/DynamicGrid';

export default function Home() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <DynamicGrid />
      <Navbar />

      <main className="relative z-10 pt-32 pb-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center min-h-[80vh]">
            {/* Left: Geometric element */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <svg
                viewBox="0 0 400 400"
                className="w-full h-auto"
                style={{ filter: 'drop-shadow(0 0 20px rgba(185, 138, 255, 0.3))' }}
              >
                {/* Orbital circles */}
                <circle
                  cx="200"
                  cy="200"
                  r="150"
                  fill="none"
                  stroke="rgba(185, 138, 255, 0.2)"
                  strokeWidth="1"
                  className="animate-pulse-dot"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="100"
                  fill="none"
                  stroke="rgba(185, 138, 255, 0.3)"
                  strokeWidth="1"
                  className="animate-pulse-dot"
                  style={{ animationDelay: '0.5s' }}
                />
                <circle
                  cx="200"
                  cy="200"
                  r="50"
                  fill="none"
                  stroke="rgba(185, 138, 255, 0.4)"
                  strokeWidth="1"
                  className="animate-pulse-dot"
                  style={{ animationDelay: '1s' }}
                />
                {/* Center point */}
                <circle
                  cx="200"
                  cy="200"
                  r="3"
                  fill="#B98AFF"
                  className="animate-breathe"
                />
                {/* Connecting lines */}
                <line
                  x1="200"
                  y1="50"
                  x2="200"
                  y2="350"
                  stroke="rgba(185, 138, 255, 0.2)"
                  strokeWidth="0.5"
                />
                <line
                  x1="50"
                  y1="200"
                  x2="350"
                  y2="200"
                  stroke="rgba(185, 138, 255, 0.2)"
                  strokeWidth="0.5"
                />
                {/* Diagonal lines */}
                <line
                  x1="100"
                  y1="100"
                  x2="300"
                  y2="300"
                  stroke="rgba(185, 138, 255, 0.15)"
                  strokeWidth="0.5"
                />
                <line
                  x1="300"
                  y1="100"
                  x2="100"
                  y2="300"
                  stroke="rgba(185, 138, 255, 0.15)"
                  strokeWidth="0.5"
                />
              </svg>
            </motion.div>

            {/* Right: Text content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
            >
              <div className="space-y-4">
                <motion.h1
                  className="font-mono text-5xl md:text-7xl font-bold text-white uppercase tracking-wider leading-tight"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.4 }}
                >
                  OWN THE
                  <br />
                  <span className="text-horizon-accent animate-breathe">HORIZON</span>
                </motion.h1>

                <motion.div
                  className="font-mono text-2xl md:text-3xl text-horizon-secondary uppercase tracking-widest"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.6 }}
                >
                  TOKENIZED CULTURE.
                  <br />
                  INFINITE PERSPECTIVE.
                </motion.div>
              </div>

              {/* Divider lines */}
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                <div className="h-px bg-horizon-accent/30" />
                <p className="font-mono text-sm text-horizon-secondary leading-relaxed max-w-md">
                  A technical archive of humanity, encoded in blockchain.
                  <br />
                  Every artifact, every moment, every cultural shift becomes
                  <br />
                  a fragment of the eternal horizon.
                </p>
                <div className="h-px bg-horizon-accent/30" />
              </motion.div>

              {/* Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1 }}
              >
                <Link
                  href="/vaults"
                  className="btn-primary inline-block text-center"
                >
                  ENTER THE VAULTS
                </Link>
                <a
                  href="https://jup.ag/swap/SOL-HZN402"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-block text-center"
                >
                  BUY $HZN402
                </a>
                <Link
                  href="/dashboard"
                  className="btn-primary inline-block text-center"
                >
                  WHITEPAPER
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Metrics section */}
          <motion.div
            className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-horizon-accent/20 pt-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            {[
              { label: 'TOKENIZED ARTIFACTS', value: '1,247' },
              { label: 'TRADING VOLUME', value: '$2.4M' },
              { label: 'ACTIVE COLLECTORS', value: '892' },
            ].map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="font-mono text-xs text-horizon-secondary uppercase tracking-widest">
                  {metric.label}
                </div>
                <div className="font-mono text-4xl font-bold text-white">
                  {metric.value}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </main>

      {/* Scanline overlay */}
      <div className="fixed inset-0 pointer-events-none z-20 scanline" />
    </div>
  );
}

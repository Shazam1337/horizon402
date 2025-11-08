'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import DynamicGrid from '@/components/DynamicGrid';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const mockChartData = [
  { date: 'JAN', value: 100 },
  { date: 'FEB', value: 120 },
  { date: 'MAR', value: 115 },
  { date: 'APR', value: 140 },
  { date: 'MAY', value: 160 },
  { date: 'JUN', value: 180 },
];

export default function VaultDetailPage() {
  const params = useParams();
  const { connected } = useWallet();
  const { setVisible } = useWalletModal();
  const [showBuyModal, setShowBuyModal] = useState(false);

  const vault = {
    id: params.id,
    name: 'VHS DREAMS',
    era: '1980s-1990s',
    description: 'A curated collection of rare VHS tapes and analog memories from the golden age of home video.',
    roi: 24.5,
    volume: '450K',
    owners: 127,
    assets: 89,
    pricePerFraction: 0.25,
    totalSupply: 10000,
    stakingApr: 12.5,
  };

  const handleBuyFraction = () => {
    if (!connected) {
      setVisible(true);
      return;
    }
    setShowBuyModal(true);
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <DynamicGrid />
      <Navbar />

      <main className="relative z-10 pt-32 pb-20 px-8">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/vaults"
            className="inline-flex items-center gap-2 text-horizon-secondary hover:text-white mb-8 transition-colors font-mono text-xs uppercase tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" />
            BACK TO VAULTS
          </Link>

          <div className="grid md:grid-cols-2 gap-16 mb-16">
            {/* Left: Schematic image */}
            <motion.div
              className="relative border border-horizon-accent/20 p-8 bg-black/50"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <svg viewBox="0 0 400 400" className="w-full h-auto">
                {/* Grid pattern */}
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(185, 138, 255, 0.1)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                
                {/* Geometric shape representing the collection */}
                <rect x="100" y="100" width="200" height="200" fill="none" stroke="rgba(185, 138, 255, 0.3)" strokeWidth="2" />
                <circle cx="200" cy="200" r="80" fill="none" stroke="rgba(185, 138, 255, 0.2)" strokeWidth="1" />
                <line x1="200" y1="100" x2="200" y2="300" stroke="rgba(185, 138, 255, 0.2)" strokeWidth="1" />
                <line x1="100" y1="200" x2="300" y2="200" stroke="rgba(185, 138, 255, 0.2)" strokeWidth="1" />
                
                {/* Points */}
                {[120, 200, 280].map((x) =>
                  [120, 200, 280].map((y) => (
                    <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="#B98AFF" className="animate-pulse-dot" />
                  ))
                )}
              </svg>
            </motion.div>

            {/* Right: Data table */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div>
                <h1 className="font-mono text-5xl font-bold text-white uppercase tracking-wider mb-2">
                  {vault.name}
                </h1>
                <p className="font-mono text-xs text-horizon-secondary uppercase tracking-widest mb-6">
                  {vault.era}
                </p>
                <div className="h-px bg-horizon-accent/30 mb-4" />
                <p className="font-mono text-sm text-horizon-secondary leading-relaxed">
                  {vault.description}
                </p>
              </div>

              {/* Data table */}
              <div className="border border-horizon-accent/20 p-8 bg-black/50 space-y-4">
                <div className="data-row">
                  <span className="data-label">PRICE</span>
                  <span className="data-value">${vault.pricePerFraction}</span>
                </div>
                <div className="data-row">
                  <span className="data-label">ROI</span>
                  <span className="data-value text-horizon-accent">+{vault.roi}%</span>
                </div>
                <div className="data-row">
                  <span className="data-label">OWNERS</span>
                  <span className="data-value">{vault.owners}</span>
                </div>
                <div className="data-row">
                  <span className="data-label">SUPPLY</span>
                  <span className="data-value">{vault.totalSupply.toLocaleString()} FRACTIONS</span>
                </div>
                <div className="data-row">
                  <span className="data-label">VOLUME</span>
                  <span className="data-value">${vault.volume}</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleBuyFraction}
                  className="btn-primary flex-1"
                >
                  BUY FRACTION
                </button>
                <button
                  onClick={() => setShowBuyModal(true)}
                  className="btn-primary flex-1"
                >
                  STAKE TOKENS
                </button>
              </div>
            </motion.div>
          </div>

          {/* Chart */}
          <div className="mb-16 border border-horizon-accent/20 p-8 bg-black/50">
            <h3 className="font-mono text-xl font-bold text-white uppercase tracking-wider mb-6">
              COLLECTION VALUE
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockChartData}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#B98AFF"
                  strokeWidth={2}
                  dot={false}
                />
                <XAxis
                  dataKey="date"
                  stroke="#B3B3B3"
                  strokeWidth={0.5}
                  tick={{ fill: '#B3B3B3', fontFamily: 'IBM Plex Mono', fontSize: 12 }}
                />
                <YAxis
                  stroke="#B3B3B3"
                  strokeWidth={0.5}
                  tick={{ fill: '#B3B3B3', fontFamily: 'IBM Plex Mono', fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#000000',
                    border: '1px solid rgba(185, 138, 255, 0.3)',
                    borderRadius: 0,
                    fontFamily: 'IBM Plex Mono',
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Timeline */}
          <div className="mb-16">
            <h3 className="font-mono text-xl font-bold text-white uppercase tracking-wider mb-8">
              TIMELINE
            </h3>
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-horizon-accent/30" />
              <div className="space-y-8">
                {[
                  { year: '1987', event: 'ORIGINAL CREATION' },
                  { year: '2020', event: 'ACQUIRED BY COLLECTOR' },
                  { year: '2023', event: 'TOKENIZED ON HORIZON402' },
                  { year: '2024', event: 'CURRENT VALUATION' },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="relative pl-20"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 }}
                  >
                    <div className="absolute left-6 w-4 h-4 rounded-full bg-horizon-accent border-2 border-black glow" />
                    <div className="font-mono text-lg font-bold text-horizon-accent uppercase tracking-wider mb-1">
                      {item.year}
                    </div>
                    <div className="font-mono text-sm text-horizon-secondary uppercase tracking-widest">
                      {item.event}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Assets grid */}
          <div>
            <h3 className="font-mono text-xl font-bold text-white uppercase tracking-wider mb-8">
              TOKENIZED ASSETS
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="aspect-square border border-horizon-accent/20 bg-black/50 hover:border-horizon-accent/50 transition-all cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-4xl text-horizon-accent/30">▢</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Buy Modal */}
      {showBuyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
          <motion.div
            className="border border-horizon-accent/30 bg-black p-8 max-w-md w-full mx-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h3 className="font-mono text-2xl font-bold text-white uppercase tracking-wider mb-6">
              BUY FRACTION
            </h3>
            <div className="space-y-4 mb-6">
              <div>
                <label className="font-mono text-xs text-horizon-secondary uppercase tracking-widest mb-2 block">
                  AMOUNT (SOL)
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-3 bg-black border border-horizon-accent/20 text-white font-mono focus:outline-none focus:border-horizon-accent"
                  placeholder="0.0"
                />
              </div>
              <div className="font-mono text-xs text-horizon-secondary">
                PRICE PER FRACTION: {vault.pricePerFraction} SOL
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowBuyModal(false)}
                className="flex-1 btn-primary"
              >
                CANCEL
              </button>
              <button
                onClick={() => setShowBuyModal(false)}
                className="flex-1 btn-primary"
              >
                CONFIRM
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <div className="fixed inset-0 pointer-events-none z-20 scanline" />
    </div>
  );
}

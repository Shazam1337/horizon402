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

export default function AssetPage() {
  const params = useParams();
  const { connected } = useWallet();
  const { setVisible } = useWalletModal();
  const [showBuyModal, setShowBuyModal] = useState(false);

  const asset = {
    id: params.id,
    name: 'THE LAST VHS',
    author: 'UNKNOWN ARTIST',
    year: 1987,
    source: 'PRIVATE COLLECTION',
    description:
      'A RARE VHS TAPE FROM THE GOLDEN AGE OF HOME VIDEO. THIS ARTIFACT REPRESENTS THE TRANSITION FROM ANALOG TO DIGITAL CULTURE, CAPTURING A MOMENT IN TIME WHEN PHYSICAL MEDIA WAS THE PRIMARY WAY TO EXPERIENCE VISUAL STORYTELLING.',
    pricePerFraction: 0.15,
    roi: 18.5,
    owners: 42,
    liquidity: '125K',
    totalSupply: 1000,
    availableFractions: 342,
  };

  const timeline = [
    { year: '1987', event: 'ORIGINAL CREATION' },
    { year: '2020', event: 'ACQUIRED BY COLLECTOR' },
    { year: '2023', event: 'TOKENIZED ON HORIZON402' },
    { year: '2024', event: 'CURRENT VALUATION' },
  ];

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
            {/* Left: Schematic representation */}
            <motion.div
              className="relative border border-horizon-accent/20 p-8 bg-black/50"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <svg viewBox="0 0 400 400" className="w-full h-auto">
                {/* Grid */}
                <defs>
                  <pattern id="assetGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(185, 138, 255, 0.1)" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#assetGrid)" />
                
                {/* Geometric representation of VHS tape */}
                <rect x="100" y="120" width="200" height="160" fill="none" stroke="rgba(185, 138, 255, 0.4)" strokeWidth="2" />
                <rect x="120" y="140" width="160" height="120" fill="none" stroke="rgba(185, 138, 255, 0.3)" strokeWidth="1" />
                
                {/* Tape reels */}
                <circle cx="150" cy="200" r="20" fill="none" stroke="rgba(185, 138, 255, 0.3)" strokeWidth="1" />
                <circle cx="250" cy="200" r="20" fill="none" stroke="rgba(185, 138, 255, 0.3)" strokeWidth="1" />
                <circle cx="150" cy="200" r="8" fill="#B98AFF" className="animate-breathe" />
                <circle cx="250" cy="200" r="8" fill="#B98AFF" className="animate-breathe" />
                
                {/* Label area */}
                <rect x="140" y="240" width="120" height="30" fill="none" stroke="rgba(185, 138, 255, 0.2)" strokeWidth="1" />
                <text x="200" y="260" textAnchor="middle" fill="#B98AFF" fontFamily="IBM Plex Mono" fontSize="12" fontWeight="bold">
                  VHS
                </text>
              </svg>
            </motion.div>

            {/* Right: Data */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div>
                <h1 className="font-mono text-5xl font-bold text-white uppercase tracking-wider mb-4">
                  {asset.name}
                </h1>
                <div className="h-px bg-horizon-accent/30 mb-6" />
              </div>

              <div className="border border-horizon-accent/20 p-8 bg-black/50 space-y-4">
                <div className="data-row">
                  <span className="data-label">AUTHOR</span>
                  <span className="data-value">{asset.author}</span>
                </div>
                <div className="data-row">
                  <span className="data-label">YEAR</span>
                  <span className="data-value">{asset.year}</span>
                </div>
                <div className="data-row">
                  <span className="data-label">SOURCE</span>
                  <span className="data-value">{asset.source}</span>
                </div>
              </div>

              <p className="font-mono text-sm text-horizon-secondary leading-relaxed uppercase tracking-wider">
                {asset.description}
              </p>

              {/* Tokenomics */}
              <div className="border border-horizon-accent/20 p-8 bg-black/50 space-y-4">
                <div className="data-row">
                  <span className="data-label">ROI</span>
                  <span className="data-value text-horizon-accent">+{asset.roi}%</span>
                </div>
                <div className="data-row">
                  <span className="data-label">OWNERS</span>
                  <span className="data-value">{asset.owners}</span>
                </div>
                <div className="data-row">
                  <span className="data-label">PRICE/FRACTION</span>
                  <span className="data-value">{asset.pricePerFraction} SOL</span>
                </div>
                <div className="data-row">
                  <span className="data-label">LIQUIDITY</span>
                  <span className="data-value">${asset.liquidity}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <button
                  onClick={handleBuyFraction}
                  className="flex-1 btn-primary"
                >
                  BUY FRACTION
                </button>
                <button className="btn-primary">
                  STAKE
                </button>
              </div>
            </motion.div>
          </div>

          {/* Timeline */}
          <div className="mb-16">
            <h2 className="font-mono text-3xl font-bold text-white uppercase tracking-wider mb-8">
              TIMELINE
            </h2>
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-horizon-accent/30" />
              <div className="space-y-8">
                {timeline.map((item, index) => (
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

          {/* Ownership distribution */}
          <div>
            <h2 className="font-mono text-3xl font-bold text-white uppercase tracking-wider mb-6">
              OWNERSHIP
            </h2>
            <div className="border border-horizon-accent/20 p-8 bg-black/50">
              <div className="mb-4">
                <div className="data-row mb-4">
                  <span className="data-label">AVAILABLE FRACTIONS</span>
                  <span className="data-value">
                    {asset.availableFractions} / {asset.totalSupply}
                  </span>
                </div>
                <div className="h-1 bg-black border border-horizon-accent/20">
                  <div
                    className="h-full bg-horizon-accent"
                    style={{
                      width: `${((asset.totalSupply - asset.availableFractions) / asset.totalSupply) * 100}%`,
                    }}
                  />
                </div>
              </div>
              <div className="font-mono text-sm text-horizon-secondary">
                {asset.totalSupply - asset.availableFractions} FRACTIONS OWNED BY {asset.owners} COLLECTORS
              </div>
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
                  NUMBER OF FRACTIONS
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-3 bg-black border border-horizon-accent/20 text-white font-mono focus:outline-none focus:border-horizon-accent"
                  placeholder="1"
                />
              </div>
              <div className="font-mono text-xs text-horizon-secondary">
                PRICE PER FRACTION: {asset.pricePerFraction} SOL
              </div>
              <div className="p-4 border border-horizon-accent/20 bg-black">
                <div className="font-mono text-xs text-horizon-secondary uppercase tracking-widest mb-1">
                  TOTAL COST
                </div>
                <div className="font-mono text-xl font-bold text-horizon-accent">
                  0.15 SOL
                </div>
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
                CONFIRM PURCHASE
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <div className="fixed inset-0 pointer-events-none z-20 scanline" />
    </div>
  );
}

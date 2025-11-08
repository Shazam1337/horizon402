'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import DynamicGrid from '@/components/DynamicGrid';

interface Vault {
  id: string;
  name: string;
  era: string;
  roi: number;
  volume: string;
  owners: number;
  assets: number;
}

const mockVaults: Vault[] = [
  {
    id: '1',
    name: 'VHS DREAMS',
    era: '1980s-1990s',
    roi: 24.5,
    volume: '450K',
    owners: 127,
    assets: 89,
  },
  {
    id: '2',
    name: 'VINYL RENAISSANCE',
    era: '1960s-1980s',
    roi: 18.2,
    volume: '320K',
    owners: 94,
    assets: 156,
  },
  {
    id: '3',
    name: 'DIGITAL ARTIFACTS',
    era: '2000s-2010s',
    roi: 31.7,
    volume: '680K',
    owners: 203,
    assets: 234,
  },
  {
    id: '4',
    name: 'FILM NOIR COLLECTION',
    era: '1940s-1950s',
    roi: 15.8,
    volume: '280K',
    owners: 78,
    assets: 67,
  },
  {
    id: '5',
    name: 'PUNK REVOLUTION',
    era: '1970s-1980s',
    roi: 22.3,
    volume: '390K',
    owners: 145,
    assets: 112,
  },
  {
    id: '6',
    name: 'CYBER CULTURE',
    era: '1990s-2000s',
    roi: 28.9,
    volume: '520K',
    owners: 189,
    assets: 178,
  },
];

export default function VaultsPage() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <DynamicGrid />
      <Navbar />

      <main className="relative z-10 pt-32 pb-20 px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-mono text-6xl md:text-8xl font-bold text-white uppercase tracking-wider mb-4">
              CULTURAL VAULTS
            </h1>
            <div className="h-px bg-horizon-accent/30 mb-4" />
            <p className="font-mono text-sm text-horizon-secondary uppercase tracking-widest">
              COLLECTIONS OF EPOCHS, GENRES, AND CREATORS
            </p>
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockVaults.map((vault, index) => (
              <Link key={vault.id} href={`/vaults/${vault.id}`}>
                <motion.div
                  className="relative border border-horizon-accent/20 bg-black/50 p-8 hover:border-horizon-accent/50 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onMouseEnter={() => setHoveredId(vault.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Geometric overlay on hover */}
                  {hoveredId === vault.id && (
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <svg className="w-full h-full">
                        <rect
                          x="0"
                          y="0"
                          width="100%"
                          height="100%"
                          fill="none"
                          stroke="rgba(185, 138, 255, 0.2)"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                        />
                        <line
                          x1="0"
                          y1="50%"
                          x2="100%"
                          y2="50%"
                          stroke="rgba(185, 138, 255, 0.1)"
                          strokeWidth="1"
                        />
                        <line
                          x1="50%"
                          y1="0"
                          x2="50%"
                          y2="100%"
                          stroke="rgba(185, 138, 255, 0.1)"
                          strokeWidth="1"
                        />
                      </svg>
                    </motion.div>
                  )}

                  {/* Content */}
                  <div className="relative z-10 space-y-6">
                    <div>
                      <h3 className="font-mono text-2xl font-bold text-white uppercase tracking-wider mb-2">
                        {vault.name}
                      </h3>
                      <p className="font-mono text-xs text-horizon-secondary uppercase tracking-widest">
                        {vault.era}
                      </p>
                    </div>

                    {/* Data table */}
                    <div className="space-y-2">
                      <div className="data-row">
                        <span className="data-label">ROI</span>
                        <span className="data-value text-horizon-accent">+{vault.roi}%</span>
                      </div>
                      <div className="data-row">
                        <span className="data-label">VOLUME</span>
                        <span className="data-value">${vault.volume}</span>
                      </div>
                      <div className="data-row">
                        <span className="data-label">OWNERS</span>
                        <span className="data-value">{vault.owners}</span>
                      </div>
                      <div className="data-row">
                        <span className="data-label">ASSETS</span>
                        <span className="data-value">{vault.assets}</span>
                      </div>
                    </div>

                    {/* View indicator */}
                    <div className="flex items-center gap-2 text-horizon-accent text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>VIEW VAULT</span>
                      <span>→</span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <div className="fixed inset-0 pointer-events-none z-20 scanline" />
    </div>
  );
}

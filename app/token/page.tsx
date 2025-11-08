'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import DynamicGrid from '@/components/DynamicGrid';
import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';

export default function TokenPage() {
  const { connected } = useWallet();
  const { setVisible } = useWalletModal();
  const [stakeAmount, setStakeAmount] = useState('');
  const [stakeDuration, setStakeDuration] = useState('30');

  const tokenomics = {
    supply: '100,000,000',
    circulation: '42,500,000',
    staked: '28,300,000',
    price: 0.65,
    marketCap: '27,625,000',
    apr: 18.5,
  };

  const handleStake = () => {
    if (!connected) {
      setVisible(true);
      return;
    }
    // Handle staking logic
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <DynamicGrid />
      <Navbar />

      <main className="relative z-10 pt-32 pb-20 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-16">
            <motion.h1
              className="font-mono text-6xl md:text-8xl font-bold text-white uppercase tracking-wider mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              $HZN402
            </motion.h1>
            <p className="font-mono text-sm text-horizon-secondary uppercase tracking-widest">
              THE GOVERNANCE AND UTILITY TOKEN POWERING THE CULTURAL HORIZON
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            {/* Tokenomics */}
            <div>
              <h2 className="font-mono text-3xl font-bold text-white uppercase tracking-wider mb-8">
                TOKENOMICS
              </h2>
              <div className="border border-horizon-accent/20 p-8 bg-black/50 space-y-4">
                <div className="data-row">
                  <span className="data-label">TOTAL SUPPLY</span>
                  <span className="data-value">{tokenomics.supply}</span>
                </div>
                <div className="data-row">
                  <span className="data-label">CIRCULATING</span>
                  <span className="data-value">{tokenomics.circulation}</span>
                </div>
                <div className="data-row">
                  <span className="data-label">STAKED</span>
                  <span className="data-value">{tokenomics.staked}</span>
                </div>
              </div>

              <div className="mt-8 border border-horizon-accent/20 p-8 bg-black/50">
                <h3 className="font-mono text-xl font-bold text-white uppercase tracking-wider mb-4">
                  UTILITY
                </h3>
                <div className="space-y-3 font-mono text-sm text-horizon-secondary">
                  <div>• GOVERNANCE VOTING IN DAO</div>
                  <div>• STAKING REWARDS AND YIELD</div>
                  <div>• DISCOUNTS ON VAULT PURCHASES</div>
                  <div>• ACCESS TO EXCLUSIVE COLLECTIONS</div>
                </div>
              </div>
            </div>

            {/* Staking panel */}
            <div>
              <h2 className="font-mono text-3xl font-bold text-white uppercase tracking-wider mb-8">
                STAKE $HZN402
              </h2>
              <div className="border border-horizon-accent/20 p-8 bg-black/50">
                <div className="mb-6">
                  <div className="data-row mb-4">
                    <span className="data-label">APR</span>
                    <span className="data-value text-horizon-accent">{tokenomics.apr}%</span>
                  </div>
                  <div className="h-1 bg-black border border-horizon-accent/20">
                    <div
                      className="h-full bg-horizon-accent"
                      style={{ width: '65%' }}
                    />
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="font-mono text-xs text-horizon-secondary uppercase tracking-widest mb-2 block">
                      AMOUNT TO STAKE
                    </label>
                    <input
                      type="number"
                      value={stakeAmount}
                      onChange={(e) => setStakeAmount(e.target.value)}
                      className="w-full px-4 py-3 bg-black border border-horizon-accent/20 text-white font-mono focus:outline-none focus:border-horizon-accent"
                      placeholder="0.0"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs text-horizon-secondary uppercase tracking-widest mb-2 block">
                      LOCK DURATION (DAYS)
                    </label>
                    <select
                      value={stakeDuration}
                      onChange={(e) => setStakeDuration(e.target.value)}
                      className="w-full px-4 py-3 bg-black border border-horizon-accent/20 text-white font-mono focus:outline-none focus:border-horizon-accent"
                    >
                      <option value="30">30 DAYS</option>
                      <option value="90">90 DAYS</option>
                      <option value="180">180 DAYS</option>
                      <option value="365">365 DAYS</option>
                    </select>
                  </div>
                </div>

                {stakeAmount && (
                  <div className="mb-6 p-4 border border-horizon-accent/20 bg-black">
                    <div className="font-mono text-xs text-horizon-secondary uppercase tracking-widest mb-1">
                      ESTIMATED REWARDS
                    </div>
                    <div className="font-mono text-xl font-bold text-horizon-accent">
                      {((parseFloat(stakeAmount) || 0) * (tokenomics.apr / 100) * (parseInt(stakeDuration) / 365)).toFixed(2)}{' '}
                      $HZN402/YEAR
                    </div>
                  </div>
                )}

                <button
                  onClick={handleStake}
                  className="w-full btn-primary"
                >
                  STAKE NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed inset-0 pointer-events-none z-20 scanline" />
    </div>
  );
}

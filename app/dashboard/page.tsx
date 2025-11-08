'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import DynamicGrid from '@/components/DynamicGrid';
import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import Link from 'next/link';

export default function DashboardPage() {
  const { connected, publicKey } = useWallet();
  const { setVisible } = useWalletModal();
  const [activeTab, setActiveTab] = useState<'vaults' | 'tokens' | 'transactions'>(
    'vaults'
  );

  const myVaults = [
    {
      id: '1',
      name: 'VHS DREAMS',
      ownership: 12.5,
      value: 1250,
      roi: 24.5,
      change: '+5.2%',
    },
    {
      id: '2',
      name: 'DIGITAL ARTIFACTS',
      ownership: 8.3,
      value: 890,
      roi: 31.7,
      change: '+12.1%',
    },
  ];

  const transactions = [
    {
      id: '1',
      type: 'BUY',
      asset: 'VHS DREAMS',
      amount: '2.5 SOL',
      date: '2024-01-15',
      time: '14:32',
    },
    {
      id: '2',
      type: 'STAKE',
      asset: '$HZN402',
      amount: '1000 HZN402',
      date: '2024-01-14',
      time: '09:15',
    },
    {
      id: '3',
      type: 'SELL',
      asset: 'VINYL RENAISSANCE',
      amount: '1.8 SOL',
      date: '2024-01-13',
      time: '18:45',
    },
  ];


  if (!connected) {
    return (
      <div className="min-h-screen bg-black relative overflow-hidden">
        <DynamicGrid />
        <Navbar />
        <main className="relative z-10 pt-32 pb-20 px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-mono text-5xl font-bold text-white uppercase tracking-wider mb-6">
              CONNECT YOUR WALLET
            </h1>
            <p className="font-mono text-sm text-horizon-secondary uppercase tracking-widest mb-8">
              CONNECT YOUR SOLANA WALLET TO VIEW YOUR CULTURAL PORTFOLIO
            </p>
            <button
              onClick={() => setVisible(true)}
              className="btn-primary"
            >
              CONNECT WALLET
            </button>
          </div>
        </main>
        <div className="fixed inset-0 pointer-events-none z-20 scanline" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <DynamicGrid />
      <Navbar />

      <main className="relative z-10 pt-32 pb-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="font-mono text-5xl font-bold text-white uppercase tracking-wider mb-2">
              DASHBOARD
            </h1>
            <div className="h-px bg-horizon-accent/30 mb-4" />
            <p className="font-mono text-xs text-horizon-secondary uppercase tracking-widest">
              YOUR CULTURAL PORTFOLIO AND CURATION CENTER
            </p>
            <div className="mt-4 font-mono text-xs text-horizon-secondary mono">
              {publicKey?.toString()}
            </div>
          </div>

          {/* Portfolio summary - Terminal style */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { label: 'TOTAL VALUE', value: '$2,140', change: '+18.5%' },
              { label: 'VAULTS OWNED', value: '2', sub: 'ACTIVE COLLECTIONS' },
              { label: 'AVG ROI', value: '28.1%', sub: 'PORTFOLIO PERFORMANCE' },
            ].map((metric, index) => (
              <motion.div
                key={index}
                className="border border-horizon-accent/20 p-6 bg-black/50 terminal-line"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="font-mono text-xs text-horizon-secondary uppercase tracking-widest mb-3">
                  {metric.label}
                </div>
                <div className="font-mono text-3xl font-bold text-white mb-2">
                  {metric.value}
                </div>
                {metric.change ? (
                  <div className="font-mono text-xs text-horizon-accent">
                    {metric.change} THIS MONTH
                  </div>
                ) : (
                  <div className="font-mono text-xs text-horizon-secondary">
                    {metric.sub}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-horizon-accent/20">
            {[
              { id: 'vaults', label: 'MY VAULTS' },
              { id: 'tokens', label: 'MY TOKENS' },
              { id: 'transactions', label: 'TRANSACTIONS' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-3 border-b-2 font-mono text-xs uppercase tracking-widest transition-colors ${
                  activeTab === tab.id
                    ? 'border-horizon-accent text-horizon-accent'
                    : 'border-transparent text-horizon-secondary hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content - Terminal style */}
          <div className="min-h-[400px]">
            {activeTab === 'vaults' && (
              <div className="space-y-4">
                {myVaults.map((vault) => (
                  <Link key={vault.id} href={`/vaults/${vault.id}`}>
                    <motion.div
                      className="border border-horizon-accent/20 p-6 bg-black/50 hover:border-horizon-accent/50 transition-all terminal-line"
                      whileHover={{ scale: 1.01 }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-mono text-lg font-bold text-white uppercase tracking-wider mb-1">
                            [VAULT: {vault.name}]
                          </div>
                          <div className="font-mono text-xs text-horizon-secondary">
                            {vault.ownership}% OWNERSHIP — ACTIVE
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono text-2xl font-bold text-white mb-1">
                            ${vault.value}
                          </div>
                          <div className="font-mono text-xs text-horizon-accent">
                            {vault.change} ROI: {vault.roi}%
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            )}

            {activeTab === 'tokens' && (
              <div className="space-y-6">
                <div className="border border-horizon-accent/20 p-6 bg-black/50">
                  <h3 className="font-mono text-xl font-bold text-white uppercase tracking-wider mb-6">
                    $HZN402 HOLDINGS
                  </h3>
                  <div className="space-y-4">
                    <div className="data-row">
                      <span className="data-label">BALANCE</span>
                      <span className="data-value">5,420 HZN402</span>
                    </div>
                    <div className="data-row">
                      <span className="data-label">STAKED</span>
                      <span className="data-value">3,200 HZN402</span>
                    </div>
                    <div className="data-row">
                      <span className="data-label">REWARDS</span>
                      <span className="data-value text-horizon-accent">+592 HZN402</span>
                    </div>
                  </div>
                </div>
                <Link href="/token">
                  <button className="w-full btn-primary">
                    MANAGE STAKING
                  </button>
                </Link>
              </div>
            )}

            {activeTab === 'transactions' && (
              <div className="space-y-3">
                {transactions.map((tx) => (
                  <motion.div
                    key={tx.id}
                    className="border border-horizon-accent/20 p-6 bg-black/50 terminal-line"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-mono text-xs px-2 py-1 border ${
                            tx.type === 'BUY'
                              ? 'border-green-400/50 text-green-400'
                              : tx.type === 'STAKE'
                              ? 'border-horizon-accent/50 text-horizon-accent'
                              : 'border-red-400/50 text-red-400'
                          }`}
                        >
                          {tx.type}
                        </span>
                        <div>
                          <div className="font-mono text-sm font-medium text-white">
                            {tx.asset}
                          </div>
                          <div className="font-mono text-xs text-horizon-secondary">
                            {tx.date} AT {tx.time}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-sm font-bold text-white">
                          {tx.amount}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

          </div>
        </div>
      </main>

      <div className="fixed inset-0 pointer-events-none z-20 scanline" />
    </div>
  );
}

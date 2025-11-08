'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import { motion } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const { connected, publicKey } = useWallet();
  const { setVisible } = useWalletModal();

  const navItems = [
    { href: '/', label: 'HOME' },
    { href: '/vaults', label: 'VAULTS' },
    { href: '/token', label: 'TOKEN' },
    { href: '/dashboard', label: 'DASHBOARD' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-horizon-accent/20">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="HORIZON402"
            width={80}
            height={80}
            className="h-16 w-auto"
            priority
          />
          <span className="font-mono text-2xl font-semibold text-white tracking-wider">
            HORIZON402
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative font-mono text-base uppercase tracking-widest transition-colors ${
                pathname === item.href
                  ? 'text-horizon-accent'
                  : 'text-horizon-secondary hover:text-white'
              }`}
            >
              {item.label}
              {pathname === item.href && (
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-px bg-horizon-accent"
                  layoutId="navbar-indicator"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://x.com/Horizon402_xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-horizon-secondary hover:text-horizon-accent transition-colors"
            aria-label="X"
          >
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <button
            onClick={() => setVisible(true)}
            className="px-4 py-2 border border-horizon-accent/50 bg-transparent text-horizon-accent font-mono text-base uppercase tracking-wider hover:bg-horizon-accent/10 transition-all glow-hover"
          >
            {connected
              ? `${publicKey?.toString().slice(0, 4)}...${publicKey?.toString().slice(-4)}`
              : 'CONNECT'}
          </button>
        </div>
      </div>
    </nav>
  );
}

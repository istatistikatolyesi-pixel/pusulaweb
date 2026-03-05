'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeft, Compass, Baby } from 'lucide-react';
import MountainMap from '@/components/journey/MountainMap';

export default function JourneyPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'pusula' | 'kids'>('pusula');

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Harita tam ekran */}
      <MountainMap variant={activeTab} />

      {/* Üst katman: Header + Tab Switcher */}
      <div className="absolute top-0 left-0 right-0 z-30">
        {/* Header */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="p-4 md:p-6 backdrop-blur-xl bg-black/10"
        >
          <div className="container mx-auto max-w-3xl flex justify-between items-center">
            <motion.button
              onClick={() => router.push('/dashboard')}
              whileHover={{ x: -4 }}
              whileTap={{ scale: 0.98 }}
              className="text-white/80 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Dashboard</span>
            </motion.button>

            {/* Tab Switcher */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-full p-1 flex">
              <button
                onClick={() => setActiveTab('pusula')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold transition-all ${
                  activeTab === 'pusula'
                    ? 'bg-white/20 text-white shadow-lg'
                    : 'text-white/50 hover:text-white/70'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Pusula</span>
              </button>
              <button
                onClick={() => setActiveTab('kids')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold transition-all ${
                  activeTab === 'kids'
                    ? 'bg-white/20 text-white shadow-lg'
                    : 'text-white/50 hover:text-white/70'
                }`}
              >
                <Baby className="w-3.5 h-3.5" />
                <span>Kids</span>
              </button>
            </div>

            <div className="w-20" />
          </div>
        </motion.header>
      </div>
    </div>
  );
}

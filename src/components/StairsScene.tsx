import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store';
import { Footprints } from 'lucide-react';

export const StairsScene: React.FC = () => {
    const { setScene, round } = useGameStore();
    const [progress, setProgress] = useState(0);
    const [lastButton, setLastButton] = useState<'left' | 'right' | null>(null);

    // Difficulty scaling: Higher rounds = less progress per click
    const progressPerClick = Math.max(2, 10 - round * 1.5);
    const decayRate = 0.5 + (round * 0.1);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => Math.max(0, prev - decayRate));
        }, 100);

        return () => clearInterval(interval);
    }, [decayRate]);

    useEffect(() => {
        if (progress >= 100) {
            setScene('room');
        }
    }, [progress, setScene]);

    const handleStep = (side: 'left' | 'right') => {
        if (side === lastButton) return; // Must alternate
        setLastButton(side);
        setProgress((prev) => Math.min(100, prev + progressPerClick));
    };

    return (
        <div className="w-full h-full bg-gray-800 relative overflow-hidden flex flex-col items-center justify-between py-8">
            {/* Background Effect */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-700 via-gray-900 to-black animate-pulse"></div>

            {/* Progress Bar */}
            <div className="w-3/4 h-8 bg-gray-700 rounded-full border-2 border-white overflow-hidden relative z-10">
                <motion.div
                    className="h-full bg-gradient-to-r from-green-400 to-green-600"
                    style={{ width: `${progress}%` }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow-md">
                    DELIVERY PROGRESS
                </div>
            </div>

            {/* Character / Visual */}
            <div className="flex-1 flex items-center justify-center relative z-10">
                <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    <div className="text-6xl">🏃‍♂️</div>
                </motion.div>
            </div>

            {/* Controls */}
            <div className="flex gap-4 z-10 w-full px-8">
                <button
                    onClick={() => handleStep('left')}
                    className={`flex-1 h-24 rounded-xl border-b-8 font-bold text-2xl active:border-b-0 active:translate-y-2 transition-all ${lastButton === 'left' ? 'bg-gray-500 border-gray-700 text-gray-300' : 'bg-blue-500 border-blue-700 text-white'
                        }`}
                >
                    L
                </button>
                <button
                    onClick={() => handleStep('right')}
                    className={`flex-1 h-24 rounded-xl border-b-8 font-bold text-2xl active:border-b-0 active:translate-y-2 transition-all ${lastButton === 'right' ? 'bg-gray-500 border-gray-700 text-gray-300' : 'bg-red-500 border-red-700 text-white'
                        }`}
                >
                    R
                </button>
            </div>

            <div className="absolute bottom-2 text-white/50 text-xs">
                Alternate L / R to run!
            </div>
        </div>
    );
};

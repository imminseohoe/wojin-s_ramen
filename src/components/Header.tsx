import React from 'react';
import { Heart, Timer } from 'lucide-react';
import { useGameStore } from '../store';
import { TOTAL_TIME_LIMIT } from '../scenarios';

export const Header: React.FC = () => {
    const { timer, heartGauge, round } = useGameStore();

    // Calculate progress percentage
    const timeProgress = (timer / TOTAL_TIME_LIMIT) * 100;

    return (
        <div className="absolute top-4 left-4 right-4 z-40 flex flex-col gap-2 pointer-events-none">
            {/* Top Row: Round & Money (Score) placeholder */}
            <div className="flex justify-between items-center text-sue-pink-500 font-bold text-xl drop-shadow-md">
                <span>ROUND {round}</span>
                <span>WOJIN'S RAMEN</span>
            </div>

            {/* Timer Bar */}
            <div className="relative w-full h-6 bg-sue-yellow-100 border-2 border-sue-pink-500 rounded-full overflow-hidden">
                <div className="absolute left-2 top-0 bottom-0 flex items-center z-10">
                    <Timer size={16} className="text-sue-pink-500 mr-1" />
                    <span className="text-xs font-bold text-sue-pink-500">{Math.ceil(timer)}s</span>
                </div>
                <div
                    className="h-full bg-sue-pink-400 transition-all duration-1000 ease-linear"
                    style={{ width: `${timeProgress}%` }}
                />
            </div>

            {/* Heart Gauge */}
            <div className="relative w-full h-6 bg-sue-yellow-100 border-2 border-sue-pink-500 rounded-full overflow-hidden flex items-center px-2">
                <Heart size={16} className="text-red-500 mr-2 fill-red-500" />
                <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-red-500 transition-all duration-300"
                        style={{ width: `${heartGauge}%` }}
                    />
                </div>
            </div>
        </div>
    );
};

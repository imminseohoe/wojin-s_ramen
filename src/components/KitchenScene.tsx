import React, { useRef } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { useGameStore } from '../store';
import { type Ingredient, SCENARIOS } from '../scenarios';
import { Flame, Droplets, ChefHat, Utensils } from 'lucide-react';

const INGREDIENTS: { type: Ingredient; label: string; color: string }[] = [
    { type: 'ramen', label: 'Jin', color: 'bg-yellow-600' },
    { type: 'teumsae', label: 'Teum', color: 'bg-red-700' },
    { type: 'buldak', label: 'Bul', color: 'bg-black text-red-500' },
    { type: 'soup', label: 'Soup', color: 'bg-red-500' },
    { type: 'greenOnion', label: 'Onion', color: 'bg-green-500' },
    { type: 'egg', label: 'Egg', color: 'bg-white border-2 border-yellow-400' },
    { type: 'cheese', label: 'Cheese', color: 'bg-yellow-300' },
];

export const KitchenScene: React.FC = () => {
    const {
        round,
        ramenState,
        addIngredient,
        pourWater,
        toggleBoil,
        setScene,
        microwaveRamen
    } = useGameStore();

    const potRef = useRef<HTMLDivElement>(null);
    const microwaveRef = useRef<HTMLDivElement>(null);

    // Helper to check if dropped over target
    const checkDrop = (info: any, targetRef: React.RefObject<HTMLDivElement | null>) => {
        if (!targetRef.current) return false;
        const target = targetRef.current.getBoundingClientRect();
        const point = info.point;
        return (
            point.x >= target.left &&
            point.x <= target.right &&
            point.y >= target.top &&
            point.y <= target.bottom
        );
    };

    const handleIngredientDrop = (event: any, info: any, type: Ingredient) => {
        if (checkDrop(info, potRef)) {
            addIngredient(type);
        }
    };

    const handleKettleDrop = (event: any, info: any) => {
        if (checkDrop(info, potRef)) {
            pourWater();
        }
    };

    const handleFinishCooking = () => {
        // Basic validation could happen here, but we'll let the Room scene judge
        setScene('stairs');
    };

    const isMicrowaveRound = round === 4;

    return (
        <div className="w-full h-full bg-sue-yellow-100 relative flex flex-col pt-40">
            {/* Top Shelf - Ingredients */}
            <div className="h-24 bg-pink-200 border-b-4 border-sue-pink-500 flex items-center justify-around px-2 shadow-inner">
                {INGREDIENTS.map((ing) => (
                    <motion.div
                        key={ing.type}
                        drag
                        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                        dragElastic={1}
                        whileDrag={{ scale: 1.2, zIndex: 100 }}
                        onDragEnd={(e, info) => handleIngredientDrop(e, info, ing.type)}
                        className={`w-10 h-10 rounded-full ${ing.color} flex items-center justify-center text-[10px] font-bold cursor-grab active:cursor-grabbing shadow-md border border-white`}
                    >
                        {ing.label}
                    </motion.div>
                ))}
            </div>

            {/* Main Kitchen Area */}
            <div className="flex-1 relative flex items-center justify-center">

                {/* Stove / Microwave Area */}
                <div className="relative mt-20">
                    {isMicrowaveRound ? (
                        // Microwave
                        <div
                            ref={microwaveRef}
                            onClick={microwaveRamen}
                            className="w-48 h-32 bg-white border-4 border-gray-400 rounded-lg flex items-center justify-center relative cursor-pointer"
                        >
                            <div className="absolute top-2 right-4 w-8 h-4 bg-green-900 text-green-500 font-mono text-xs flex items-center justify-center">
                                {ramenState.isCooked ? "00:00" : "00:05"}
                            </div>
                            <div className="w-32 h-20 bg-gray-800 rounded flex items-center justify-center overflow-hidden">
                                {ramenState.isCooked && <div className="text-yellow-500 animate-pulse">DONE</div>}
                            </div>
                            <span className="absolute -bottom-6 text-xs font-bold text-gray-600">CLICK TO START</span>
                        </div>
                    ) : (
                        // Gas Stove
                        <div className="relative">
                            {/* Pot */}
                            <div
                                ref={potRef}
                                className="w-40 h-32 bg-yellow-400 rounded-b-3xl border-4 border-yellow-600 relative z-10 flex flex-col items-center justify-end overflow-hidden"
                            >
                                {/* Water/Soup */}
                                <motion.div
                                    className={`w-full ${ramenState.ingredients.includes('soup') ? 'bg-red-500/80' : 'bg-blue-300/60'} absolute bottom-0`}
                                    animate={{ height: `${ramenState.waterLevel}%` }}
                                />

                                {/* Boiling Bubbles */}
                                {ramenState.isBoiling && ramenState.waterLevel > 0 && (
                                    <div className="absolute inset-0 flex items-center justify-center space-x-2">
                                        <motion.div
                                            animate={{ y: [-5, 5, -5] }}
                                            transition={{ repeat: Infinity, duration: 0.5 }}
                                            className="w-4 h-4 bg-white/50 rounded-full"
                                        />
                                        <motion.div
                                            animate={{ y: [5, -5, 5] }}
                                            transition={{ repeat: Infinity, duration: 0.6 }}
                                            className="w-3 h-3 bg-white/50 rounded-full"
                                        />
                                    </div>
                                )}

                                {/* Ingredients in Pot */}
                                <div className="absolute bottom-4 flex flex-wrap justify-center gap-1 w-full px-2">
                                    {ramenState.ingredients.map((ing, i) => (
                                        <div key={i} className="w-4 h-4 rounded-full bg-white border border-gray-400 text-[8px] flex items-center justify-center">
                                            {ing[0].toUpperCase()}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Burner */}
                            <div
                                onClick={() => toggleBoil(!ramenState.isBoiling)}
                                className="w-44 h-12 bg-gray-700 rounded-lg mt-[-10px] relative z-0 flex items-center justify-center cursor-pointer"
                            >
                                <div className={`w-8 h-8 rounded-full border-4 ${ramenState.isBoiling ? 'bg-red-500 border-red-700 animate-pulse' : 'bg-gray-500 border-gray-600'}`} />
                            </div>
                        </div>
                    )}
                </div>

                {/* Kettle (Only for non-microwave rounds) */}
                {!isMicrowaveRound && (
                    <motion.div
                        drag
                        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                        dragElastic={1}
                        onDragEnd={handleKettleDrop}
                        className="absolute right-4 bottom-20 cursor-grab active:cursor-grabbing"
                    >
                        <div className="w-20 h-16 bg-yellow-300 rounded-lg border-2 border-yellow-500 flex items-center justify-center relative">
                            <div className="absolute -left-2 top-2 w-4 h-8 bg-yellow-500 -rotate-45" />
                            <Droplets className="text-blue-500" />
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Finish Button */}
            <button
                onClick={handleFinishCooking}
                className="absolute bottom-4 right-4 bg-sue-pink-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-sue-pink-400 transition-colors flex items-center gap-2"
            >
                <Utensils size={18} />
                SERVE
            </button>
        </div>
    );
};

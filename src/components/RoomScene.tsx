import React, { useState, useEffect } from 'react';
import { useGameStore } from '../store';
import { SCENARIOS } from '../scenarios';
import { motion } from 'framer-motion';

export const RoomScene: React.FC = () => {
    const { round, ramenState, nextRound, setScene, updateHeart } = useGameStore();
    const [dialogue, setDialogue] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [showButton, setShowButton] = useState(false);

    const scenario = SCENARIOS.find(s => s.round === round);

    useEffect(() => {
        if (!scenario) return;

        // Evaluation Logic
        let success = false;
        const { targetRamen, requiredIngredients } = scenario;
        const { ingredients, isCooked } = ramenState;

        // Check base ramen
        const hasBase = ingredients.includes(targetRamen);

        // Check required extras
        const hasExtras = requiredIngredients.every(req => ingredients.includes(req));

        // Round 4 special logic (Microwave)
        if (round === 4) {
            success = isCooked;
        } else {
            success = hasBase && hasExtras && ramenState.isBoiling; // Must be boiled
        }

        setIsSuccess(success);

        // Select Dialogue
        const text = success ? scenario.dialogue.success : scenario.dialogue.fail;

        // Typing Effect
        let i = 0;
        const timer = setInterval(() => {
            setDialogue(text.substring(0, i));
            i++;
            if (i > text.length) {
                clearInterval(timer);
                setShowButton(true);
                // Update Heart if success
                if (success) updateHeart(20);
                else updateHeart(-20);
            }
        }, 50);

        return () => clearInterval(timer);
    }, [round, ramenState, scenario, updateHeart]);

    const handleNext = () => {
        if (round >= 4 && isSuccess) {
            // Game Clear
            alert("GAME CLEAR! You won Wojin's heart!"); // Placeholder for proper end screen
            setScene('kitchen'); // Reset or go to title
        } else {
            nextRound();
            setScene('kitchen');
        }
    };

    return (
        <div className="w-full h-full bg-pink-100 relative flex flex-col items-center justify-center">
            {/* Character */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-9xl mb-8"
            >
                👩
            </motion.div>

            {/* Dialogue Box */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 border-4 border-sue-pink-500 rounded-xl p-4 min-h-[120px] shadow-lg">
                <h3 className="text-sue-pink-500 font-bold mb-1">Jiyeon</h3>
                <p className="text-gray-800 font-medium leading-relaxed">
                    {dialogue}
                </p>

                {showButton && (
                    <button
                        onClick={handleNext}
                        className="absolute bottom-2 right-2 bg-sue-pink-500 text-white px-4 py-1 rounded-full text-sm font-bold animate-bounce"
                    >
                        {isSuccess ? "NEXT >" : "RETRY >"}
                    </button>
                )}
            </div>
        </div>
    );
};

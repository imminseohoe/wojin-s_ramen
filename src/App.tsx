import React, { useEffect } from 'react';
import { Layout } from './components/Layout';
import { Header } from './components/Header';
import { KitchenScene } from './components/KitchenScene';
import { StairsScene } from './components/StairsScene';
import { RoomScene } from './components/RoomScene';
import { useGameStore } from './store';
import { SCENARIOS } from './scenarios';

function App() {
    const { scene, round, timer, updateTimer, resetGame, setScene } = useGameStore();
    const currentScenario = SCENARIOS.find(s => s.round === round);

    // Game Timer Logic
    useEffect(() => {
        if (scene === 'gameover' || scene === 'clear') return;

        const interval = setInterval(() => {
            updateTimer(1); // Decrease by 1 second
        }, 1000);

        return () => clearInterval(interval);
    }, [scene, updateTimer]);

    // Scene Renderer
    const renderScene = () => {
        switch (scene) {
            case 'kitchen':
                return <KitchenScene />;
            case 'stairs':
                return <StairsScene />;
            case 'room':
                return <RoomScene />;
            case 'gameover':
                return (
                    <div className="w-full h-full bg-black flex flex-col items-center justify-center text-white p-8 text-center">
                        <h1 className="text-4xl font-bold text-red-500 mb-4">GAME OVER</h1>
                        <p className="mb-8">"진짜 이럴래? 나가."</p>
                        <button
                            onClick={resetGame}
                            className="bg-sue-pink-500 px-6 py-2 rounded-full font-bold hover:bg-sue-pink-400"
                        >
                            TRY AGAIN
                        </button>
                    </div>
                );
            case 'clear':
                return (
                    <div className="w-full h-full bg-pink-200 flex flex-col items-center justify-center text-sue-pink-600 p-8 text-center">
                        <h1 className="text-4xl font-bold mb-4">GAME CLEAR!</h1>
                        <p className="mb-8">우진의 마음을 얻었습니다!</p>
                        <button
                            onClick={resetGame}
                            className="bg-white border-4 border-sue-pink-500 px-6 py-2 rounded-full font-bold hover:bg-pink-50"
                        >
                            PLAY AGAIN
                        </button>
                    </div>
                );
            default:
                return <KitchenScene />;
        }
    };

    // Intro Screen (if timer is full and round 1)
    if (timer === 300 && round === 1 && scene === 'kitchen') {
        // We can add a "Start" overlay here if we want, or just start immediately.
        // For now, let's add a simple Start Overlay
        return (
            <Layout>
                <div className="w-full h-full bg-sue-pink-400 flex flex-col items-center justify-center relative z-50">
                    <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-md">WOJIN'S</h1>
                    <h2 className="text-3xl font-bold text-yellow-300 mb-8 drop-shadow-md">RAMEN SHOP</h2>
                    <button
                        onClick={() => setScene('kitchen')} // Just triggers re-render effectively
                        className="bg-white text-sue-pink-500 text-xl font-bold py-3 px-8 rounded-full shadow-lg hover:scale-105 transition-transform"
                    >
                        GAME START
                    </button>
                    <div className="absolute bottom-4 text-white/80 text-xs text-center">
                        Cook Ramen &rarr; Deliver &rarr; Get Evaluated<br />
                        Time Limit: 300s
                    </div>
                </div>
            </Layout>
        )
    }

    return (
        <Layout>
            <Header />

            {/* Scenario Toast / Instruction */}
            {scene === 'kitchen' && currentScenario && (
                <div className="absolute top-32 left-0 right-0 z-30 flex justify-center pointer-events-none">
                    <div className="bg-white/90 border-2 border-sue-pink-500 rounded-full px-4 py-1 text-xs font-bold text-sue-pink-600 shadow-sm">
                        Mission: {currentScenario.dialogue.arrival}
                    </div>
                </div>
            )}

            {renderScene()}
        </Layout>
    );
}

export default App;

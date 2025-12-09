import { create } from 'zustand';
import { type Ingredient, TOTAL_TIME_LIMIT } from './scenarios';

export type Scene = 'kitchen' | 'stairs' | 'room' | 'gameover' | 'clear';

interface RamenState {
    waterLevel: number; // 0 to 100
    isBoiling: boolean;
    ingredients: Ingredient[];
    isCooked: boolean; // For microwave logic
}

interface GameState {
    round: number;
    scene: Scene;
    timer: number;
    heartGauge: number; // 0 to 100
    ramenState: RamenState;

    // Actions
    setScene: (scene: Scene) => void;
    nextRound: () => void;
    updateTimer: (delta: number) => void;
    updateHeart: (amount: number) => void;
    
    resetGame: () => void;

    // Ramen Actions
    addIngredient: (ingredient: Ingredient) => void;
    pourWater: () => void;
    toggleBoil: (isBoiling: boolean) => void;
    resetRamen: () => void;
    microwaveRamen: () => void;
}

const INITIAL_RAMEN_STATE: RamenState = {
    waterLevel: 0,
    isBoiling: false,
    ingredients: [],
    isCooked: false,
};

export const useGameStore = create<GameState>((set) => ({
    round: 1,
    scene: 'kitchen', // Start at kitchen
    timer: TOTAL_TIME_LIMIT,
    heartGauge: 50, // Start with half heart
    ramenState: INITIAL_RAMEN_STATE,

    setScene: (scene) => set({ scene }),

    nextRound: () => set((state) => ({
        round: state.round + 1,
        ramenState: INITIAL_RAMEN_STATE // Reset pot for next round
    })),

    updateTimer: (delta) => set((state) => {
        const newTime = state.timer - delta;
        if (newTime <= 0) {
            return { timer: 0, scene: 'gameover' };
        }
        return { timer: newTime };
    }),

    updateHeart: (amount) => set((state) => ({
        heartGauge: Math.min(100, Math.max(0, state.heartGauge + amount))
    })),

    resetGame: () => set({
        round: 1,
        scene: 'kitchen',
        timer: TOTAL_TIME_LIMIT,
        heartGauge: 50,
        ramenState: INITIAL_RAMEN_STATE
    }),

    // Ramen Actions
    addIngredient: (ingredient) => set((state) => ({
        ramenState: {
            ...state.ramenState,
            ingredients: [...state.ramenState.ingredients, ingredient]
        }
    })),

    pourWater: () => set((state) => ({
        ramenState: { ...state.ramenState, waterLevel: 100 }
    })),

    toggleBoil: (isBoiling) => set((state) => ({
        ramenState: { ...state.ramenState, isBoiling }
    })),

    resetRamen: () => set({ ramenState: INITIAL_RAMEN_STATE }),

    microwaveRamen: () => set((state) => ({
        ramenState: { ...state.ramenState, isCooked: true }
    })),
}));

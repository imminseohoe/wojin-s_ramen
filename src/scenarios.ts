export type Ingredient = 'ramen' | 'soup' | 'greenOnion' | 'egg' | 'cheese' | 'teumsae' | 'buldak';

export interface RoundScenario {
    round: number;
    targetRamen: Ingredient; // The main ramen base required
    requiredIngredients: Ingredient[]; // Additional required ingredients
    dialogue: {
        arrival: string;
        success: string;
        fail: string;
    };
    timeLimit: number; // Seconds for this round (if variable) or total game time
}

export const SCENARIOS: RoundScenario[] = [
    {
        round: 1,
        targetRamen: 'ramen', // Jin Ramen (Basic)
        requiredIngredients: ['ramen', 'soup', 'greenOnion', 'egg'],
        dialogue: {
            arrival: "하... 틈새짬뽕 사 올 걸 그랬나? 사 와서 마음을 보여줘.",
            success: "음, 일단 먹을게.",
            fail: "이게 아니잖아...",
        },
        timeLimit: 300,
    },
    {
        round: 2,
        targetRamen: 'teumsae',
        requiredIngredients: ['teumsae', 'soup', 'greenOnion', 'egg'],
        dialogue: {
            arrival: "나 이거 그만 먹을래. 불닭에다가 치즈 넣어서 끓여줘.",
            success: "매콤하니 괜찮네.",
            fail: "불닭 아니면 안 먹어.",
        },
        timeLimit: 300,
    },
    {
        round: 3,
        targetRamen: 'buldak',
        requiredIngredients: ['buldak', 'cheese'],
        dialogue: {
            arrival: "하.. 난 꼬들한 면 좋아하는 거 알면서.. 전자레인지에 좀 돌려주면 안 돼?",
            success: "치즈가 들어가서 다행이다.",
            fail: "치즈 어디 갔어?",
        },
        timeLimit: 300,
    },
    {
        round: 4,
        targetRamen: 'buldak', // Re-using buldak base but microwave logic applies
        requiredIngredients: [], // Special logic for microwave
        dialogue: {
            arrival: "음, 좀 낫네.",
            success: "고마워, 잘 먹었어.",
            fail: "너무 차가워...",
        },
        timeLimit: 300,
    },
];

export const TOTAL_TIME_LIMIT = 300; // 5 minutes total for all rounds

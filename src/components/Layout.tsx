import React from 'react';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
            {/* Game Container - Fixed Aspect Ratio */}
            <div className="relative w-full max-w-[480px] aspect-[3/4] bg-white border-8 border-sue-pink-500 rounded-xl overflow-hidden shadow-2xl">
                {/* Decorative Header Strip */}
                <div className="absolute top-0 left-0 right-0 h-4 bg-stripes-pink z-50 pointer-events-none opacity-50"></div>

                {/* Main Content Area */}
                <div className="w-full h-full relative">
                    {children}
                </div>

                {/* Decorative Footer Strip */}
                <div className="absolute bottom-0 left-0 right-0 h-4 bg-stripes-pink z-50 pointer-events-none opacity-50"></div>
            </div>
        </div>
    );
};

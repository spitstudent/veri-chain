
import React from 'react';

interface HeaderProps {
    latestBlockNumber: number;
    isChainValid: boolean;
}

export const Header: React.FC<HeaderProps> = ({ latestBlockNumber, isChainValid }) => {
    return (
        <header className="bg-slate-800/50 backdrop-blur-sm p-4 shadow-lg sticky top-0 z-10 flex justify-between items-center">
            <div className="flex items-center space-x-3">
                <svg className="w-8 h-8 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                <h1 className="text-xl md:text-2xl font-bold text-white tracking-wider">
                    VeriChain <span className="font-light text-gray-300">Customs Validator</span>
                </h1>
            </div>
            <div className="flex items-center space-x-4 text-sm">
                <div className="hidden md:flex items-center space-x-2">
                    <span className="font-semibold text-gray-400">Block:</span>
                    <span className="text-white font-mono bg-slate-700 px-2 py-1 rounded">{latestBlockNumber}</span>
                </div>
                <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-400">Status:</span>
                    {isChainValid ? (
                         <span className="text-brand-accent font-bold flex items-center bg-green-900/50 px-2 py-1 rounded">
                             <span className="w-2 h-2 rounded-full bg-brand-accent mr-2 animate-pulse"></span>
                             Secure
                         </span>
                    ) : (
                         <span className="text-red-400 font-bold flex items-center bg-red-900/50 px-2 py-1 rounded">
                            <span className="w-2 h-2 rounded-full bg-red-400 mr-2 animate-ping"></span>
                             Compromised
                         </span>
                    )}
                </div>
            </div>
        </header>
    );
};

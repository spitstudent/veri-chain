import React from 'react';
import type { Block } from '../types';

const BlockCard: React.FC<{ block: Block; isGenesis: boolean }> = ({ block, isGenesis }) => (
    <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700 shadow-sm text-xs font-mono break-words">
        <div className="flex justify-between items-center mb-2">
            <h3 className={`font-bold text-lg ${isGenesis ? 'text-purple-400' : 'text-blue-400'}`}>
                Block #{block.index} {isGenesis ? '(Genesis)' : ''}
            </h3>
            <span className="text-gray-400">{new Date(block.timestamp).toLocaleTimeString()}</span>
        </div>
        <div className="space-y-2">
             <div>
                <label className="text-gray-500 text-xs">Document ID:</label>
                <p className="text-gray-300 truncate">{block.data.documentId}</p>
            </div>
            <div>
                <label className="text-gray-500 text-xs">Hash:</label>
                <p className="text-brand-accent truncate">{block.hash}</p>
            </div>
            <div>
                <label className="text-gray-500 text-xs">Previous Hash:</label>
                <p className="text-blue-400 truncate">{block.previousHash}</p>
            </div>
            <div className="pt-2 mt-2 border-t border-slate-700 flex justify-between">
                 <div>
                    <label className="text-gray-500 text-xs">Merkle Root:</label>
                    <p className="text-yellow-400 truncate">{block.merkleRoot}</p>
                </div>
                <div>
                    <label className="text-gray-500 text-xs">Nonce:</label>
                    <p className="text-gray-300">{block.nonce}</p>
                </div>
            </div>
        </div>
    </div>
);

const ChainLink: React.FC = () => (
    <div className="h-full w-px bg-slate-600 relative my-2 mx-auto">
        <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-slate-600 w-2 h-2 rounded-full"></div>
    </div>
);

export const BlockchainVisualizer: React.FC<{ chain: Block[], isLoading: boolean }> = ({ chain, isLoading }) => {
    return (
        <div className="bg-slate-800/50 rounded-lg shadow-md p-6 border border-slate-700">
            <h2 className="text-lg font-semibold text-brand-accent mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                Live Blockchain Ledger
            </h2>
            <div className="h-[75vh] overflow-y-auto pr-4">
                {isLoading ? (
                    <p className="text-center text-gray-400">Fetching chain from database...</p>
                ) : (
                    <div className="space-y-2">
                        {chain.slice().reverse().map((block, index, arr) => (
                            <React.Fragment key={block.hash}>
                                <BlockCard block={block} isGenesis={block.index === 0} />
                                {index < arr.length - 1 && <ChainLink />}
                            </React.Fragment>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
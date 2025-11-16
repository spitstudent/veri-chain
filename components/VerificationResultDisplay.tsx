
import React from 'react';
import type { VerificationResult } from '../types';

interface VerificationResultDisplayProps {
    result: VerificationResult;
}

const statusStyles = {
    success: {
        bg: 'bg-green-900/50',
        border: 'border-brand-success',
        icon: (
            <svg className="w-8 h-8 text-brand-success" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        ),
        title: "Validation Successful"
    },
    fail: {
        bg: 'bg-yellow-900/50',
        border: 'border-yellow-500',
        icon: (
            <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
        ),
        title: "Validation Failed"
    },
    error: {
        bg: 'bg-red-900/50',
        border: 'border-red-500',
        icon: (
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        ),
        title: "Error Occurred"
    },
    idle: { bg: '', border: '', icon: null, title: '' }
};

export const VerificationResultDisplay: React.FC<VerificationResultDisplayProps> = ({ result }) => {
    if (result.status === 'idle') return null;
    
    const styles = statusStyles[result.status];

    return (
        <div className={`${styles.bg} border-t ${styles.border} p-6`}>
            <div className="flex items-start space-x-4">
                <div>{styles.icon}</div>
                <div>
                    <h3 className="text-lg font-bold">{styles.title}</h3>
                    <p className="text-sm text-gray-300 mt-1">{result.message}</p>
                </div>
            </div>
            {result.status === 'success' && result.block && (
                <div className="mt-4 pt-4 border-t border-slate-700/50 text-xs font-mono space-y-2">
                    <h4 className="font-sans font-bold text-sm mb-2 text-gray-300">Document Details:</h4>
                    <p><span className="text-gray-400">Issuer:</span> {result.block.data.issuer}</p>
                    <p><span className="text-gray-400">Owner:</span> {result.block.data.owner}</p>
                    <p><span className="text-gray-400">Origin:</span> {result.block.data.origin}</p>
                    <p><span className="text-gray-400">Destination:</span> {result.block.data.destination}</p>
                    <p><span className="text-gray-400">Contents:</span> {result.block.data.contents}</p>
                    <p><span className="text-gray-400">Issued On:</span> {new Date(result.block.data.issueDate).toLocaleString()}</p>
                    <p className="pt-2 border-t border-slate-700/50 mt-2"><span className="text-gray-400">Block Index:</span> {result.block.index}</p>
                    <p><span className="text-gray-400">Block Hash:</span> <span className="text-brand-accent break-all">{result.block.hash}</span></p>
                </div>
            )}
        </div>
    );
};


import React, { useState } from 'react';
import type { VerificationResult } from '../types';
import { VerificationResultDisplay } from './VerificationResultDisplay';

interface VerificationSectionProps {
    onVerify: (docId: string) => void;
    result: VerificationResult | null;
}

export const VerificationSection: React.FC<VerificationSectionProps> = ({ onVerify, result }) => {
    const [docId, setDocId] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onVerify(docId);
    };

    return (
        <div className="bg-slate-800/50 rounded-lg shadow-md border border-slate-700 overflow-hidden">
            <div className="p-6">
                <h2 className="text-lg font-semibold text-brand-accent mb-4 flex items-center">
                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    Verify Document Authenticity
                </h2>
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row sm:space-x-2 space-y-2 sm:space-y-0">
                    <input
                        type="text"
                        value={docId}
                        onChange={(e) => setDocId(e.target.value)}
                        placeholder="Enter Document ID to verify..."
                        className="flex-grow bg-slate-700 border border-slate-600 rounded-md shadow-sm p-2 focus:ring-brand-accent focus:border-brand-accent text-gray-200"
                    />
                    <button
                        type="submit"
                        className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-success hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-500"
                        disabled={!docId.trim()}
                    >
                        Verify
                    </button>
                </form>
            </div>
            {result && <VerificationResultDisplay result={result} />}
        </div>
    );
};

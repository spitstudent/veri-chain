
import React from 'react';

interface ValidationLogProps {
    logs: string[];
}

export const ValidationLog: React.FC<ValidationLogProps> = ({ logs }) => {
    return (
        <div className="bg-slate-800/50 rounded-lg shadow-md p-6 border border-slate-700">
            <h2 className="text-lg font-semibold text-brand-accent mb-4 flex items-center">
                 <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                Validation Log
            </h2>
            {logs.length > 0 ? (
                <div className="h-40 overflow-y-auto space-y-2 pr-2">
                    {logs.slice().reverse().map((log, index) => (
                        <div key={index} className="bg-slate-700/50 p-2 rounded-md text-sm font-mono flex items-center">
                           <svg className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            <span className="truncate">{log}</span>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-center text-gray-400 text-sm">No validations performed yet.</p>
            )}
        </div>
    );
};

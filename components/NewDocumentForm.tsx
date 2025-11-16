
import React, { useState } from 'react';

interface NewDocumentFormProps {
    onIssue: (prompt: string) => void;
    isLoading: boolean;
    isMining: boolean;
    isGenerating: boolean;
}

const LoadingSpinner: React.FC = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


export const NewDocumentForm: React.FC<NewDocumentFormProps> = ({ onIssue, isLoading, isMining, isGenerating }) => {
    const [prompt, setPrompt] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (prompt.trim()) {
            onIssue(prompt);
            setPrompt('');
        }
    };
    
    let buttonText = 'Issue & Mine Document';
    if(isGenerating) buttonText = 'Generating Data...';
    if(isMining) buttonText = 'Mining Block...';

    return (
        <div className="bg-slate-800/50 rounded-lg shadow-md p-6 border border-slate-700">
            <h2 className="text-lg font-semibold text-brand-accent mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                Issue New Document
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-1">
                        Document Details Prompt
                    </label>
                    <textarea
                        id="prompt"
                        rows={3}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., 'A container of avocados from Mexico to Canada'"
                        className="w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm p-2 focus:ring-brand-accent focus:border-brand-accent text-gray-200"
                        disabled={isLoading}
                    />
                </div>
                <button
                    type="submit"
                    disabled={isLoading || !prompt.trim()}
                    className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-500 disabled:cursor-not-allowed transition-colors"
                >
                    {isLoading && <LoadingSpinner />}
                    {buttonText}
                </button>
            </form>
        </div>
    );
};

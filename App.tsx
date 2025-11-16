
import React, { useState, useCallback, useMemo } from 'react';
import { useBlockchain } from './hooks/useBlockchain';
import type { DocumentData, Block, VerificationResult } from './types';
import { Header } from './components/Header';
import { NewDocumentForm } from './components/NewDocumentForm';
import { VerificationSection } from './components/VerificationSection';
import { ValidationLog } from './components/ValidationLog';
import { BlockchainVisualizer } from './components/BlockchainVisualizer';
import { generateDocumentData } from './services/geminiService';

const App: React.FC = () => {
    const { chain, addBlock, isChainValid } = useBlockchain();
    const [isMining, setIsMining] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
    const [logs, setLogs] = useState<string[]>([]);

    const handleIssueDocument = useCallback(async (prompt: string) => {
        setIsGenerating(true);
        setVerificationResult(null);
        try {
            const newDocData = await generateDocumentData(prompt);
            setIsGenerating(false);
            setIsMining(true);
            await addBlock(newDocData);
            setIsMining(false);
            setLogs(prev => [...prev, `Mined and added block for document: ${newDocData.documentId}`]);
        } catch (error) {
            console.error("Failed to issue document:", error);
            setVerificationResult({ status: 'error', message: 'Failed to generate document data. Please try again.' });
            setIsGenerating(false);
            setIsMining(false);
        }
    }, [addBlock]);

    const handleVerifyDocument = useCallback((docId: string) => {
        if (!docId) {
            setVerificationResult({ status: 'error', message: 'Document ID cannot be empty.' });
            return;
        }

        const isChainStillValid = isChainValid();
        if (!isChainStillValid) {
            setVerificationResult({ status: 'error', message: 'CRITICAL: Blockchain integrity compromised! Validation halted.' });
            return;
        }

        let foundBlock: Block | null = null;
        for (let i = chain.length - 1; i > 0; i--) {
            if (chain[i].data.documentId === docId) {
                foundBlock = chain[i];
                break;
            }
        }

        if (foundBlock) {
            setVerificationResult({
                status: 'success',
                message: `Document ${docId} is authentic and verified.`,
                block: foundBlock,
            });
            setLogs(prev => {
                const newLog = `Successfully validated document: ${docId}`;
                return prev.includes(newLog) ? prev : [...prev, newLog];
            });
        } else {
            setVerificationResult({
                status: 'fail',
                message: `Document ${docId} not found on the blockchain. Potentially fraudulent.`,
            });
        }
    }, [chain, isChainValid]);
    
    const latestBlockNumber = useMemo(() => chain.length - 1, [chain]);

    return (
        <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
            <Header latestBlockNumber={latestBlockNumber} isChainValid={isChainValid()} />
            <main className="p-4 md:p-8 space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <NewDocumentForm onIssue={handleIssueDocument} isLoading={isMining || isGenerating} isMining={isMining} isGenerating={isGenerating} />
                        <VerificationSection onVerify={handleVerifyDocument} result={verificationResult} />
                        <ValidationLog logs={logs} />
                    </div>
                    <div className="lg:col-span-3">
                        <BlockchainVisualizer chain={chain} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;

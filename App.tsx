import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { useBlockchain } from './hooks/useBlockchain';
import type { DocumentData, Block, VerificationResult } from './types';
import { Header } from './components/Header';
import { NewDocumentForm } from './components/NewDocumentForm';
import { VerificationSection } from './components/VerificationSection';
import { ValidationLog } from './components/ValidationLog';
import { BlockchainVisualizer } from './components/BlockchainVisualizer';

const generateId = () => `DOC-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

const App: React.FC = () => {
    const { chain, addBlock, isChainValid, isLoadingChain } = useBlockchain();
    const [isMining, setIsMining] = useState(false);
    const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
    const [logs, setLogs] = useState<string[]>([]);
    const [isValid, setIsValid] = useState(true);

    useEffect(() => {
        const checkChainValidity = async () => {
            if (chain.length > 1) {
                const validity = await isChainValid();
                setIsValid(validity);
            }
        };
        checkChainValidity();
    }, [chain, isChainValid]);

    const handleIssueDocument = useCallback(async (formData: Omit<DocumentData, 'documentId' | 'issueDate'>) => {
        setIsMining(true);
        setVerificationResult(null);
        try {
            const newDocData: DocumentData = {
                ...formData,
                documentId: generateId(),
                issueDate: new Date().toISOString(),
            };
            await addBlock(newDocData);
            setLogs(prev => [...prev, `Mined and added block for document: ${newDocData.documentId}`]);
        } catch (error) {
            console.error("Failed to issue document:", error);
            setVerificationResult({ status: 'error', message: 'Failed to mine the new block. Please try again.' });
        } finally {
            setIsMining(false);
        }
    }, [addBlock]);

    const handleVerifyDocument = useCallback(async (docId: string) => {
        if (!docId) {
            setVerificationResult({ status: 'error', message: 'Document ID cannot be empty.' });
            return;
        }

        const isChainStillValid = await isChainValid();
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

    if (isLoadingChain) {
        return (
            <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center text-gray-200">
                <svg className="w-12 h-12 text-brand-accent animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                <p className="mt-4 text-lg font-semibold tracking-wider">Syncing with Ledger...</p>
                <p className="text-sm text-gray-400">Loading blockchain from database.</p>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
            <Header latestBlockNumber={latestBlockNumber} isChainValid={isValid} />
            <main className="p-4 md:p-8 space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <NewDocumentForm onIssue={handleIssueDocument} isLoading={isMining} />
                        <VerificationSection onVerify={handleVerifyDocument} result={verificationResult} />
                        <ValidationLog logs={logs} />
                    </div>
                    <div className="lg:col-span-3">
                        <BlockchainVisualizer chain={chain} isLoading={isLoadingChain} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;
import { useState, useCallback, useEffect } from 'react';
import type { Block, DocumentData } from '../types';
import { supabase } from '../lib/supabaseClient';

const DIFFICULTY = 4; // Number of leading zeros required for a valid hash

// Helper to calculate SHA-256 hash
const sha256 = async (str: string): Promise<string> => {
    const buffer = new TextEncoder().encode(str);
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

export const useBlockchain = () => {
    const [chain, setChain] = useState<Block[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const createBlock = useCallback(async (
        index: number,
        data: DocumentData,
        previousHash: string
    ): Promise<Omit<Block, 'hash' | 'nonce'>> => {
        const timestamp = Date.now();
        const merkleRoot = await sha256(JSON.stringify(data));
        return { index, timestamp, data, previousHash, merkleRoot };
    }, []);

    const mineBlock = useCallback(async (block: Omit<Block, 'hash' | 'nonce'>): Promise<Block> => {
        let nonce = 0;
        let hash = '';
        const requiredPrefix = '0'.repeat(DIFFICULTY);

        while (!hash.startsWith(requiredPrefix)) {
            nonce++;
            const dataToHash = `${block.index}${block.previousHash}${block.timestamp}${JSON.stringify(block.data)}${block.merkleRoot}${nonce}`;
            hash = await sha256(dataToHash);
        }
        
        return { ...block, hash, nonce };
    }, []);

    const addBlock = useCallback(async (data: DocumentData) => {
        if (chain.length === 0) {
            console.error("Chain is not initialized yet.");
            return;
        }
        const latestBlock = chain[chain.length - 1];
        const newBlockData = await createBlock(latestBlock.index + 1, data, latestBlock.hash);
        const newBlock = await mineBlock(newBlockData);

        const { error } = await supabase.from('blocks').insert([newBlock]);
        if (error) {
            console.error('Error saving block to database:', error);
            // Optionally, handle the UI feedback for the error
            throw error;
        }

        setChain(prevChain => [...prevChain, newBlock]);
    }, [chain, createBlock, mineBlock]);

    const isChainValid = useCallback(async (): Promise<boolean> => {
        for (let i = 1; i < chain.length; i++) {
            const currentBlock = chain[i];
            const previousBlock = chain[i - 1];

            const dataToHash = `${currentBlock.index}${currentBlock.previousHash}${currentBlock.timestamp}${JSON.stringify(currentBlock.data)}${currentBlock.merkleRoot}${currentBlock.nonce}`;
            const recomputedHash = await sha256(dataToHash);

            if (currentBlock.hash !== recomputedHash) {
                console.error("Data integrity compromised at block", currentBlock.index);
                return false;
            }

            if (currentBlock.previousHash !== previousBlock.hash) {
                console.error("Chain link broken at block", currentBlock.index);
                return false;
            }
        }
        return true;
    }, [chain]);

    // Fetch chain from Supabase or create Genesis Block on initial mount
    useEffect(() => {
        const fetchChain = async () => {
            setIsLoading(true);
            const { data: blocks, error } = await supabase
                .from('blocks')
                .select('*')
                .order('index', { ascending: true });

            if (error) {
                console.error("Error fetching chain from database", error);
                setIsLoading(false);
                return;
            }

            if (blocks && blocks.length > 0) {
                setChain(blocks);
            } else {
                // No blocks found, create and save the Genesis block
                const genesisData: DocumentData = {
                    documentId: 'GENESIS-000',
                    documentType: 'System',
                    issuer: 'VeriChain Network',
                    owner: 'System',
                    origin: 'N/A',
                    destination: 'N/A',
                    contents: 'Genesis Block',
                    issueDate: new Date(0).toISOString()
                };
                const blockData = await createBlock(0, genesisData, "0");
                const genesisBlock = await mineBlock(blockData);
                
                const { error: insertError } = await supabase.from('blocks').insert([genesisBlock]);
                if (insertError) {
                    console.error("Could not create Genesis block in DB", insertError);
                } else {
                    setChain([genesisBlock]);
                }
            }
            setIsLoading(false);
        };
        
        fetchChain();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Run only once

    return { chain, addBlock, isChainValid, isLoadingChain: isLoading };
};
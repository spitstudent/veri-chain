
import { useState, useCallback, useEffect } from 'react';
import type { Block, DocumentData } from '../types';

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

    const createBlock = useCallback(async (
        index: number,
        data: DocumentData,
        previousHash: string
    ): Promise<Omit<Block, 'hash' | 'nonce'>> => {
        const timestamp = Date.now();
        // In a real multi-transaction block, this would be the root of a Merkle Tree.
        // For a single-data block, it's the hash of that data.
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

    const getLatestBlock = useCallback(() => chain[chain.length - 1], [chain]);

    const addBlock = useCallback(async (data: DocumentData) => {
        const latestBlock = getLatestBlock();
        const newBlockData = await createBlock(latestBlock.index + 1, data, latestBlock.hash);
        const newBlock = await mineBlock(newBlockData);
        setChain(prevChain => [...prevChain, newBlock]);
    }, [getLatestBlock, createBlock, mineBlock]);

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

    // Create Genesis Block on initial mount
    useEffect(() => {
        const createGenesisBlock = async () => {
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
            setChain([genesisBlock]);
        };
        
        createGenesisBlock();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Run only once

    return { chain, addBlock, isChainValid: () => isChainValid() };
};


export interface DocumentData {
    documentId: string;
    documentType: string;
    issuer: string;
    owner: string;
    origin: string;
    destination: string;
    contents: string;
    issueDate: string;
}

export interface Block {
    index: number;
    timestamp: number;
    data: DocumentData;
    previousHash: string;
    hash: string;
    nonce: number;
    merkleRoot: string;
}

export interface VerificationResult {
    status: 'success' | 'fail' | 'error' | 'idle';
    message: string;
    block?: Block;
}

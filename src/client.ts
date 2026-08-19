import * as fs from 'fs';
import * as path from 'path';

interface Wallet {
  privateKey: string;
  address: string;
}

interface PaymentProof {
  address: string;
  network: string;
  amount: number;
  timestamp: number;
  signature: string;
}

export class X402Client {
  private wallet: Wallet;
  private network: string;

  constructor(walletPath?: string, network?: string) {
    this.network = network ?? 'base';
    const resolvedPath = walletPath ?? path.join(
      process.env.HOME ?? '~',
      '.agentcash/wallet.json'
    );
    this.wallet = JSON.parse(fs.readFileSync(resolvedPath, 'utf-8'));
  }

  async fetch(
    url: string,
    options?: RequestInit
  ): Promise<Response> {
    const response = await fetch(url, options);

    if (response.status === 402) {
      console.log('💳 Payment required, signing...');
      const proof = await this.signPayment(url);
      return fetch(url, {
        ...options,
        headers: {
          ...options?.headers,
          'X-Payment': JSON.stringify(proof),
        },
      });
    }

    return response;
  }

  private async signPayment(url: string): Promise<PaymentProof> {
    // Simplified payment signing
    // Real implementation uses secp256k1 + EIP-712
    return {
      address: this.wallet.address,
      network: this.network,
      amount: 0.001,
      timestamp: Date.now(),
      signature: '0x...' // Would be real signature
    };
  }

  getAddress(): string {
    return this.wallet.address;
  }

  getNetwork(): string {
    return this.network;
  }
}

export async function x402Fetch(
  url: string,
  options?: RequestInit
): Promise<Response> {
  const client = new X402Client();
  return client.fetch(url, options);
}

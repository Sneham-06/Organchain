import { ethers } from 'ethers';
import contractArtifact from './OrganChain.json';

const ALCHEMY_URL = process.env.ALCHEMY_URL;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

if (!ALCHEMY_URL || !PRIVATE_KEY || !CONTRACT_ADDRESS) {
  console.warn('⚠️  ALCHEMY_URL, PRIVATE_KEY, or CONTRACT_ADDRESS not set in backend .env');
}

// Format the private key to start with '0x' if not present
const formattedPrivateKey = PRIVATE_KEY && !PRIVATE_KEY.startsWith('0x')
  ? `0x${PRIVATE_KEY}`
  : PRIVATE_KEY;

let contract: ethers.Contract | null = null;

try {
  if (ALCHEMY_URL && formattedPrivateKey && CONTRACT_ADDRESS) {
    const provider = new ethers.JsonRpcProvider(ALCHEMY_URL);
    const signer = new ethers.Wallet(formattedPrivateKey, provider);
    contract = new ethers.Contract(CONTRACT_ADDRESS, contractArtifact.abi, signer);
    console.log(`📡 Connected to OrganChain contract at ${CONTRACT_ADDRESS}`);
  }
} catch (error) {
  console.error('❌ Failed to initialize blockchain provider/contract:', error);
}

/**
 * Verifies a donor on-chain.
 * @returns The transaction hash of the verification transaction.
 */
export async function verifyDonorOnChain(
  id: string,
  name: string,
  organ: string,
  bloodGroup: string
): Promise<string> {
  if (!contract) {
    throw new Error('Blockchain contract is not initialized.');
  }

  // If already verified on-chain (e.g. from prior submission), avoid reverting
  try {
    const existing = await contract.getDonor(id);
    if (existing && existing[0]) {
      console.log(`ℹ️ Donor ${id} is already verified on-chain.`);
      return '0x' + (existing[5] ? BigInt(existing[5]).toString(16).padStart(64, '0') : 'already_verified');
    }
  } catch (checkErr) {
    // Non-fatal, proceed to send transaction
  }

  console.log(`🔗 Verifying donor ${id} on-chain...`);
  const tx = await contract.verifyDonor(id, name, organ, bloodGroup);
  console.log(`Transaction sent: ${tx.hash}. Waiting for confirmation...`);
  await tx.wait();
  console.log(`✅ Donor ${id} verified on-chain in transaction: ${tx.hash}`);
  return tx.hash;
}

/**
 * Verifies a recipient on-chain.
 * @returns The transaction hash of the verification transaction.
 */
export async function verifyRecipientOnChain(
  id: string,
  name: string,
  organ: string,
  bloodGroup: string
): Promise<string> {
  if (!contract) {
    throw new Error('Blockchain contract is not initialized.');
  }

  // If already verified on-chain (e.g. from prior submission), avoid reverting
  try {
    const existing = await contract.getRecipient(id);
    if (existing && existing[0]) {
      console.log(`ℹ️ Recipient ${id} is already verified on-chain.`);
      return '0x' + (existing[5] ? BigInt(existing[5]).toString(16).padStart(64, '0') : 'already_verified');
    }
  } catch (checkErr) {
    // Non-fatal, proceed to send transaction
  }

  console.log(`🔗 Verifying recipient ${id} on-chain...`);
  const tx = await contract.verifyRecipient(id, name, organ, bloodGroup);
  console.log(`Transaction sent: ${tx.hash}. Waiting for confirmation...`);
  await tx.wait();
  console.log(`✅ Recipient ${id} verified on-chain in transaction: ${tx.hash}`);
  return tx.hash;
}

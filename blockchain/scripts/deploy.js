import { ethers } from "ethers";
import fs from "fs";
import path from "path";
import "dotenv/config";

async function main() {
  console.log("Deploying OrganChain contract using standard Ethers...");

  const ALCHEMY_URL = process.env.ALCHEMY_URL;
  const PRIVATE_KEY = process.env.PRIVATE_KEY;

  if (!ALCHEMY_URL || !PRIVATE_KEY) {
    console.error("Error: ALCHEMY_URL or PRIVATE_KEY not found in .env");
    process.exit(1);
  }

  // Set up provider and signer
  const provider = new ethers.JsonRpcProvider(ALCHEMY_URL);
  
  // Ensure the private key starts with '0x'
  const formattedPrivateKey = PRIVATE_KEY.startsWith("0x") ? PRIVATE_KEY : `0x${PRIVATE_KEY}`;
  const signer = new ethers.Wallet(formattedPrivateKey, provider);

  const deployerAddress = await signer.getAddress();
  console.log(`Deployer address: ${deployerAddress}`);

  // Check balance before deploying
  const balance = await provider.getBalance(deployerAddress);
  console.log(`Deployer balance: ${ethers.formatEther(balance)} ETH`);

  if (balance === 0n) {
    console.error("Error: Deployer wallet has 0 ETH. Please add Sepolia ETH to continue.");
    process.exit(1);
  }

  // Load artifact
  const artifactPath = path.resolve("artifacts/contracts/OrganChain.sol/OrganChain.json");
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));

  // Create ContractFactory
  const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, signer);

  // Deploy contract
  const contract = await factory.deploy();
  console.log("Deploy transaction sent, waiting for confirmation...");
  
  await contract.waitForDeployment();
  const address = await contract.getAddress();

  console.log(`\n🎉 OrganChain deployed successfully!`);
  console.log(`Contract Address: ${address}\n`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

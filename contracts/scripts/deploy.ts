// Hardhat deployment script for contracts/contracts/MyToken.sol.
// Usage:
//   npx hardhat run scripts/deploy.ts --network bscTestnet
//
// Required env (see .env.example):
//   PRIVATE_KEY, BSC_TESTNET_RPC_URL (optional override), etc.
import { ethers, network } from "hardhat";

const NAME = process.env.TOKEN_NAME ?? "MemeForge Token";
const SYMBOL = process.env.TOKEN_SYMBOL ?? "MEME";
const DECIMALS = Number(process.env.TOKEN_DECIMALS ?? "18");
const SUPPLY = process.env.TOKEN_SUPPLY ?? "1000000000"; // whole units

async function main() {
  const [deployer] = await ethers.getSigners();
  const initial = ethers.parseUnits(SUPPLY, DECIMALS);

  console.log(`Deploying ${NAME} (${SYMBOL}) on ${network.name}`);
  console.log(`Deployer: ${await deployer.getAddress()}`);
  console.log(`Initial supply: ${SUPPLY} (${initial.toString()} base units)`);

  const Factory = await ethers.getContractFactory("MyToken");
  const token = await Factory.deploy(NAME, SYMBOL, DECIMALS, initial);
  await token.waitForDeployment();

  const addr = await token.getAddress();
  console.log(`✓ Deployed to: ${addr}`);
  console.log(`  tx: ${token.deploymentTransaction()?.hash}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

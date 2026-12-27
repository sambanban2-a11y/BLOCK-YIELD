
const hre = require("hardhat");

async function main() {
  console.log("================================");
  console.log("      BLOCK YIELD (BLKY)");
  console.log("================================");

  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying wallet:", deployer.address);

  const balance = await hre.ethers.provider.getBalance(
    deployer.address
  );

  console.log(
    "Wallet BNB balance:",
    hre.ethers.formatEther(balance),
    "BNB"
  );

  const BlockYield = await hre.ethers.getContractFactory(
    "BlockYield"
  );

  console.log("Deploying BLOCK YIELD contract...");

  const token = await BlockYield.deploy();

  await token.waitForDeployment();

  const contractAddress = await token.getAddress();

  const totalSupply = await token.totalSupply();

  const ownerBalance = await token.balanceOf(deployer.address);

  console.log("================================");
  console.log("DEPLOYMENT SUCCESSFUL");
  console.log("================================");
  console.log("Token Name:", await token.name());
  console.log("Token Symbol:", await token.symbol());
  console.log("Decimals:", await token.decimals());
  console.log("Total Supply:", hre.ethers.formatUnits(totalSupply, 18));
  console.log("Owner Balance:", hre.ethers.formatUnits(ownerBalance, 18));
  console.log("Contract Address:", contractAddress);
  console.log("Owner Wallet:", deployer.address);
  console.log("================================");

  console.log(
    "Network:",
    hre.network.name
  );
}

main().catch((error) => {
  console.error("Deployment failed:", error);
  process.exitCode = 1;
});

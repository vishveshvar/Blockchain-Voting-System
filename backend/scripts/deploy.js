const hre = require("hardhat");

async function main() {
  console.log("Deploying Election Contract...");

  const Election = await hre.ethers.getContractFactory("Election");

  const election = await Election.deploy();

  // Wait for deployment (Ethers v6)
  await election.waitForDeployment();

  console.log("==================================");
  console.log("Election Contract Deployed");
  console.log("Contract Address:", await election.getAddress());
  console.log("==================================");

  let tx = await election.addCandidate("Rahul Sharma");
  await tx.wait();

  tx = await election.addCandidate("Priya Menon");
  await tx.wait();

  console.log("✅ Candidates Added Successfully");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
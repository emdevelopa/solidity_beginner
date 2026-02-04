const { ethers } = require("hardhat");

async function main() {
  const deployerAddress = "0x66e469D9CBAD5d88F1257e48B9c82171547a6517";
  const nonce = 3;

  const predicted = ethers.getCreateAddress({
    from: deployerAddress,
    nonce: nonce,
  });

  console.log("Predicted contract address:", predicted);
}

main().catch(console.error);

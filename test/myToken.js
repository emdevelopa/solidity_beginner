const { expect } = require("chai");
const { formatUnits } = require("ethers");

describe("My Token", function () {
  let Token, token, owner, user;

  beforeEach(async () => {
    [owner, user] = await ethers.getSigners();

    Token = await ethers.getContractFactory("MyToken");
    token = await Token.deploy(1000);

    await token.waitForDeployment();
  });

  it("assign the owner balance", async () => {
      const ownerBalance = await token.balanceOf(owner.address);
      expect(await token.totalSupply()).to.equal(ownerBalance)
  });
    
    it("transfers tokens between acounts", async () => {
        await token.transfer(user.address, 100)

        const bal = await token.balanceOf(user.address)
        const bal2 = await token.balanceOf(owner.address);
        console.log("balance of user", bal);
        console.log("balance of owner", bal2);
        
    })
});

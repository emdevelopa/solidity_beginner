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
    expect(await token.totalSupply()).to.equal(ownerBalance);
  });

  it("transfers tokens between accounts", async () => {
    await token.transfer(user.address, 100);
    expect(await token.balanceOf(user.address)).to.equal(100);
  });

  it("reduces sender balance after transfer", async () => {
    await token.transfer(user.address, 200);

    expect(await token.balanceOf(owner.address)).to.equal(
      (await token.totalSupply()) - 200n,
    );
  });
});

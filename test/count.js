const { expect } = require("chai");

describe("Count", function () {
  let Counter, count, owner, user;

  beforeEach(async function () {
    [owner, user] = await ethers.getSigners();
    Counter = await ethers.getContractFactory("Count");
    count = await Counter.deploy(4);
    count.waitForDeployment();
  });

  it("set the deployer as owner", async () => {
    expect(await count.owner()).to.equal(owner.address);
  });

  it("Should check the initial value", async () => {
    expect(await count.count()).to.equal(4);
  });

  it("Should increment the count", async () => {
    await count.increment();
    expect(await count.count()).to.equal(5);
  });

  it("should decrement the count", async () => {
    const zeroCounter = await Counter.deploy(0);
    await zeroCounter.waitForDeployment();

    expect(zeroCounter.decrement()).to.be.revertedWith(
      "Count must be greater than zero",
    );
  });

//   it("emits event on increment", async function () {
//     await expect(count.increment())
//       .to.emit(count, "incremented")
//       .withArgs(5);
//   });

  it("shows event data manually", async function () {
    const tx = await count.increment();
    const tx2 = await count.decrement();
    const receipt = await tx.wait();
    const receipt2 = await tx2.wait();

    console.log("increment: ",receipt.logs);
    console.log("decrement: ",receipt2.logs);
  });
});

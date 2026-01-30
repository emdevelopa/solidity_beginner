const { expect } = require("chai")

describe("Count", function () {
    let Counter, count

    beforeEach(async () => {
        Counter = await ethers.getContractFactory("Count")
        count = await Counter.deploy(4)
        count.waitForDeployment()
    })

    it("Should check the initial value", async () => {
        expect(await count.count()).to.equal(4)
    })

    it("Should increment the count", async () => {
        await count.increment()
        expect(await count.count()).to.equal(9)
    })
})
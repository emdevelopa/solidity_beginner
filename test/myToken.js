const { expect } = require("chai")

describe("My Token", function () {
    let Token, token, owner, user

    beforeEach(async () => {
        [owner, user] = await ethers.getSigners();

        Token = await ethers.getContractFactory("MyToken")
        token = Token.deploy()
    })
})
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Count{
    uint public count;

    constructor(uint _start){
        count = _start;
    }

    function increment() public{
        count += 1;
    }

    function decrement() public {
        require(count > 0, "Count must be greater than zero");

        count -= 1;
    }
}
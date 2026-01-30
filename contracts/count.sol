// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Count{
    uint public count;
    address public owner;

    constructor(uint _start){
        count = _start;
        owner = msg.sender;
    }

    event incremented(uint newcount);
    event decremented(uint newcount);

    modifier _onlyOwner(){
        require(owner == msg.sender, "not the owner");
        _;
    }

    function increment() public _onlyOwner(){
        count += 1;

        emit incremented(count);
    }

    function decrement() public _onlyOwner(){
        require(count > 0, "Count must be greater than zero");

        count -= 1;

        emit decremented(count);
    }
}
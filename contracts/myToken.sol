// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract MyToken{
    string public name = "Good Token";
    string public symbol = "GDT";
    uint8 public decimals = 18;
    address public owner;
    

    uint256 public totalSupply;

    mapping(address => uint) public balanceOf;

    event Transfer(address indexed from, address indexed to, uint indexed value);

    constructor(uint _initialSupply){
        totalSupply = _initialSupply * (10 ** decimals);

        balanceOf[msg.sender] = totalSupply;

        emit Transfer(address(0), msg.sender, totalSupply);
        
        owner = msg.sender;
    }

    function transfer(address _to, uint _value) public returns (bool){
        require(balanceOf[msg.sender] > _value, "Not enough Token");
        require(_to != address(0), "not a valid address");

        balanceOf[msg.sender] -= _value;
        balanceOf[_to] += _value;

        emit Transfer(msg.sender, _to, _value);
        return true;

    }
}
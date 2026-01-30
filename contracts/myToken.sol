// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract MyToken{
    string public name = "My Token";
    string public symbol = "MTK";
    uint8 public decimals = 18;

    uint256 public totalSupply;

    mapping(address => uint) public balanceOf;

    event Transfer(address indexed from, address indexed to, uint indexed value);

}
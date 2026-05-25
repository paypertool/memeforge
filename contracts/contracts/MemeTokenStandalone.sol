// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title MemeToken (standalone)
 * @notice Self-contained ERC20 implementation. No external imports — used to
 *         precompile bytecode that ships with the MemeForge frontend so users
 *         can deploy tokens without setting up Hardhat.
 *
 *         Behavior is identical to OpenZeppelin's ERC20 + Ownable:
 *          - Constructor mints `_initialSupply` BASE UNITS (already scaled by
 *            10^decimals) to the deployer. Callers must pre-multiply, e.g.
 *            `parseUnits("1000000000", 18)` for 1B whole tokens at 18 decimals.
 *          - Deployer becomes the owner.
 *          - Configurable decimals (max 18).
 *          - Standard ERC20 events / interface.
 *
 *         For production launches, prefer compiling `MyToken.sol` (which uses
 *         OpenZeppelin) via Hardhat — see contracts/README.md.
 */
contract MemeToken {
    string public name;
    string public symbol;
    uint8 public immutable decimals;
    uint256 public totalSupply;
    address public owner;

    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);

    error InsufficientBalance();
    error InsufficientAllowance();
    error ZeroAddress();
    error NotOwner();
    error DecimalsTooLarge();

    modifier onlyOwner() {
        if (msg.sender != owner) revert NotOwner();
        _;
    }

    constructor(
        string memory _name,
        string memory _symbol,
        uint8 _decimals,
        uint256 _initialSupply
    ) {
        if (_decimals > 18) revert DecimalsTooLarge();
        name = _name;
        symbol = _symbol;
        decimals = _decimals;
        owner = msg.sender;
        totalSupply = _initialSupply;
        balanceOf[msg.sender] = _initialSupply;
        emit Transfer(address(0), msg.sender, _initialSupply);
        emit OwnershipTransferred(address(0), msg.sender);
    }

    function transfer(address to, uint256 value) external returns (bool) {
        _transfer(msg.sender, to, value);
        return true;
    }

    function approve(address spender, uint256 value) external returns (bool) {
        allowance[msg.sender][spender] = value;
        emit Approval(msg.sender, spender, value);
        return true;
    }

    function transferFrom(address from, address to, uint256 value) external returns (bool) {
        uint256 allowed = allowance[from][msg.sender];
        if (allowed < value) revert InsufficientAllowance();
        if (allowed != type(uint256).max) {
            allowance[from][msg.sender] = allowed - value;
        }
        _transfer(from, to, value);
        return true;
    }

    function transferOwnership(address newOwner) external onlyOwner {
        if (newOwner == address(0)) revert ZeroAddress();
        emit OwnershipTransferred(owner, newOwner);
        owner = newOwner;
    }

    function renounceOwnership() external onlyOwner {
        emit OwnershipTransferred(owner, address(0));
        owner = address(0);
    }

    function _transfer(address from, address to, uint256 value) internal {
        if (to == address(0)) revert ZeroAddress();
        uint256 bal = balanceOf[from];
        if (bal < value) revert InsufficientBalance();
        unchecked { balanceOf[from] = bal - value; }
        balanceOf[to] += value;
        emit Transfer(from, to, value);
    }
}

// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title MyToken
 * @notice Minimal, ownable ERC20 used by the MemeForge launcher.
 * @dev The entire `initialSupply` is minted to the deployer. `initialSupply`
 *      is expressed in BASE UNITS (already scaled by 10^decimals). Callers
 *      should pre-multiply, e.g. `parseUnits("1000000000", 18)` for 1B whole
 *      tokens at 18 decimals. The deployer becomes the owner.
 */
contract MyToken is ERC20, Ownable {
    uint8 private immutable _customDecimals;

    constructor(
        string memory name_,
        string memory symbol_,
        uint8 decimals_,
        uint256 initialSupply
    ) ERC20(name_, symbol_) Ownable(msg.sender) {
        require(decimals_ <= 18, "decimals > 18");
        _customDecimals = decimals_;
        _mint(msg.sender, initialSupply);
    }

    function decimals() public view override returns (uint8) {
        return _customDecimals;
    }
}

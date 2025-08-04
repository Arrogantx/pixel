// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/utils/math/SafeMath.sol";

contract ArenaTipPool is Ownable {
    using SafeMath for uint256;

    IERC20 public arenaToken; // Address of the Arena social token
    address public platformTreasuryAddress;

    event Tipped(address indexed arenaId, address indexed from, uint256 amount);
    event FundsWithdrawn(address indexed to, uint256 amount);

    constructor(address _arenaTokenAddress, address _platformTreasuryAddress) Ownable(msg.sender) {
        require(_arenaTokenAddress != address(0), "Arena token address cannot be zero");
        require(_platformTreasuryAddress != address(0), "Platform treasury address cannot be zero");
        arenaToken = IERC20(_arenaTokenAddress);
        platformTreasuryAddress = _platformTreasuryAddress;
    }

    function setArenaTokenAddress(address _arenaTokenAddress) public onlyOwner {
        require(_arenaTokenAddress != address(0), "Arena token address cannot be zero");
        arenaToken = IERC20(_arenaTokenAddress);
    }

    function setPlatformTreasuryAddress(address _platformTreasuryAddress) public onlyOwner {
        require(_platformTreasuryAddress != address(0), "Platform treasury address cannot be zero");
        platformTreasuryAddress = _platformTreasuryAddress;
    }

    function tipArenaUser(address _arenaId, uint256 _amount) public {
        require(_arenaId != address(0), "Arena ID cannot be zero");
        require(_amount > 0, "Tip amount must be positive");

        // Transfer Arena tokens from the sender to this contract
        require(arenaToken.transferFrom(msg.sender, address(this), _amount), "Token transfer failed");

        // For simplicity, we'll directly transfer to the Arena ID.
        // In a more complex system, this might involve a claimable balance or a distribution mechanism.
        require(arenaToken.transfer(_arenaId, _amount), "Failed to transfer tip to Arena user");

        emit Tipped(_arenaId, msg.sender, _amount);
    }

    // Function to withdraw any accidental ERC20 tokens sent to this contract
    function withdrawERC20(IERC20 _token, address _to, uint256 _amount) public onlyOwner {
        require(_to != address(0), "Recipient address cannot be zero");
        require(_amount > 0, "Amount must be positive");
        require(_token.transfer(_to, _amount), "ERC20 withdrawal failed");
        emit FundsWithdrawn(_to, _amount);
    }

    // Function to withdraw any accidental AVAX sent to this contract
    function withdrawAVAX(address payable _to, uint256 _amount) public onlyOwner {
        require(_to != address(0), "Recipient address cannot be zero");
        require(_amount > 0, "Amount must be positive");
        _to.transfer(_amount);
        emit FundsWithdrawn(_to, _amount);
    }
}
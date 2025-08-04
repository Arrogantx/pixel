// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/math/SafeMath.sol";
import "@openzeppelin/contracts/utils/Address.sol";

contract ArenaRewardsSplitter is Ownable {
    using SafeMath for uint256;
    using Address for address payable;

    address public arenaCanvasManagerAddress;
    address public platformTreasuryAddress;
    uint256 public constant PLATFORM_FEE_PERCENTAGE = 10; // 10%

    mapping(address => uint256) public claimableBalances; // Arena ID => claimable AVAX

    event RevenueReceived(uint256 amount);
    event FundsClaimed(address indexed claimant, uint256 amount);

    constructor(address _platformTreasuryAddress, address _arenaCanvasManagerAddress) Ownable(msg.sender) {
        require(_platformTreasuryAddress != address(0), "Platform treasury address cannot be zero");
        require(_arenaCanvasManagerAddress != address(0), "Arena Canvas Manager address cannot be zero");
        platformTreasuryAddress = _platformTreasuryAddress;
        arenaCanvasManagerAddress = _arenaCanvasManagerAddress;
    }

    function setPlatformTreasuryAddress(address _platformTreasuryAddress) public onlyOwner {
        require(_platformTreasuryAddress != address(0), "Platform treasury address cannot be zero");
        platformTreasuryAddress = _platformTreasuryAddress;
    }

    function setArenaCanvasManagerAddress(address _arenaCanvasManagerAddress) public onlyOwner {
        require(_arenaCanvasManagerAddress != address(0), "Arena Canvas Manager address cannot be zero");
        arenaCanvasManagerAddress = _arenaCanvasManagerAddress;
    }

    // This function receives AVAX from the NFT minting process
    receive() external payable {
        emit RevenueReceived(msg.value);
    }

    function distributeRevenue(
        address[] memory _contributors,
        uint256[] memory _contributorPixelCounts,
        uint256[] memory _arenaRanks, // Assuming Arena Rank is provided by an oracle or trusted source
        uint256 _totalRevenue
    ) public onlyOwner {
        // Only the owner (or a trusted backend/contract) can call this
        require(_contributors.length == _contributorPixelCounts.length, "Contributor arrays mismatch");
        require(_contributors.length == _arenaRanks.length, "Contributor and rank arrays mismatch");
        require(_totalRevenue > 0, "Total revenue must be positive");

        uint256 platformFee = _totalRevenue.mul(PLATFORM_FEE_PERCENTAGE).div(100);
        uint256 contributorsShare = _totalRevenue.sub(platformFee);

        // Send platform fee to treasury
        payable(platformTreasuryAddress).transfer(platformFee);

        uint256 totalWeightedContribution = 0;
        for (uint256 i = 0; i < _contributors.length; i++) {
            // Weighted by pixel count * Arena Rank
            totalWeightedContribution = totalWeightedContribution.add(_contributorPixelCounts[i].mul(_arenaRanks[i]));
        }

        if (totalWeightedContribution > 0) {
            for (uint256 i = 0; i < _contributors.length; i++) {
                uint256 contributorWeightedShare = _contributorPixelCounts[i].mul(_arenaRanks[i]);
                uint256 share = contributorsShare.mul(contributorWeightedShare).div(totalWeightedContribution);
                claimableBalances[_contributors[i]] = claimableBalances[_contributors[i]].add(share);
            }
        }
    }

    function claimFunds() public {
        uint256 amount = claimableBalances[msg.sender];
        require(amount > 0, "No claimable funds");

        claimableBalances[msg.sender] = 0;
        payable(msg.sender).transfer(amount);

        emit FundsClaimed(msg.sender, amount);
    }

    function getClaimableBalance(address _contributor) public view returns (uint256) {
        return claimableBalances[_contributor];
    }
}
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract ArenaNFT is ERC721, Ownable {
    using Counters for Counters.Counter;

    Counters.Counter private _tokenIdCounter;
    address public canvasManagerAddress;

    struct NFTMetadata {
        uint256 canvasId;
        string ipfsHash; // IPFS hash of the final image
        string date;
        address[] contributors;
        uint256[] contributorPixelCounts;
        uint256[] contributorAvaxSpent;
        string colorPalette;
        uint256 totalPaintedPixels;
    }

    mapping(uint256 => NFTMetadata) public nftMetadata; // tokenId => metadata

    event NFTMinted(uint256 indexed tokenId, uint256 indexed canvasId, address indexed minter, string ipfsHash);

    constructor(address _canvasManagerAddress) ERC721("ArenaPaintNFT", "APNFT") Ownable(msg.sender) {
        canvasManagerAddress = _canvasManagerAddress;
    }

    function setCanvasManagerAddress(address _canvasManagerAddress) public onlyOwner {
        canvasManagerAddress = _canvasManagerAddress;
    }

    function mintToContributors(
        uint256 _canvasId,
        string memory _ipfsHash,
        string memory _date,
        address[] memory _contributors,
        uint256[] memory _contributorPixelCounts,
        uint256[] memory _contributorAvaxSpent,
        string memory _colorPalette,
        uint256 _totalPaintedPixels
    ) public onlyOwner returns (uint256) {
        // In a real scenario, this would be called by the CanvasManager or a trusted backend
        // after the canvas is locked and the image is stored off-chain.
        // We're making it onlyOwner for simplicity in this example.

        _tokenIdCounter.increment();
        uint256 newTokenId = _tokenIdCounter.current();

        _safeMint(msg.sender, newTokenId); // Mints to the owner for now, will be distributed later

        nftMetadata[newTokenId] = NFTMetadata({
            canvasId: _canvasId,
            ipfsHash: _ipfsHash,
            date: _date,
            contributors: _contributors,
            contributorPixelCounts: _contributorPixelCounts,
            contributorAvaxSpent: _contributorAvaxSpent,
            colorPalette: _colorPalette,
            totalPaintedPixels: _totalPaintedPixels
        });

        emit NFTMinted(newTokenId, _canvasId, msg.sender, _ipfsHash);

        return newTokenId;
    }

    function _baseURI() internal pure override returns (string memory) {
        return "ipfs://"; // Base URI for IPFS
    }
}
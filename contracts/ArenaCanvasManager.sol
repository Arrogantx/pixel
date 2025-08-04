// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract ArenaCanvasManager is Ownable {
    using Counters for Counters.Counter;

    struct Canvas {
        uint256 id;
        uint256 width;
        uint256 height;
        uint256 pixelCost; // Cost per pixel in AVAX (wei)
        uint256 startTime;
        uint256 endTime;
        bool locked;
        mapping(uint256 => mapping(uint256 => address)) pixels; // x => y => owner
        mapping(address => uint256) contributorPixelCount; // Arena ID => pixel count
        mapping(address => uint256) contributorAvaxSpent; // Arena ID => AVAX spent
    }

    Counters.Counter private _canvasIds;
    mapping(uint256 => Canvas) public canvases;
    uint256 public currentCanvasId;

    event CanvasStarted(uint256 indexed canvasId, uint256 width, uint256 height, uint256 pixelCost, uint256 startTime);
    event PixelPainted(uint256 indexed canvasId, uint256 x, uint256 y, address indexed painter, uint256 color, uint256 cost);
    event CanvasEnded(uint256 indexed canvasId, uint256 endTime);

    constructor() Ownable(msg.sender) {}

    function startCanvas(uint256 _width, uint256 _height, uint256 _pixelCost) public onlyOwner {
        require(_width > 0 && _height > 0, "Canvas dimensions must be positive");
        require(_pixelCost > 0, "Pixel cost must be positive");
        require(!canvases[currentCanvasId].locked, "Current canvas must be locked before starting a new one");

        _canvasIds.increment();
        currentCanvasId = _canvasIds.current();

        Canvas storage newCanvas = canvases[currentCanvasId];
        newCanvas.id = currentCanvasId;
        newCanvas.width = _width;
        newCanvas.height = _height;
        newCanvas.pixelCost = _pixelCost;
        newCanvas.startTime = block.timestamp;
        newCanvas.locked = false;

        emit CanvasStarted(currentCanvasId, _width, _height, _pixelCost, block.timestamp);
    }

    function paintPixel(uint256 _canvasId, uint256 _x, uint256 _y, uint256 _color) public payable {
        Canvas storage canvas = canvases[_canvasId];
        require(canvas.id == _canvasId, "Canvas does not exist");
        require(!canvas.locked, "Canvas is locked");
        require(_x < canvas.width && _y < canvas.height, "Coordinates out of bounds");
        require(msg.value >= canvas.pixelCost, "Insufficient AVAX to paint pixel");

        // Transfer excess AVAX back to the sender if any
        if (msg.value > canvas.pixelCost) {
            payable(msg.sender).transfer(msg.value - canvas.pixelCost);
        }

        canvas.pixels[_x][_y] = msg.sender; // Store the address of the painter
        canvas.contributorPixelCount[msg.sender]++;
        canvas.contributorAvaxSpent[msg.sender] += canvas.pixelCost;

        emit PixelPainted(_canvasId, _x, _y, msg.sender, _color, canvas.pixelCost);
    }

    function endCanvas(uint256 _canvasId) public onlyOwner {
        Canvas storage canvas = canvases[_canvasId];
        require(canvas.id == _canvasId, "Canvas does not exist");
        require(!canvas.locked, "Canvas is already locked");

        canvas.endTime = block.timestamp;
        canvas.locked = true;

        emit CanvasEnded(_canvasId, block.timestamp);
    }

    function getPixelOwner(uint256 _canvasId, uint256 _x, uint256 _y) public view returns (address) {
        return canvases[_canvasId].pixels[_x][_y];
    }

    function getContributorPixelCount(uint256 _canvasId, address _contributor) public view returns (uint256) {
        return canvases[_canvasId].contributorPixelCount[_contributor];
    }

    function getContributorAvaxSpent(uint256 _canvasId, address _contributor) public view returns (uint256) {
        return canvases[_canvasId].contributorAvaxSpent[_contributor];
    }
}
"use client";

import React, { useRef, useEffect, useState } from 'react';
import { useWriteContract, useWaitForTransactionReceipt, useAccount } from 'wagmi';
import { parseEther } from 'viem';
import { ARENA_CANVAS_MANAGER_ADDRESS, ARENA_CANVAS_MANAGER_ABI } from '../constants/contracts';

interface CanvasProps {
  width: number;
  height: number;
  pixelSize?: number; // 1px, 3px, 5px brush
}

const Canvas: React.FC<CanvasProps> = ({ width, height, pixelSize = 1 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hoveredPixel, setHoveredPixel] = useState<{ x: number; y: number } | null>(null);
  const [selectedPixels, setSelectedPixels] = useState<Map<string, string>>(new Map()); // Stores "x,y" -> color
  const [pixels, setPixels] = useState<Map<string, string>>(new Map()); // Stores "x,y" -> color of already painted pixels
  const [selectedColor, setSelectedColor] = useState<string>("#000000"); // Default to black

  const { address } = useAccount();
  const { data: hash, writeContract } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash,
    });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const context = canvas.getContext('2d');
      if (context) {
        // Clear canvas
        context.clearRect(0, 0, width * pixelSize, height * pixelSize);

        // Redraw all existing pixels
        pixels.forEach((color, key) => {
          const [x, y] = key.split(',').map(Number);
          context.fillStyle = color;
          context.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
        });

        // Draw selected pixels preview
        selectedPixels.forEach((color, key) => {
          const [x, y] = key.split(',').map(Number);
          context.fillStyle = color; // Use the selected color for preview
          context.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
        });

        // Draw hovered pixel preview (if not already selected)
        if (hoveredPixel && !selectedPixels.has(`${hoveredPixel.x},${hoveredPixel.y}`)) {
          context.fillStyle = 'rgba(0, 0, 255, 0.5)'; // Blue transparent for hover preview
          context.fillRect(hoveredPixel.x * pixelSize, hoveredPixel.y * pixelSize, pixelSize, pixelSize);
        }

        // Draw grid
        context.strokeStyle = 'rgba(0, 0, 0, 0.1)'; // Light transparent grid
        context.lineWidth = 0.5;
        for (let i = 0; i <= width; i++) {
          context.beginPath();
          context.moveTo(i * pixelSize, 0);
          context.lineTo(i * pixelSize, height * pixelSize);
          context.stroke();
        }
        for (let i = 0; i <= height; i++) {
          context.beginPath();
          context.moveTo(0, i * pixelSize);
          context.lineTo(width * pixelSize, i * pixelSize);
          context.stroke();
        }
      }
    }
  }, [width, height, pixels, pixelSize, hoveredPixel, selectedPixels]);

  const getGridCoordinates = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = Math.floor((event.clientX - rect.left) * scaleX / pixelSize);
    const y = Math.floor((event.clientY - rect.top) * scaleY / pixelSize);
    return { x, y };
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const { x, y } = getGridCoordinates(event);
    setHoveredPixel({ x, y });
  };

  const handleMouseOut = () => {
    setHoveredPixel(null);
  };

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const { x, y } = getGridCoordinates(event);
    const key = `${x},${y}`;
    setSelectedPixels(prev => {
      const newSelection = new Map(prev);
      if (newSelection.has(key)) {
        newSelection.delete(key); // Deselect if already selected
      } else {
        newSelection.set(key, selectedColor); // Select with current color
      }
      return newSelection;
    });
  };

  const handlePaintPixels = async () => {
    if (!address) {
      console.log("Please connect your wallet to paint.");
      return;
    }
    if (selectedPixels.size === 0) {
      console.log("Please select at least one pixel to paint.");
      return;
    }

    // Placeholder for current canvas ID and pixel cost
    const currentCanvasId = 1; // Example canvas ID
    const pixelCost = parseEther("0.00001"); // Example cost in AVAX (wei)

    // Note: Current smart contract only supports single pixel painting.
    // For batching, a new smart contract function would be needed.
    // Simulating batching by sending individual transactions for each selected pixel.

    for (const [key, color] of selectedPixels.entries()) {
      const [x, y] = key.split(',').map(Number);
      try {
        await writeContract({
          address: ARENA_CANVAS_MANAGER_ADDRESS,
          abi: ARENA_CANVAS_MANAGER_ABI,
          functionName: 'paintPixel',
          args: [BigInt(currentCanvasId), BigInt(x), BigInt(y), BigInt(parseInt(color.substring(1), 16))], // Convert hex color to uint256
          value: pixelCost,
        });

        // Update local state after successful transaction
        setPixels(prevPixels => {
          const newPixels = new Map(prevPixels);
          newPixels.set(key, color);
          return newPixels;
        });
        console.log(`Attempting to paint pixel at (${x}, ${y}) with color ${color}`);
      } catch (error) {
        console.error(`Error painting pixel at (${x}, ${y}):`, error);
        // Stop if any transaction fails, or implement retry logic
        break;
      }
    }
    setSelectedPixels(new Map()); // Clear selected pixels after attempting to paint
  };

  const handleClearSelection = () => {
    setSelectedPixels(new Map());
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center space-x-4 mb-4">
        <label htmlFor="color-picker">Choose Color:</label>
        <input
          type="color"
          id="color-picker"
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          className="w-10 h-10 rounded-md border-none cursor-pointer"
        />
      </div>
      <canvas
        ref={canvasRef}
        width={width * pixelSize}
        height={height * pixelSize}
        className="border border-gray-300 cursor-crosshair"
        onMouseMove={handleMouseMove}
        onMouseOut={handleMouseOut}
        onClick={handleCanvasClick}
        style={{ width: `${width * pixelSize}px`, height: `${height * pixelSize}px` }} // Scale canvas visually
      />
      <div className="flex space-x-4 mt-4">
        <button
          onClick={handlePaintPixels}
          disabled={selectedPixels.size === 0 || isConfirming || !address}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isConfirming ? "Painting..." : `Paint ${selectedPixels.size} Pixel(s)`}
        </button>
        <button
          onClick={handleClearSelection}
          disabled={selectedPixels.size === 0}
          className="px-6 py-3 bg-gray-300 text-gray-800 rounded-lg shadow-md hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Clear Selection
        </button>
      </div>
      {hash && (
        <p className="text-sm text-gray-500 mt-2">
          Transaction Hash: <a href={`https://snowtrace.io/tx/${hash}`} target="_blank" rel="noopener noreferrer" className="underline">
            {hash}
          </a>
        </p>
      )}
      {isConfirmed && <p className="text-green-500 mt-2">Pixel(s) Painted Successfully!</p>}
      {!address && <p className="text-red-500 mt-2">Connect your wallet to paint.</p>}
      {address && selectedPixels.size === 0 && <p className="text-blue-500 mt-2">Click on pixels to select them for painting.</p>}
    </div>
  );
};

export default Canvas;
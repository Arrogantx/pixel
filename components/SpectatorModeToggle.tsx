"use client";

import React, { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface SpectatorModeToggleProps {
  onToggle: (isSpectator: boolean) => void;
}

const SpectatorModeToggle: React.FC<SpectatorModeToggleProps> = ({ onToggle }) => {
  const [isSpectator, setIsSpectator] = useState(false);

  const handleToggle = (checked: boolean) => {
    setIsSpectator(checked);
    onToggle(checked);
  };

  return (
    <div className="flex items-center space-x-2">
      <Switch id="spectator-mode" checked={isSpectator} onCheckedChange={handleToggle} />
      <Label htmlFor="spectator-mode">Spectator Mode</Label>
    </div>
  );
};

export default SpectatorModeToggle;
"use client";

import React, { ReactNode } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface ToolTipProps {
  text: string; // The text to display in the tooltip
  children: ReactNode; // The element to wrap the tooltip around
}

export const ToolTip: React.FC<ToolTipProps> = ({ text, children }) => {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger className="inline-flex">{children}</TooltipTrigger>
        <TooltipContent>
          <p>{text}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

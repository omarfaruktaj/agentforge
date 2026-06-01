"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AIProviderOption } from "../types";
import { PROVIDER_LABELS, AVAILABLE_MODELS } from "../types";

interface ProviderSelectProps {
  provider: AIProviderOption;
  model: string;
  onProviderChange: (provider: AIProviderOption) => void;
  onModelChange: (model: string) => void;
}

export function ProviderSelect({
  provider,
  model,
  onProviderChange,
  onModelChange,
}: ProviderSelectProps) {
  const models = AVAILABLE_MODELS[provider];

  return (
    <div className="flex items-center gap-2">
      <Select
        value={provider}
        onValueChange={(v) => onProviderChange(v as AIProviderOption)}
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Provider" />
        </SelectTrigger>
        <SelectContent>
          {(Object.keys(PROVIDER_LABELS) as AIProviderOption[]).map((p) => (
            <SelectItem key={p} value={p}>
              {PROVIDER_LABELS[p]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={model} onValueChange={onModelChange}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Model" />
        </SelectTrigger>
        <SelectContent>
          {models.map((m) => (
            <SelectItem key={m} value={m}>
              {m}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

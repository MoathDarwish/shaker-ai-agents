import { cn } from "../lib/utils";
import { AGENTS } from "../data/agents";
import type { AgentTool, VoiceAssistantTheme } from "../types";
import AgentCard from "./AgentCard";

interface AgentGridProps {
  theme?: VoiceAssistantTheme;
  apiKey?: string;
  tools?: AgentTool[];
  voiceEnablement?: boolean;
  apiEnv?: "dev" | "prod";
  className?: string;
}

export default function AgentGrid({
  theme,
  apiKey,
  tools,
  voiceEnablement = false,
  apiEnv,
  className
}: Readonly<AgentGridProps>) {
  return (
    <div
      className={cn(
        "grid w-full grid-cols-1 gap-4 px-2 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-4 lg:gap-y-2 lg:max-w-[720px]",
        className
      )}
    >
      {AGENTS.map((agent) => (
        <AgentCard
          key={agent.id}
          agent={agent}
          theme={theme}
          apiKey={apiKey}
          tools={tools}
          voiceEnablement={voiceEnablement}
          apiEnv={apiEnv}
        />
      ))}
    </div>
  );
}

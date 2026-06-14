import type { AgentDefinition } from "../data/agents";
import type { AgentTool, VoiceAssistantTheme } from "../types";
import VoiceAssistant from "./VoiceAssistant/VoiceAssistant";

interface AgentCardProps {
  agent: AgentDefinition;
  theme?: VoiceAssistantTheme;
  apiKey?: string;
  tools?: AgentTool[];
  voiceEnablement?: boolean;
  apiEnv?: "dev" | "prod";
}

export default function AgentCard({
  agent,
  theme,
  apiKey,
  tools,
  voiceEnablement = false,
  apiEnv
}: Readonly<AgentCardProps>) {
  return (
    <VoiceAssistant
      theme={theme}
      agentId={agent.agentId}
      apiKey={apiKey}
      label={agent.label}
      avatarSrc={agent.avatarSrc}
      avatarAlt={`${agent.name} AI assistant profile photo`}
      tools={tools}
      voiceEnablement={voiceEnablement}
      apiEnv={apiEnv}
    />
  );
}

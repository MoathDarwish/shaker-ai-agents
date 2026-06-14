import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

import type { AgentTool, VoiceAssistantTheme } from "../../types";
import { FollowerPointerRoot } from "../ui/FollowerPointer";
import useVoiceAgent from "./hooks/useVoiceAgent";
import StartCallButton from "./StartCallButton";
import { ThemedBarVisualizer } from "./ThemedBarVisualizer";

const ANIMATION_VARIANTS = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 },
  transition: { duration: 0.5 }
};

interface VoiceAssistantProps {
  theme?: VoiceAssistantTheme;
  agentId?: string;
  apiKey?: string;
  label?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  tools?: AgentTool[];
  voiceEnablement?: boolean;
  apiEnv?: "dev" | "prod";
}

const VoiceAssistant: React.FC<VoiceAssistantProps> = ({
  theme,
  agentId,
  apiKey,
  label = "CLICK TO TALK",
  avatarSrc,
  avatarAlt,
  tools,
  voiceEnablement = false,
  apiEnv
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const handleMouseEnter = useCallback(() => setIsHovered(true), []);
  const handleMouseLeave = useCallback(() => setIsHovered(false), []);

  const { agentState, startCall, endCall, isCallActive, audioTrackRef, remoteAudioStream } = useVoiceAgent({
    agentId,
    apiKey,
    tools,
    voiceEnablement,
    apiEnv
  });
  const remoteAudioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audioEl = remoteAudioRef.current;
    if (!audioEl) return;
    audioEl.muted = false;
    audioEl.volume = 1;

    if (remoteAudioStream) {
      audioEl.srcObject = remoteAudioStream;
      void audioEl.play().catch((error) => {
        console.warn("Remote audio autoplay failed:", error);
      });
      return;
    }

    audioEl.srcObject = null;
  }, [remoteAudioStream]);

  const handleStartCall = useCallback(() => {
    startCall();
  }, [startCall]);

  const handleEndCall = useCallback(() => {
    endCall();
  }, [endCall]);

  const renderCallContainer = () => {
    const common = {
      className: "relative flex h-full cursor-none flex-col items-center justify-center focus:outline-none",
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onClick: isCallActive ? handleEndCall : handleStartCall,
      role: "button" as const,
      tabIndex: 0,
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          isCallActive ? handleEndCall() : handleStartCall();
        }
      }
    };

    return (
      <div {...common}>
        <AnimatePresence mode="wait">
          {isCallActive ? (
            <motion.div
              key="bar-visualizer"
              {...ANIMATION_VARIANTS}
              layout
              className="flex h-[260px] w-full cursor-none flex-col items-center space-y-4 md:h-[300px]"
            >
              <ThemedBarVisualizer
                state={agentState}
                trackRef={audioTrackRef}
                barCount={5}
                theme={theme?.barVisualizerTheme}
              />
            </motion.div>
          ) : (
            <motion.div
              key="start-call"
              {...ANIMATION_VARIANTS}
              layout
              className="flex h-[260px] flex-col items-center justify-center md:h-[300px]"
            >
              <StartCallButton
                onClick={handleStartCall}
                isHovered={isHovered}
                theme={theme?.buttonTheme}
                avatarSrc={avatarSrc}
                avatarAlt={avatarAlt}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="flex w-full flex-col items-center">
      <audio ref={remoteAudioRef} autoPlay playsInline />
      <FollowerPointerRoot
        title={isCallActive ? "CLICK TO END CALL" : "CLICK TO TALK"}
        className="h-full w-full"
        theme={theme}
        label={isCallActive ? "END CALL" : label}
        destructive={isCallActive}
      >
        {renderCallContainer()}
      </FollowerPointerRoot>
    </div>
  );
};

export default VoiceAssistant;

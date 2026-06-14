import { motion, type Variants } from "framer-motion";
import React, { useMemo } from "react";

import { cn } from "../../lib/utils";
import type { StartCallButtonTheme } from "../../types";

// Default theme (current green theme)
const defaultTheme: StartCallButtonTheme = {
  primaryColor: "#97DE00",
  secondaryColor: "#C8FF52",
  shadowColor: "rgba(151,222,0,0.5)",
  shadowRotateAnimationFromColor: "rgba(151,222,0,0.7)",
  shadowRotateAnimationToColor: "rgba(151,222,0,0.3)",
  gradientStop: 50,
  circleColors: {
    outer: "#97DE0030",
    inner: "#97DE0070"
  }
};

// Define Props Interface
interface StartCallButtonProps {
  onClick: () => void;
  isHovered: boolean;
  theme?: StartCallButtonTheme;
  avatarSrc?: string;
  avatarAlt?: string;
}

const additionalCircleVariants: Variants = {
  notHovered: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.1
    }
  },
  hovered: (custom: { x: number; delay: number }) => ({
    x: custom.x,
    opacity: 1,
    transition: {
      delay: custom.delay || 0,
      duration: 0.1
    }
  })
};

const centralCircleVariants: Variants = {
  hovered: {
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeInOut"
    }
  },
  notHovered: {
    scale: 0.9,
    transition: {
      duration: 1,
      ease: "easeInOut"
    }
  }
};

const StartCallButton: React.FC<StartCallButtonProps> = ({
  onClick,
  isHovered,
  theme = defaultTheme,
  avatarSrc,
  avatarAlt = "Agent avatar"
}) => {
  const additionalCircles = useMemo(
    () => [
      { x: 104, delay: 0.1, background: theme.circleColors.outer, zIndex: 15 },
      { x: 52, delay: 0.15, background: theme.circleColors.inner, zIndex: 20 },
      { x: -52, delay: 0.15, background: theme.circleColors.inner, zIndex: 20 },
      { x: -104, delay: 0.1, background: theme.circleColors.outer, zIndex: 15 }
    ],
    [theme]
  );

  // Destructure gradientBorder from theme
  const { gradientBorder } = theme;

  return (
    <motion.button
      className="relative flex h-[100px] w-[100px] cursor-none items-center justify-center md:h-[122px] md:w-[122px] xl:h-[144px] xl:w-[144px]"
      onClick={onClick}
      initial="notHovered"
      animate={isHovered ? "hovered" : "notHovered"}
      whileTap={{ scale: 0.95 }}
      aria-label="Start voice call with AI assistant"
      style={
        {
          position: "relative",
          "--start-call-button-shadow-color-from": theme.shadowRotateAnimationFromColor,
          "--start-call-button-shadow-color-to": theme.shadowRotateAnimationToColor
        } as React.CSSProperties
      }
    >
      {additionalCircles.map((circle, index) => (
        <motion.div
          key={index}
          className="absolute h-[calc(100%-20px)] w-[calc(100%-20px)]"
          style={{
            borderRadius: "50%",
            background: circle.background,
            zIndex: circle.zIndex,
            position: "absolute",
            transition: "transform 1.25s cubic-bezier(0.09, 1.04, 0.245, 1.055)",
            willChange: "transform, opacity"
          }}
          custom={{ x: circle.x, delay: circle.delay }}
          variants={additionalCircleVariants}
        />
      ))}

      <div className="absolute z-30 flex h-full w-full animate-floating-animation items-center justify-center">
        {gradientBorder && (
          <div
            className={"absolute z-20 h-full w-full animate-spin-slow rounded-full"}
            style={{
              background: `linear-gradient(to bottom, ${gradientBorder.from}, ${gradientBorder.via}, ${gradientBorder.to})`
            }}
          />
        )}

        <div
          className={cn(
            "relative z-30 flex h-full w-full animate-start-call-button-animation items-center justify-center rounded-full bg-white filter will-change-transform",
            `drop-shadow-[0_0_45px_${theme.shadowColor}]`,
            gradientBorder && "h-[calc(100%-8px)] w-[calc(100%-8px)]"
          )}
          style={{
            backgroundImage: `radial-gradient(at 76% 31%, ${theme.primaryColor} 0px, transparent ${theme.gradientStop}%), radial-gradient(at 20% 81%, ${theme.secondaryColor} 0px, transparent ${theme.gradientStop}%)`,
            backgroundSize: "300% 300%"
          }}
        >
          <motion.div
            animate={isHovered ? "hovered" : "notHovered"}
            variants={centralCircleVariants}
            className="h-full w-full overflow-hidden rounded-full"
          >
            {avatarSrc && (
              <img
                src={avatarSrc}
                alt={avatarAlt}
                className="h-full w-full object-cover"
              />
            )}
          </motion.div>
        </div>
      </div>
    </motion.button>
  );
};

export default StartCallButton;

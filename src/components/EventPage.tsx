import { useEffect, useRef } from "react";

import { cn } from "../lib/utils";
import type { AgentTool, VoiceAssistantTheme } from "../types";
import AgentGrid from "./AgentGrid";
import FooterBrand from "./FooterBrand";

export interface EventPageProps {
  eventName: string;
  eventDate: string;
  eventDateColor?: string;
  eventNameColor?: string;
  eventSubtitle?: string;
  eventLogo?: string;
  eventLogoAlt?: string;
  eventLogoHeightMobile?: string;
  eventLogoHeightDesktop?: string;
  backgroundVideo?: string;
  backgroundImageDesktop?: string;
  backgroundImageMobile?: string;
  backgroundColor?: string;
  customTheme?: VoiceAssistantTheme;
  agentId?: string;
  apiKey?: string;
  tools?: AgentTool[];
  voiceEnablement?: boolean;
  voiceAssistantLabel?: string;
  footerUrl?: string;
  showHamsaLogo?: boolean;
  crmButtonUrl?: string;
  crmButtonText?: string;
  crmButtonLogo?: string;
  disableDarkOverlay?: boolean;
  overlayIntensity?: "normal" | "light";
  logoVariant?: "light" | "dark";
  textColorVariant?: "white" | "black";
  apiEnv?: "dev" | "prod";
}

export default function EventPage({
  eventName,
  eventDate,
  eventDateColor,
  eventNameColor,
  eventSubtitle,
  eventLogo,
  eventLogoAlt,
  eventLogoHeightMobile,
  eventLogoHeightDesktop,
  backgroundVideo,
  backgroundImageDesktop,
  backgroundImageMobile,
  backgroundColor,
  customTheme,
  agentId,
  apiKey,
  tools,
  voiceEnablement = false,
  voiceAssistantLabel,
  footerUrl = "https://tryhamsa.com/",
  showHamsaLogo = true,
  crmButtonUrl = "https://shakercrm.com/",
  crmButtonText = "ShakerCRM",
  crmButtonLogo = "/shaker-green.png",
  disableDarkOverlay,
  overlayIntensity = "normal",
  logoVariant = "light",
  textColorVariant = "white",
  apiEnv = "prod"
}: Readonly<EventPageProps>) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const agentGridProps = {
    theme: customTheme,
    apiKey,
    tools,
    voiceEnablement,
    apiEnv
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  }, []);

  const overlayClass = overlayIntensity === "light"
    ? "bg-black/20"
    : "bg-black/50";

  return (
    <div
      className={cn("relative min-h-[100dvh] w-full overflow-x-hidden lg:h-[100dvh] lg:overflow-y-hidden", {
        "bg-black": !backgroundColor
      })}
      style={{
        width: "100dvw",
        ...(backgroundColor ? { backgroundColor } : {})
      }}
    >
      {/* Background */}
      {backgroundVideo ? (
        <div className="absolute inset-0 z-0">
          {!disableDarkOverlay && (
            <div className={`absolute inset-0 z-10 ${overlayClass}`} />
          )}
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            src={backgroundVideo}
          />
        </div>
      ) : (
        <>
          {backgroundImageDesktop && (
            <div className="absolute inset-0 z-0 hidden lg:block">
              {!disableDarkOverlay && (
                <div className={`absolute inset-0 z-10 ${overlayClass}`} />
              )}
              <img
                src={backgroundImageDesktop}
                alt="Desktop background"
                className="h-full w-full object-cover"
              />
            </div>
          )}
          {backgroundImageMobile && (
            <div className="absolute inset-0 z-0 block lg:hidden">
              {!disableDarkOverlay && (
                <div className={`absolute inset-0 z-10 ${overlayClass}`} />
              )}
              <img
                src={backgroundImageMobile}
                alt="Mobile background"
                className="h-full w-full object-cover"
              />
            </div>
          )}
          {!backgroundImageDesktop && !backgroundImageMobile && (
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 to-black" />
          )}
        </>
      )}

      {/* Content Container */}
      <div className="relative z-20 flex min-h-[100dvh] flex-col lg:h-full">
        {/* Desktop Layout */}
        <div className="hidden h-full lg:flex lg:flex-col">
          {/* Logo */}
          {eventLogo && (
            <div className="absolute left-6 top-4 lg:left-8 lg:top-6">
              <img
                src={eventLogo}
                alt={eventLogoAlt ?? (eventName ? `${eventName} Logo` : "")}
                className="w-auto sm:h-12 md:h-14 lg:h-[52px]"
                style={{ height: eventLogoHeightDesktop ?? "52px" }}
              />
            </div>
          )}
          <div className="absolute right-6 top-4 lg:right-8 lg:top-8">
            <a
              href={crmButtonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-black/40 px-3 py-2 text-white ring-1 ring-white/30 backdrop-blur-sm transition-opacity hover:opacity-80"
            >
              <img
                src={crmButtonLogo}
                alt="ShakerCRM"
                className="h-6 w-6 rounded-full object-cover"
              />
              <span className="text-sm font-semibold">{crmButtonText}</span>
            </a>
          </div>

          {/* Main Content */}
          <div className="flex flex-1">
            {/* Text Column */}
            <div className="flex w-1/2 items-center px-4 sm:px-6 lg:px-8">
              <div className="w-full">
                <h1
                  className={cn(
                    "mb-4 whitespace-nowrap text-[26px] leading-none tracking-tight xs:text-[32px] sm:text-[34px] md:text-[38px] lg:text-[44px] xl:text-[50px]",
                    textColorVariant === "black" ? "text-black" : "text-white"
                  )}
                  style={eventNameColor ? { color: eventNameColor } : {}}
                >
                  {eventName}
                </h1>
                <p
                  className={cn(
                    "mb-4 text-[16px] font-bold xs:text-[20px] sm:text-[22px] md:text-[24px] lg:text-[30px] xl:text-[34px] !leading-[1.3]",
                    textColorVariant === "black" ? "text-black" : "text-white/90"
                  )}
                  style={eventDateColor ? { color: eventDateColor } : {}}
                >
                  {eventDate}
                </p>
                {eventSubtitle && (
                  <p
                    className={cn(
                      "text-[32px] !leading-[3.125rem] xs:text-[44px] sm:text-[44px] md:text-[44px] lg:text-4xl xl:text-[3.375rem]",
                      textColorVariant === "black" ? "text-black" : "text-white/80"
                    )}
                  >
                    {eventSubtitle}
                  </p>
                )}
              </div>
            </div>

            {/* Voice Assistant Column */}
            <div className="flex w-1/2 items-center justify-center px-4 py-8">
              <AgentGrid {...agentGridProps} />
            </div>
          </div>

          {/* Footer */}
          {showHamsaLogo && (
            <div className="absolute bottom-6 left-6 lg:bottom-8 lg:left-8">
              <FooterBrand footerUrl={footerUrl} />
            </div>
          )}
        </div>

        {/* Mobile Layout */}
        <div className="relative flex w-full flex-col items-center overflow-y-auto pb-24 text-center lg:hidden">
          {/* Logo */}
          {eventLogo && (
            <div className="p-4 pt-6 sm:p-6">
              <img
                src={eventLogo}
                alt={eventLogoAlt ?? (eventName ? `${eventName} Logo` : "")}
                className="w-auto"
                style={{ height: eventLogoHeightMobile ?? "40px" }}
              />
            </div>
          )}
          <div className="absolute right-4 top-4 sm:right-6">
            <a
              href={crmButtonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-black/40 px-2.5 py-1.5 text-white ring-1 ring-white/30 backdrop-blur-sm transition-opacity hover:opacity-80"
            >
              <img
                src={crmButtonLogo}
                alt="ShakerCRM"
                className="h-5 w-5 rounded-full object-cover"
              />
              <span className="text-xs font-semibold">{crmButtonText}</span>
            </a>
          </div>

          {/* Main Content */}
          <div className="flex w-full flex-col items-center px-4 pb-8 pt-2 sm:px-6">
            <h1
              className={cn(
                "mb-3 text-[32px] leading-tight tracking-tight xs:text-[54px] sm:text-[54px] md:text-[54px] lg:text-5xl",
                textColorVariant === "black" ? "text-black" : "text-white"
              )}
              style={eventNameColor ? { color: eventNameColor } : {}}
            >
              {eventName}
            </h1>
            <p
              className={cn(
                "mb-4 text-[20px] font-medium xs:text-[34px] sm:text-[34px] md:text-[34px] lg:text-3xl",
                textColorVariant === "black" ? "text-black" : "text-white/90"
              )}
              style={eventDateColor ? { color: eventDateColor } : {}}
            >
              {eventDate}
            </p>
            {eventSubtitle && (
              <p
                className={cn(
                  "mb-8 text-[28px] xs:text-[44px] sm:text-[44px] md:text-[44px] lg:text-2xl",
                  textColorVariant === "black" ? "text-black" : "text-white/80"
                )}
              >
                {eventSubtitle}
              </p>
            )}

            {/* Voice Assistant */}
            <AgentGrid {...agentGridProps} className="mt-6" />
          </div>

          {/* Footer */}
          {showHamsaLogo && (
            <div className="absolute bottom-6 left-4 sm:bottom-8 sm:left-6">
              <FooterBrand
                footerUrl={footerUrl}
                heightClass="h-5"
                textClipClass="w-[142px]"
                logoHeightClass="h-5"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

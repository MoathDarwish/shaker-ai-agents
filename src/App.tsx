import { Toaster } from "sonner";
import EventPage from "./components/EventPage";
import type { VoiceAssistantTheme } from "./types";

// Web Summit theme example
const webSummitTheme: VoiceAssistantTheme = {
  buttonTheme: {
    primaryColor: "#0B5D45",
    secondaryColor: "#1F8A65",
    shadowColor: "#0B3D2E",
    shadowRotateAnimationFromColor: "#0B5D4590",
    shadowRotateAnimationToColor: "#0B5D4570",
    gradientStop: 95,
    circleColors: {
      outer: "#0B3D2E70",
      inner: "#0B3D2E90"
    },
    gradientBorder: {
      from: "#0F5132",
      via: "#0B3D2E",
      to: "#1F8A65"
    }
  },
  barVisualizerTheme: {
    "--lk-va-bar-bg": "#0B5D45",
    "--lk-va-highlight-bg": "#1F8A65",
    "--lk-drop-shadow": "#2FA37A"
  }
};

function App() {
  return (
    <>
      <Toaster position="top-center" richColors />
      <EventPage
        // Web Summit example configuration
        eventName="Shaker Group was established in 1950"
        eventDate="Try our AI Assistants"
        eventLogo="/shaker-logo.png"
        eventLogoHeightMobile="100px"
        eventLogoHeightDesktop="160px"
        backgroundVideo="/riyadh-video.mp4"
        customTheme={webSummitTheme}
        agentId="c80ea2e4-6847-441b-90e5-45db8fab0e4d"
        apiKey="7ed3ddee-6e13-4244-92be-2948346b3acf"
        voiceEnablement={true}
        voiceAssistantLabel="CLICK TO TALK"
        footerUrl="https://cgc-sa.com/"
        crmButtonUrl="https://shakergroup-admin.onrender.com/"
        crmButtonText="ShakerCRM"
        crmButtonLogo="/shaker-green.png"
        showHamsaLogo={true}
        logoVariant="light"
        apiEnv="prod"
      />
    </>
  );
}

export default App;

export interface AgentDefinition {
  id: string;
  name: string;
  label: string;
  avatarSrc: string;
  agentId: string;
}

export const AGENTS: AgentDefinition[] = [
  {
    id: "sara",
    name: "Sara",
    label: "Talk With Sara",
    avatarSrc: "/agent-sara.png",
    agentId: "c80ea2e4-6847-441b-90e5-45db8fab0e4d"
  },
  {
    id: "samira",
    name: "Samira",
    label: "Talk With Samira",
    avatarSrc: "/agent-samira.png",
    agentId: "98837e84-081e-4c23-8cf5-cb34405b56b5"
  },
  {
    id: "taraf",
    name: "Taraf",
    label: "Talk With Taraf",
    avatarSrc: "/agent-taraf.png",
    agentId: "18394091-5a39-4aa3-86d0-6b2317bcc157"
  },
  {
    id: "khaled",
    name: "Khaled",
    label: "Talk With Khaled",
    avatarSrc: "/agent-khaled.png",
    agentId: "d4dfda63-e2ce-4473-b227-04665d766bd0"
  },
  {
    id: "raouf",
    name: "Raouf",
    label: "Talk With Raouf",
    avatarSrc: "/agent-raouf.png",
    agentId: "f8a6c901-5819-450c-b738-7978ac54e443"
  },
  {
    id: "seraj",
    name: "Seraj",
    label: "Talk With Seraj",
    avatarSrc: "/agent-seraj.png",
    agentId: "e06ee3a6-ee5d-46e9-8b0d-7209f16897e4"
  }
];

import {
  BrainCircuit,
  CloudCog,
  Database,
  Link2,
  Rocket,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

export const BLUE = "#4285f4";
export const RED = "#ea4335";
export const YELLOW = "#fbbc05";
export const GREEN = "#34a853";

/** `about` is the track's subject; `pitch` is the line shown to attendees. */
export const TRACKS = [
  {
    name: "AI/ML & GenAI",
    about: "Artificial Intelligence & Machine Learning",
    pitch: "Explore the future of artificial intelligence and machine learning",
    Icon: BrainCircuit,
    color: BLUE,
  },
  {
    name: "Web3 & Blockchain",
    about: "Decentralized Technologies",
    pitch: "Build the decentralized web and explore blockchain technology",
    Icon: Link2,
    color: YELLOW,
  },
  {
    name: "Cloud & DevOps",
    about: "Infrastructure & Operations",
    pitch: "Scale your infrastructure and automate deployments",
    Icon: CloudCog,
    color: GREEN,
  },
  {
    name: "Mobile & Web",
    about: "Application Development",
    pitch: "Create amazing cross-platform user experiences",
    Icon: Smartphone,
    color: RED,
  },
  {
    name: "Data Engineering",
    about: "Data Architecture & Analytics",
    pitch: "Power insights with data pipelines and analytics",
    Icon: Database,
    color: BLUE,
  },
  {
    name: "Cyber Security",
    about: "Security & Privacy",
    pitch: "Protect and secure systems, networks and data",
    Icon: ShieldCheck,
    color: YELLOW,
  },
  {
    name: "Startup & Innovation",
    about: "Entrepreneurship & Product Development",
    pitch: "Turn ideas into products through entrepreneurship and product development",
    Icon: Rocket,
    color: GREEN,
  },
];

/** Public contact details, shown in the site footer. */
export const CONTACT = {
  email: "devolution.gdg.daiict@gmail.com",
  phone: "+919157891418", // tel: link
  phoneLabel: "+91 91578 91418",
};

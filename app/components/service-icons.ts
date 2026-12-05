import {
  Bot,
  Cloud,
  Layers,
  ScanEye,
  SearchCheck,
  type LucideIcon,
} from "lucide-react";

/** Icon for each service id in lib/services.ts. */
export const serviceIcons: Record<string, LucideIcon> = {
  "ai-products": Layers,
  "knowledge-assistants": SearchCheck,
  "ai-agents": Bot,
  "computer-vision": ScanEye,
  "cloud-delivery": Cloud,
};

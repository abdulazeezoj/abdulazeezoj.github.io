import { Bot, Cloud, Layers, MessagesSquare, type LucideIcon } from "lucide-react";
import type { services } from "~/lib/services";

export const serviceIcons: Record<(typeof services)[number]["id"], LucideIcon> = {
  software: Layers,
  ai: Bot,
  cloud: Cloud,
  consulting: MessagesSquare,
};

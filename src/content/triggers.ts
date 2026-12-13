import type { TriggerControl } from '../domain/types';

interface Trigger {
  id: string;
  label: string;
  longLabel: string;
  icon: string;
  control: TriggerControl;
}

export const TRIGGERS = [
  { id: "scroll", label: "Scroll", longLabel: "Scroll Media Sosial", icon: "ponsel", control: "controllable" },
  { id: "tugas", label: "Tugas", longLabel: "Tugas & Deadline Kuliah", icon: "laptop", control: "hard" },
  { id: "nonton", label: "Nonton", longLabel: "Nonton Serial / Film", icon: "play", control: "controllable" },
  { id: "ngobrol", label: "Ngobrol", longLabel: "Ngobrol / Chat", icon: "balon chat", control: "controllable" },
  { id: "main", label: "Main", longLabel: "Main Game", icon: "gamepad", control: "controllable" },
  { id: "lainnya", label: "Lainnya", longLabel: "Lainnya", icon: "daftar + pensil", control: "unclassified" },
] as const satisfies readonly Trigger[];

export type TriggerId = (typeof TRIGGERS)[number]["id"];

import { BotMessageSquare, HeartPulse, Dumbbell, MapPin, Bell, type LucideIcon } from 'lucide-react';

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const menuItems: NavItem[] = [
  { href: '/', label: 'Health Assistant', icon: BotMessageSquare },
  { href: '/symptom-checker', label: 'Symptom Checker', icon: HeartPulse },
  { href: '/health-advice', label: 'Personalized Advice', icon: Dumbbell },
  { href: '/find-doctor', label: 'Find a Doctor', icon: MapPin },
  { href: '/reminders', label: 'Medicine Reminders', icon: Bell },
];

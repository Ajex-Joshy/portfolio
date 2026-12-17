export interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

export const navItems: NavItem[] = [
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "About", href: "/about" },
  { label: "Journey", href: "/#journey", sectionId: "journey" },
  { label: "Notes", href: "/notes" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

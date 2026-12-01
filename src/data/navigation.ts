export interface NavChildItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavChildItem[];
}

export const primaryNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About Our School", href: "/about" },
      { label: "Mission & Vision", href: "/mission-vision" },
    ],
  },
  {
    label: "Courses",
    href: "/courses",
    children: [
      { label: "Academic Programs", href: "/courses" },
      { label: "Facilities", href: "/facilities" },
      { label: "Gallery", href: "/gallery" },
      { label: "Events & Videos", href: "/events" },
    ],
  },
  {
    label: "Admission",
    href: "/admission",
    children: [
      { label: "Admission Process", href: "/admission" },
      { label: "Uniform & Fee", href: "/uniform-fee" },
      { label: "Notices & Portal", href: "/notices" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Our School", href: "/about" },
  { label: "Mission & Vision", href: "/mission-vision" },
  { label: "Academic Programs", href: "/courses" },
  { label: "Admission Process", href: "/admission" },
  { label: "Uniform & Fee", href: "/uniform-fee" },
];

export const footerCampusLinks: NavItem[] = [
  { label: "School Facilities", href: "/facilities" },
  { label: "Photo Gallery", href: "/gallery" },
  { label: "Events & Celebrations", href: "/events" },
  { label: "Notices & Parent Portal", href: "/notices" },
  { label: "Principal's Message", href: "/about#principal-desk" },
  { label: "Director's Message", href: "/about#director-desk" },
  { label: "Contact Us", href: "/contact" },
];

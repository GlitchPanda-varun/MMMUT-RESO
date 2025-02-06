import {
  Briefcase,
  Bell,
  LineChart,
  Users2,
  Users
} from "lucide-react";

export const sideBarLinks = [
  {
    label: "Jobs",
    route: "/jobs",
    icon: Briefcase
  },
  {
    label: "Notices",
    route: "/notices",
    icon: Bell
  },
  {
    label: "Cutoff",
    route: "/cutoff",
    icon: LineChart
  },
  {
    label: "Societies & Clubs",
    route: "/clubs",
    icon: Users2
  },
  {
    label: "Team",
    route: "/teams",
    icon: Users
  },
];

import {
  Briefcase,
  Bell,
  LineChart,
  Users2,
  Users,
  UserPlus2,
  ClubIcon,
  UserRoundCheck
} from "lucide-react";

export const sideBarLinks = [
  {
    label: "Jobs",
    route: "/jobs",
    icon: Briefcase
  },
  {
    label: "Attendance",
    route: "https://attendance.mmmut.xyz",
    icon: UserRoundCheck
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
    icon: ClubIcon
  },
  {
    label: "Team",
    route: "/teams",
    icon: Users
  },
  {
    label: "Join Us",
    route: "/joinus",
    icon: UserPlus2
  }
];

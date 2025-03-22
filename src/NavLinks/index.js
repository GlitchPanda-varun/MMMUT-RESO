import {
  Briefcase,
  Bell,
  LineChart,
  Users2,
  Users,
  UserPlus2,
  ClubIcon,
  UserRoundCheck,
  GraduationCap
} from "lucide-react";

export const sideBarLinks = [
  {
    label: "Notices",
    route: "/notices",
    icon: Bell
  },
  {
    label: "CGPA Calculator",
    route: "/mmmut-CGPA",
    icon: GraduationCap
  },
  {
    label: "Cutoff",
    route: "/cutoff",
    icon: LineChart
  },
  {
    label: "Jobs",
    route: "/jobs",
    icon: Briefcase
  },
  // {
  //   label: "Attendance",
  //   route: "https://attendance.mmmut.xyz",
  //   icon: UserRoundCheck
  // },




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

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  image?: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Osasogie Osazuwa",
    role: "CEO",
    initials: "OO",
    image: "/team/Osasogie Osazuwa.jpeg",
  },
  {
    name: "Osaretin Osazuwa",
    role: "Business Generalist Director",
    initials: "OO",
    image: "/team/Osaretin Osazuwa.jpeg",
  },
  {
    name: "Chinonso Chima",
    role: "Digital Products & Project Manager",
    initials: "CC",
    image: "/team/Chima Chinonso.jpeg",
  },
  {
    name: "Suleiman Dauda",
    role: "Business Analyst / Operations Manager",
    initials: "SD",
    image: "/team/Sulaimon Dauda.jpeg",
  },
  {
    name: "Michael Jackson",
    role: "Lead Developer / Head R&D",
    initials: "MJ",
    image: "/team/Michael Johnson.png",
  },
  {
    name: "Steven Okpala",
    role: "Software / QA Engineer",
    initials: "SO",
    image: "/team/Stephen Okpala.jpeg",
  },
  {
    name: "Victor Murana",
    role: "Product Designer",
    initials: "VM",
    image: "/team/Victor Murana.jpeg",
  },
];
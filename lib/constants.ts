// lib/constants.ts

export interface Event {
  id: number;
  title: string;
  slug: string;
  date: string;
  location: string;
  image: string;
  time: string;
}

export const events: Event[] = [
  {
    id: 1,
    title: "Google I/O Extended 2026",
    slug: "google-io-extended-2026",
    date: "2026-05-20",
    location: "San Francisco, USA",
    image: "/images/event1.png",
    time: "10:00 AM",
  },
  {
    id: 2,
    title: "React Summit 2026",
    slug: "react-summit-2026",
    date: "2026-06-12",
    location: "Amsterdam, Netherlands",
    image: "/images/event2.png",
    time: "12:00 PM",
  },
  {
    id: 3,
    title: "Next.js Conf 2026",
    slug: "next-js-conf-2026",
    date: "2026-10-18",
    location: "San Francisco, USA",
    image: "/images/event3.png",
    time: "2:30 PM",
  },
  {
    id: 4,
    title: "Global AI Hackathon 2026",
    slug: "global-ai-hackathon-2026",
    date: "2026-07-05",
    location: "Online",
    image: "/images/event4.png",
    time: "7:00 AM",
  },
  {
    id: 5,
    title: "JSNation Conference 2026",
    slug: "jsnation-conference-2026",
    date: "2026-06-18",
    location: "Amsterdam, Netherlands",
    image: "/images/event5.png",
    time: "9:00 AM",
  },
  {
    id: 6,
    title: "TechCrunch Disrupt Hackathon 2026",
    slug: "techcrunch-disrupt-hackathon-2026",
    date: "2026-09-22",
    location: "San Francisco, USA",
    image: "/images/event6.png",
    time: "11:00 AM",
  },
];

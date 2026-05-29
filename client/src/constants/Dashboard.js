import { FaMagic } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { LuCalendar, LuFacebook, LuInstagram, LuLayoutDashboard, LuLinkedin, LuTwitter, LuUsers } from "react-icons/lu";

export const sideNav = [
    {
        title: 'Dashboard',
        icon: LuLayoutDashboard,
        path: '/dashboard'
    },
    {
        title: 'Accounts',
        icon: LuUsers,
        path: '/dashboard/accounts'
    },
    {
        title: 'Scheduler',
        icon: LuCalendar,
        path: '/dashboard/Scheduler'
    },
    {
        title: 'AI Composer',
        icon: FaMagic,
        path: '/dashboard/ai-composer'
    }
];

export const statCards = [
    {
        value: 10,
        title: "Scheduled Posts",
        rightText: "+2 today"
    },
    {
        value: 20,
        title: "Published Posts",
        rightText: "All time"
    },
    {
        value: 40,
        title: "Connected Accounts",
        rightText: "Active"
    }
]

export const platforms = [
    {
      id: 'twitter',
      name: 'Twitter / X',
      description: 'Post tweets, threads, and media',
      status: 'connect',
      icon: FaXTwitter
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      description: 'Already connected',
      status: 'connected',
      icon: LuLinkedin
    },
    {
      id: 'facebook',
      name: 'Facebook',
      description: 'Manage your pages and profile',
      status: 'connect',
      icon: LuFacebook
    },
    {
      id: 'instagram',
      name: 'Instagram',
      description: 'Already connected',
      status: 'connected',
      icon: LuInstagram
    }
  ];
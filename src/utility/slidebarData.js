import HomeIcon from "@mui/icons-material/Home";
import TimelineIcon from "@mui/icons-material/Timeline";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import StorefrontIcon from "@mui/icons-material/Storefront";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import BarChartIcon from "@mui/icons-material/BarChart";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import DynamicFeedIcon from "@mui/icons-material/DynamicFeed";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import ReportIcon from "@mui/icons-material/Report";
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined';

const menuList = [
  {
    id: 1000,
    title: "Dashboard",
    items: [
      { id: 20, icon: <HomeIcon />, text: "Home", link: "/" },
      { id: 21, icon: <TimelineIcon />, text: "Analytics", link: "" },
      { id: 22, icon: <TrendingUpIcon />, text: "Sales", link: "" },
    ],
  },
  {
    id: 1001,
    title: "Quick Menu",
    items: [
      { id: 30, icon: <PermIdentityIcon />, text: "User", link: "/users" },
      {
        id: 31,
        icon: <SupervisorAccountOutlinedIcon />,
        text: "New User",
        link: "/newUser",
      },
      { id: 32, icon: <StorefrontIcon />, text: "Products", link: "/products" },
      { id: 33, icon: <AttachMoneyIcon />, text: "Transactions", link: "" },
      { id: 34, icon: <BarChartIcon />, text: "Reports", link: "" },
    ],
  },
  {
    id: 1002,
    title: "Notifications",
    items: [
      { id: 40, icon: <MailOutlineIcon />, text: "Email", link: "" },
      { id: 41, icon: <DynamicFeedIcon />, text: "Feedback", link: "" },
      { id: 42, icon: <ChatBubbleOutlineIcon />, text: "Messages", link: "" },
    ],
  },
  {
    id: 1003,
    title: "Staff",
    items: [
      { id: 50, icon: <WorkOutlineIcon />, text: "Manage", link: "" },
      { id: 51, icon: <TimelineIcon />, text: "Analytics", link: "" },
      { id: 52, icon: <ReportIcon />, text: "Reports", link: "" },
    ],
  },
];

export default menuList;

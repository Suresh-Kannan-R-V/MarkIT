import { Navigate } from "react-router-dom";
import {
  Login,
  NotFound,
  StudentDashboard,
  MarkAttendance,
  SkillList,
  SkillDetail,
  MyBookings,
  Assessment,
  Result,
  MovementPass,
  ClassCalendar
} from "../screens";

const privateRoutes = [
  {
    index: true,
    element: <Navigate to="/dashboard" />,
  },
  {
    path: "dashboard",
    element: <StudentDashboard />,
  },
  {
    path: "attendance",
    element: <MarkAttendance />,
  },
  {
    path: "calendar",
    element: <ClassCalendar />,
  },
  {
    path: "skills",
    element: <SkillList />,
  },
  {
    path: "skills/:id",
    element: <SkillDetail />,
  },
  {
    path: "bookings",
    element: <MyBookings />,
  },
  {
    path: "assessment/:id",
    element: <Assessment />,
  },
  {
    path: "result/:id",
    element: <Result />,
  },
  {
    path: "pass",
    element: <MovementPass />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

const publicRoutes = [
  {
    path: "login",
    element: <Login />,
  },
];

export { privateRoutes, publicRoutes };
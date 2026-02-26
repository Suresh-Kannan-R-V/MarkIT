export * from "./auth";
export * from "./pages";
export { NotFound } from "./NotFound";

// Student Screens
import StudentDashboard from "./student/dashboard";
import MarkAttendance from "./student/attendance";
import SkillList from "./student/skills";
import SkillDetail from "./student/skills/Detail";
import MyBookings from "./student/bookings";
import Assessment from "./student/assessment";
import Result from "./student/result";
import MovementPass from "./student/pass";
import ClassCalendar from "./student/calendar";

export {
    StudentDashboard,
    MarkAttendance,
    SkillList,
    SkillDetail,
    MyBookings,
    Assessment,
    Result,
    MovementPass,
    ClassCalendar
};
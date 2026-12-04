import { teacherNavItems } from "../teacherNav";
import { BorrowerLibraryView, libraryTeacherNav, withLibraryNav } from "../../shared/libraryShared";

const navItems = withLibraryNav(teacherNavItems, libraryTeacherNav);

export function TeacherLibraryPage() {
  return <BorrowerLibraryView navItems={navItems} />;
}

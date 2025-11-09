import StudentList from "./components/student-list";
import { students } from "@/lib/mock-data";
import { AddStudentSheet } from "./components/add-student-sheet";

export default function StudentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Student Management</h1>
          <p className="text-muted-foreground">
            View, add, and manage student credentials.
          </p>
        </div>
        <AddStudentSheet />
      </div>
      <StudentList students={students} />
    </div>
  );
}

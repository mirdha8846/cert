
'use client';

import StudentList from "./components/student-list";
import { students } from "@/lib/mock-data";
import { AddStudentSheet } from "./components/add-student-sheet";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function StudentsPage() {
  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Student Management</h1>
          <p className="text-muted-foreground">
            View, add, and manage student credentials.
          </p>
        </div>
        <Button onClick={() => setIsAddSheetOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Student
        </Button>
      </div>
      <StudentList students={students} />
      <AddStudentSheet open={isAddSheetOpen} onOpenChange={setIsAddSheetOpen} />
    </div>
  );
}

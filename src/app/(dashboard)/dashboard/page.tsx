import { StatsCard } from "@/components/dashboard/stats-card";
import { MintsChart } from "@/components/dashboard/mints-chart";
import { students, totalNftsMinted, totalStudents } from "@/lib/mock-data";
import { Users, BadgeCheck, Hourglass } from "lucide-react";
import StudentList from "./students/components/student-list";

export default function DashboardPage() {
  const recentStudents = students.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatsCard 
          title="Total Students" 
          value={totalStudents.toString()} 
          icon={Users} 
          description="Total students registered in the system." 
        />
        <StatsCard 
          title="NFTs Minted" 
          value={totalNftsMinted.toString()} 
          icon={BadgeCheck} 
          description="Verified credentials on the blockchain." 
        />
        <StatsCard 
          title="Pending Mints" 
          value={students.filter(s => s.nftStatus === 'Not Minted' || s.nftStatus === 'Pending').length.toString()} 
          icon={Hourglass} 
          description="Students awaiting credential minting." 
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <MintsChart />
        </div>
        <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Recent Students</h2>
            <StudentList students={recentStudents} isMini={true} />
        </div>
      </div>
    </div>
  );
}

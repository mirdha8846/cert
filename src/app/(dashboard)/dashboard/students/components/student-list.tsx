'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Student } from "@/lib/mock-data";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Edit, Trash2, Rocket, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { AddStudentSheet } from "./add-student-sheet";
import { useToast } from "@/hooks/use-toast";
import { useWallet } from "@/lib/wallet-context";

interface StudentListProps {
  students: Student[];
  isMini?: boolean;
}

export default function StudentList({ students, isMini = false }: StudentListProps) {
  const [editingStudent, setEditingStudent] = useState<Student | undefined>(undefined);
  const { toast } = useToast();
  const { connected: walletConnected } = useWallet();

  const handleMint = (student: Student) => {
    if (!walletConnected) {
        toast({
            variant: "destructive",
            title: "Wallet Not Connected",
            description: "Please connect your wallet to mint an NFT.",
        });
        return;
    }
    toast({
      title: "Minting NFT...",
      description: `Preparing credential NFT for ${student.name}.`,
    });
    setTimeout(() => {
      toast({
        variant: 'default',
        title: "NFT Minted Successfully!",
        description: `Credential for ${student.name} is now on the blockchain.`,
      });
    }, 2000);
  };
  
  const getStatusBadge = (status: Student["nftStatus"]) => {
    switch (status) {
      case "Minted":
        return <Badge variant="default" className="bg-green-500 hover:bg-green-600">Minted</Badge>;
      case "Not Minted":
        return <Badge variant="secondary">Not Minted</Badge>;
      case "Pending":
        return <Badge variant="outline">Pending</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <>
    <Card>
      <CardContent className={isMini ? "p-0" : ""}>
        <Table>
          {!isMini && (
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Roll Number</TableHead>
                <TableHead>Semester</TableHead>
                <TableHead>NFT Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
          )}
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="font-medium">{student.name}</TableCell>
                <TableCell>{student.rollNumber}</TableCell>
                <TableCell>{student.semester}</TableCell>
                <TableCell>{getStatusBadge(student.nftStatus)}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setEditingStudent(student)}>
                        <Edit className="mr-2 h-4 w-4" />
                        <span>Edit Details</span>
                      </DropdownMenuItem>
                      
                      {student.nftStatus !== 'Minted' && (
                        <DropdownMenuItem onClick={() => handleMint(student)}>
                            <Rocket className="mr-2 h-4 w-4" />
                            <span>Mint NFT</span>
                        </DropdownMenuItem>
                      )}
                      
                      {student.nftStatus === 'Minted' && (
                        <DropdownMenuItem onClick={() => handleMint(student)}>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            <span>Re-issue NFT</span>
                        </DropdownMenuItem>
                      )}

                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>Delete Student</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
    {editingStudent && (
        <AddStudentSheet 
            open={!!editingStudent} 
            onOpenChange={(isOpen) => !isOpen && setEditingStudent(undefined)} 
            student={editingStudent} 
        />
    )}
    </>
  );
}

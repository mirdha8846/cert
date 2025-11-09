
'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Student } from '@/lib/mock-data';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useWallet } from '@/lib/wallet-context';
import { Loader2, PlusCircle, Rocket } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  rollNumber: z.string().min(1, 'Roll number is required'),
  semester: z.coerce.number().min(1).max(12),
  details: z.string().optional(),
});

type AddStudentSheetProps = {
  student?: Student;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function AddStudentSheet({ student, open, onOpenChange }: AddStudentSheetProps) {
  const isEditMode = !!student;
  const { toast } = useToast();
  const { connected: walletConnected } = useWallet();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      rollNumber: '',
      semester: 1,
      details: '{\n  "subjects": {\n    "Subject 1": "A",\n    "Subject 2": "B+"\n  },\n  "gpa": 3.8\n}',
    },
  });

  useEffect(() => {
    if (student) {
      form.reset({
        name: student.name,
        rollNumber: student.rollNumber,
        semester: student.semester,
        details: student.details,
      });
    } else {
        form.reset({
            name: '',
            rollNumber: '',
            semester: 1,
            details: '{\n  "subjects": {\n    "Subject 1": "A",\n    "Subject 2": "B+"\n  },\n  "gpa": 3.8\n}',
        });
    }
  }, [student, form, open]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    toast({
      title: isEditMode ? 'Updating Student...' : 'Adding Student...',
      description: `Saving details for ${values.name}.`,
    });
    setTimeout(() => {
      toast({
        title: `Student ${isEditMode ? 'Updated' : 'Added'}`,
        description: `Details for ${values.name} have been saved.`,
      });
      if (onOpenChange) onOpenChange(false);
    }, 1500);
  };
  
  const handleMint = (values: z.infer<typeof formSchema>) => {
    if (!walletConnected) {
        toast({
            variant: "destructive",
            title: "Wallet Not Connected",
            description: "Please connect your wallet to mint an NFT.",
        });
        return;
    }
    setIsLoading(true);
    toast({
      title: "Minting NFT...",
      description: `Preparing credential NFT for ${values.name}.`,
    });
    setTimeout(() => {
        setIsLoading(false);
      toast({
        variant: 'default',
        title: "NFT Minted Successfully!",
        description: `Credential for ${student?.name || values.name} is now on the blockchain.`,
      });
      if (onOpenChange) onOpenChange(false);
    }, 2000);
  };


  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-lg">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex h-full flex-col">
            <SheetHeader>
              <SheetTitle>{isEditMode ? 'Edit Student' : 'Add New Student'}</SheetTitle>
              <SheetDescription>
                {isEditMode
                  ? "Update the details for this student."
                  : 'Enter the details for the new student and mint their credential NFT.'}
              </SheetDescription>
            </SheetHeader>
            
            <div className="flex-1 space-y-4 py-6 overflow-y-auto pr-6">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Student Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="rollNumber" render={({ field }) => (
                <FormItem><FormLabel>Roll Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="semester" render={({ field }) => (
                <FormItem><FormLabel>Semester</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="details" render={({ field }) => (
                <FormItem><FormLabel>Academic Details (JSON)</FormLabel><FormControl><Textarea {...field} rows={8} /></FormControl><FormMessage /></FormItem>
              )} />
            </div>

            <SheetFooter>
              <SheetClose asChild>
                <Button variant="outline">Cancel</Button>
              </SheetClose>
              <Button type="submit" disabled={isLoading}>{isEditMode ? 'Save Changes' : 'Save Student'}</Button>
              <Button onClick={form.handleSubmit(handleMint)} disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                <Rocket className="mr-2 h-4 w-4"/>
                {isEditMode ? 'Re-issue NFT' : 'Save & Mint NFT'}
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}

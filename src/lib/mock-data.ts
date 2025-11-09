export type Student = {
  id: string;
  name: string;
  rollNumber: string;
  semester: number;
  nftStatus: 'Minted' | 'Not Minted' | 'Pending';
  details: string; // A stringified JSON for marks and subjects
};

export const students: Student[] = [
  {
    id: "1",
    name: "Alice Johnson",
    rollNumber: "CS101",
    semester: 8,
    nftStatus: 'Minted',
    details: '{"subjects": {"Blockchain 101": "A+", "Cryptography": "A"}, "gpa": 3.9}'
  },
  {
    id: "2",
    name: "Bob Williams",
    rollNumber: "EE202",
    semester: 7,
    nftStatus: 'Not Minted',
    details: '{"subjects": {"Circuit Design": "B+", "Signal Processing": "A-"}, "gpa": 3.5}'
  },
  {
    id: "3",
    name: "Charlie Brown",
    rollNumber: "ME303",
    semester: 8,
    nftStatus: 'Minted',
    details: '{"subjects": {"Thermodynamics": "A", "Fluid Mechanics": "A"}, "gpa": 4.0}'
  },
  {
    id: "4",
    name: "Diana Miller",
    rollNumber: "CE404",
    semester: 6,
    nftStatus: 'Pending',
    details: '{"subjects": {"Structural Analysis": "C+", "Geotechnical Eng.": "B"}, "gpa": 2.8}'
  },
  {
    id: "5",
    name: "Ethan Davis",
    rollNumber: "CS505",
    semester: 8,
    nftStatus: 'Minted',
    details: '{"subjects": {"AI & ML": "A+", "Data Structures": "A+"}, "gpa": 4.0}'
  },
];

export const mintsByMonth = [
    { month: "Jan", total: Math.floor(Math.random() * 50) + 10 },
    { month: "Feb", total: Math.floor(Math.random() * 50) + 10 },
    { month: "Mar", total: Math.floor(Math.random() * 50) + 10 },
    { month: "Apr", total: Math.floor(Math.random() * 50) + 10 },
    { month: "May", total: Math.floor(Math.random() * 70) + 20 },
    { month: "Jun", total: Math.floor(Math.random() * 80) + 25 },
    { month: "Jul", total: Math.floor(Math.random() * 50) + 10 },
]

export const totalStudents = students.length;
export const totalNftsMinted = students.filter(s => s.nftStatus === 'Minted').length;

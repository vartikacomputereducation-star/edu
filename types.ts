export interface Student {
  id: string; // Internal ID (can be same as registrationId)
  registrationId: string; // New Registration ID for login
  // registrationDate removed
  name: string;
  fatherName: string;
  dob: string; // YYYY-MM-DD
  qualification: string;
  course: string; // Selected Course Name
  photo: string; // Base64 string
  signature: string; // Base64 string
  mobile: string;
  email: string;
  address: string;
  admissionDate: string;
}

export interface Certificate {
  id: string; // Certificate Number
  studentId: string;
  courseName: string;
  grade: string;
  issueDate: string;
  // New Fields
  sessionStart: string; // YYYY-MM-DD
  sessionEnd: string; // YYYY-MM-DD
  marksObtained: number;
  totalMarks: number;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  image: string;
}

export interface AdminSession {
  isLoggedIn: boolean;
}
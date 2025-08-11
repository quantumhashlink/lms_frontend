import * as z from 'zod';

// Login schema
export const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Registration schema
export const registrationSchema = z.object({
  username: z.string().min(3, { message: "Username must be at least 3 characters" }),
  email: z.string().email({ message: "Please enter a valid email" }),
  phone_number: z.string().min(10, { message: "Please enter a valid phone number" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  confirm_password: z.string().min(6, { message: "Password must be at least 6 characters" }),
}).refine(data => data.password === data.confirm_password, {
  message: "Passwords do not match",
  path: ["confirm_password"],
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;

// Institute Registration Schema
export const instituteRegistrationSchema = z.object({
  instituteName: z.string().min(3, { message: "Institute name is required" }),
  instituteType: z.enum(["School", "College", "Academy", "Coaching", "Center"], {
    message: "Please select an institute type",
  }),
  designation: z.string().min(1, { message: "Designation is required" }),
  address: z.string().min(5, { message: "Address is required" }),
  registrationNumber: z.string().optional(),
  website: z.string().url({ message: "Please enter a valid URL" }).optional().or(z.literal("")),
  educationBoard: z.string().min(1, { message: "Education board is required" }),
  termsAccepted: z.boolean().refine(val => val === true, { message: "You must accept the terms and conditions" }),
});

export type InstituteRegistrationData = z.infer<typeof instituteRegistrationSchema>;

// Campus Registration Schema
export const campusRegistrationSchema = z.object({
  campusName: z.string().min(3, { message: "Campus name is required" }),
  instituteType: z.enum(["School", "College", "Academy", "Coaching", "College+School"], {
    message: "Please select an institute type",
  }),
  educationLevel: z.string().min(1, { message: "Education level is required" }),
  affiliatedInstitute: z.string().min(1, { message: "Affiliated institute is required" }),
  mediumOfInstruction: z.enum(["English", "Urdu"], {
    message: "Please select medium of instruction",
  }),
  motto: z.string().optional(),
  establishmentDate: z.date({
    message: "Please select a date",
  }),
  address: z.object({
    city: z.string().min(1, { message: "City is required" }),
    province: z.string().min(1, { message: "Province is required" }),
    postalCode: z.string().min(1, { message: "Postal code is required" }),
  }),
  contactNumber: z.string().min(10, { message: "Contact number is required" }),
  website: z.string().url({ message: "Please enter a valid URL" }).optional().or(z.literal("")),
  whatsappNumber: z.string().min(10, { message: "WhatsApp number is required" }),
  email: z.string().email({ message: "Please enter a valid email" }),
  registrationNumber: z.string().min(1, { message: "Registration number is required" }),
  // File uploads would be handled separately in frontend
  termsAccepted: z.boolean().refine(val => val === true, { message: "You must accept the terms and conditions" }),
});

export type CampusRegistrationData = z.infer<typeof campusRegistrationSchema>;

// Password reset request schema
export const passwordResetRequestSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
});

export type PasswordResetRequestFormValues = z.infer<typeof passwordResetRequestSchema>;

// Password reset confirmation schema
export const passwordResetConfirmSchema = z.object({
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long" })
    .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter" })
    .regex(/[0-9]/, { message: "Password must contain at least one number" }),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type PasswordResetConfirmFormValues = z.infer<typeof passwordResetConfirmSchema>;

// Profile update schema
export const profileUpdateSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(10, { message: "Please enter a valid phone number" }).optional(),
  bio: z.string().max(500, { message: "Bio cannot exceed 500 characters" }).optional(),
  profileImage: z.any().optional(), // Will be handled separately through file upload
  notificationPreferences: z.object({
    email: z.boolean().default(true),
    sms: z.boolean().default(false),
    inApp: z.boolean().default(true),
  }).optional(),
});

export type ProfileUpdateFormValues = z.infer<typeof profileUpdateSchema>;

// Course creation schema for administrators and teachers
export const courseCreationSchema = z.object({
  title: z.string().min(5, { message: "Course title must be at least 5 characters" }),
  code: z.string().min(2, { message: "Course code must be at least 2 characters" }),
  description: z.string().min(10, { message: "Description must be at least 10 characters" }),
  department: z.string().min(2, { message: "Department must be at least 2 characters" }),
  credits: z.number().int().positive().min(1, { message: "Credits must be at least 1" }),
  capacity: z.number().int().positive().min(1, { message: "Capacity must be at least 1" }),
  startDate: z.date(),
  endDate: z.date(),
  instructors: z.array(z.string()).min(1, { message: "At least one instructor must be assigned" }),
  isPublished: z.boolean().default(false),
  prerequisites: z.array(z.string()).optional(),
  categories: z.array(z.string()).optional(),
  thumbnail: z.any().optional(), // Will be handled separately through file upload
}).refine((data) => data.startDate < data.endDate, {
  message: "End date must be after start date",
  path: ["endDate"],
});

export type CourseCreationFormValues = z.infer<typeof courseCreationSchema>;

// Announcement creation schema
export const announcementSchema = z.object({
  title: z.string().min(5, { message: "Title must be at least 5 characters" }),
  content: z.string().min(10, { message: "Content must be at least 10 characters" }),
  targetAudience: z.array(
    z.enum(["all", "students", "teachers", "parents", "administrators"])
  ),
  importance: z.enum(["low", "medium", "high", "urgent"]).default("medium"),
  expiryDate: z.date().optional(),
  attachments: z.array(z.any()).optional(), // Will be handled separately through file upload
});

export type AnnouncementFormValues = z.infer<typeof announcementSchema>;

// Assignment creation schema
export const assignmentSchema = z.object({
  title: z.string().min(5, { message: "Title must be at least 5 characters" }),
  description: z.string().min(10, { message: "Description must be at least 10 characters" }),
  courseId: z.string().min(1, { message: "Course must be selected" }),
  dueDate: z.date(),
  totalPoints: z.number().int().positive().min(1, { message: "Total points must be at least 1" }),
  attachments: z.array(z.any()).optional(), // Will be handled separately through file upload
  submissionType: z.enum(["file_upload", "text_entry", "online_quiz", "external_tool", "no_submission"]),
  allowLateSubmissions: z.boolean().default(false),
  lateSubmissionDeduction: z.number().min(0).max(100).optional(),
  groupAssignment: z.boolean().default(false),
  visibleToStudents: z.boolean().default(false),
});

export type AssignmentFormValues = z.infer<typeof assignmentSchema>;

// Attendance tracking schema
export const attendanceSchema = z.object({
  courseId: z.string().min(1, { message: "Course must be selected" }),
  date: z.date(),
  attendanceRecords: z.array(
    z.object({
      studentId: z.string(),
      status: z.enum(["present", "absent", "late", "excused"]),
      notes: z.string().optional(),
    })
  ),
});

export type AttendanceFormValues = z.infer<typeof attendanceSchema>;

// Grade submission schema
export const gradeSubmissionSchema = z.object({
  assignmentId: z.string().min(1, { message: "Assignment must be selected" }),
  grades: z.array(
    z.object({
      studentId: z.string(),
      score: z.number().min(0),
      feedback: z.string().optional(),
      submissionDate: z.date().optional(),
    })
  ),
});

export type GradeSubmissionFormValues = z.infer<typeof gradeSubmissionSchema>;

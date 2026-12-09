export interface RoboticsBenefit {
  icon: string;
  title: string;
  description: string;
}

export interface RoboticsStep {
  icon: string;
  title: string;
  description: string;
}

export interface RoboticsTrack {
  label: string;
  ageRange: string;
  description: string;
  skills: string[];
  image: string;
}

export interface RoboticsFaqItem {
  question: string;
  answer: string;
}

export interface RoboticsLeadPayload {
  guardianName: string;
  phone: string;
  email: string;
  studentName: string;
  grade: string;
  preferredShift: string;
  notes?: string;
}

export interface RoboticsLeadResult {
  success: boolean;
  message: string;
}

export type RoboticsLeadField = keyof RoboticsLeadPayload;

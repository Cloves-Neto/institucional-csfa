import { useState, type ChangeEvent, type FormEvent } from "react";
import { roboticsService } from "../services/robotics.service";
import type { RoboticsLeadField, RoboticsLeadPayload } from "../types/robotics.types";

const INITIAL_FORM: RoboticsLeadPayload = {
  guardianName: "",
  phone: "",
  email: "",
  studentName: "",
  grade: "",
  preferredShift: "",
  notes: "",
};

interface Feedback {
  type: "success" | "error";
  message: string;
}

export function useRoboticsLeadForm() {
  const [form, setForm] = useState<RoboticsLeadPayload>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name as RoboticsLeadField]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    const result = await roboticsService.sendLead(form);
    setIsSubmitting(false);
    setFeedback({ type: result.success ? "success" : "error", message: result.message });

    if (result.success) {
      setForm(INITIAL_FORM);
    }
  };

  return { form, isSubmitting, feedback, handleChange, handleSubmit };
}

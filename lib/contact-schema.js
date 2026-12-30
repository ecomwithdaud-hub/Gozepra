import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  company: z.string().min(2, "Please enter your company name."),
  email: z.string().email("Please enter a valid work email."),
  phone: z.string().min(7, "Please enter your phone number."),
  service: z.string().min(2, "Please choose a service."),
  budget: z.string().min(2, "Please select an estimated budget."),
  timeline: z.string().min(2, "Please choose a preferred timeline."),
  message: z
    .string()
    .min(20, "Please share a little more about your project.")
    .max(2000, "Please keep the message under 2000 characters."),
});

export const budgetOptions = [
  "Single-Page / Focused Launch",
  "Custom Business Website or Portal",
  "Full-Stack Web App / SaaS / CRM",
  "AI Automation & Multi-Channel Growth",
  "Not sure yet — let's scope it together",
];

export const timelineOptions = [
  "As soon as possible",
  "Within 2 weeks",
  "Within 1 month",
  "Within 2-3 months",
  "Flexible / exploring",
];

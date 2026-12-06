import { z } from 'zod';

export const leadFormSchema = z.object({
  projectType: z.enum([
    'Rooftop Extension / Studio',
    'Café / Restaurant Pavilion',
    'Farmhouse / Eco-Resort',
    'Commercial Annex / Office',
    'Turnkey Interior Fit-Out',
    'Custom Prefab Requirement',
  ]),
  location: z.string().trim().min(2, 'Please select or enter a site location.'),
  areaSqFt: z.string().trim().max(40).optional(),
  budgetRange: z.string().trim().max(60).optional(),
  timeline: z.string().trim().max(60).optional(),
  name: z
    .string()
    .trim()
    .min(2, 'Full name is required.')
    .max(100, 'Name is too long.'),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s()-]{8,18}$/, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please describe what you want to build (at least 10 characters).')
    .max(2000, 'Description is too long.'),
  consent: z.literal(true, {
    message: 'Please agree to be contacted regarding your enquiry.',
  }),
  website: z.string().optional(), // Honeypot field
  formLoadedAt: z.number().optional(), // Minimum submit time spam check
});

export type ValidatedLeadPayload = z.infer<typeof leadFormSchema>;


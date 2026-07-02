import { z } from 'zod';

export const PROJECT_CATEGORIES = [
  'Web Development',
  'Mobile App',
  'UI/UX Design',
  'Data Science',
  'Other',
];

export const PROJECT_STATUSES = ['In Progress', 'Completed', 'On Hold'];

export const TECH_STACK_OPTIONS = {
  'Web Development': [
    'React',
    'Next.js',
    'Node.js',
    'Express',
    'MongoDB',
    'PostgreSQL',
    'Tailwind CSS',
    'TypeScript',
  ],
  'Mobile App': ['React Native', 'Flutter', 'Firebase', 'Expo', 'Android', 'iOS'],
  'UI/UX Design': ['Figma', 'Adobe XD', 'Sketch', 'ProtoPie', 'Framer'],
  'Data Science': [
    'Python',
    'R',
    'Pandas',
    'NumPy',
    'TensorFlow',
    'PyTorch',
    'Scikit-learn',
    'Jupyter',
  ],
  Other: [],
};

/** Step 1 — Category, title, short description */
export const projectStepOneSchema = z.object({
  category: z.enum(PROJECT_CATEGORIES, {
    errorMap: () => ({ message: 'Please select a category' }),
  }),
  title: z
    .string()
    .min(1, 'Title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(80, 'Title must be under 80 characters'),
  description: z
    .string()
    .min(1, 'Short description is required')
    .min(10, 'Description must be at least 10 characters')
    .max(400, 'Description must be under 400 characters'),
});

/** Step 2 — Tech stack, status, dates, links */
export const projectStepTwoSchema = z
  .object({
    techStack: z.array(z.string()).min(1, 'Add at least one technology'),
    status: z.enum(PROJECT_STATUSES, {
      errorMap: () => ({ message: 'Please select a status' }),
    }),
    startDate: z.date({ required_error: 'Start date is required', invalid_type_error: 'Start date is required' }),
    endDate: z.date().nullable().optional(),
    repoLink: z
      .string()
      .optional()
      .refine((val) => !val || /^https?:\/\/.+/.test(val), 'Enter a valid URL (starting with http/https)'),
    demoLink: z
      .string()
      .optional()
      .refine((val) => !val || /^https?:\/\/.+/.test(val), 'Enter a valid URL (starting with http/https)'),
  })
  .refine(
    (data) => !data.endDate || data.endDate >= data.startDate,
    { message: 'End date cannot be before start date', path: ['endDate'] }
  );

/** Full schema — combination of step 1 + step 2, used on final submit */
export const projectFullSchema = projectStepOneSchema.and(
  z.object({
    techStack: z.array(z.string()).min(1, 'Add at least one technology'),
    status: z.enum(PROJECT_STATUSES),
    startDate: z.date(),
    endDate: z.date().nullable().optional(),
    repoLink: z.string().optional(),
    demoLink: z.string().optional(),
  })
);

export const projectDefaultValues = {
  category: '',
  title: '',
  description: '',
  techStack: [],
  status: '',
  startDate: null,
  endDate: null,
  repoLink: '',
  demoLink: '',
};

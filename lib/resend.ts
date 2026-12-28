import { Resend } from 'resend';

// Fallback keeps the build from failing when the key is not set on Vercel.
// Real emails need RESEND_API_KEY in the Vercel environment variables.
export const resend = new Resend(process.env.RESEND_API_KEY || 're_missing_key');

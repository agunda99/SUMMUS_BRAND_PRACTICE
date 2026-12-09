export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Only set to true once the person has approved this exact wording in writing. */
  approved: boolean;
}

/**
 * Add real client quotes here after you have written approval.
 * The section stays hidden on the site until at least one approved entry exists,
 * so no invented endorsements can appear by accident.
 *
 * Example:
 * { quote: "…", name: "Jane Doe", role: "COO", company: "Acme Ltd", approved: true },
 */
export const TESTIMONIALS: Testimonial[] = [];

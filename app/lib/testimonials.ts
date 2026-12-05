/**
 * Quotes from people I've worked with. Only add one with the person's written
 * approval, and copy their words exactly. The home page hides the section when
 * this list is empty.
 */
export type Testimonial = {
  quote: string;
  name: string;
  /** Job title, if they are happy for it to be shown */
  role?: string;
  company: string;
  location?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Abdulazeez was an absolute pleasure to work with during his time at IDT. What I appreciated most about him was his willingness to take ownership and see things through. He was always open to feedback, communicated well with the team and could be relied upon to deliver on his commitments. Beyond his technical capabilities, he is respectful, approachable and genuinely passionate about what he does. I would happily recommend him and would welcome the opportunity to work with him again.",
    name: "Bernadette Chiwala",
    role: "Project and Operations Manager",
    company: "Intermediate Data Systems",
    location: "South Africa",
  },
  {
    quote:
      "I had the opportunity to work with Abdulazeez through Omdena, and it was a very positive experience. He is a talented and dedicated engineer who is always willing to learn and share his knowledge with others. I especially appreciate his ability to work with people from different backgrounds and contribute to a collaborative environment. He has a genuine interest in using AI to solve real-world problems, and this is reflected in the work he does. I wish him continued success and would be happy to collaborate with him again.",
    name: "Rasha Salim",
    role: "Project Lead",
    company: "Omdena",
  },
];

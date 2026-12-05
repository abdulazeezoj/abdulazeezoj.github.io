/**
 * Quotes from people I've worked with. Only add one with the person's written
 * approval, and copy their words exactly. A short `quote` may use only whole
 * sentences from `full`. The home page hides the section when
 * this list is empty.
 */
export type Testimonial = {
  /** Shown on the card: whole sentences copied from `full`, nothing reworded */
  quote: string;
  /** The complete approved text, shown under "Read full" */
  full: string;
  name: string;
  /** Job title, if they are happy for it to be shown */
  role?: string;
  company: string;
  location?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "What I appreciated most about him was his willingness to take ownership and see things through. He was always open to feedback, communicated well with the team and could be relied upon to deliver on his commitments.",
    full: "Abdulazeez was an absolute pleasure to work with during his time at IDT. What I appreciated most about him was his willingness to take ownership and see things through. He was always open to feedback, communicated well with the team and could be relied upon to deliver on his commitments. Beyond his technical capabilities, he is respectful, approachable and genuinely passionate about what he does. I would happily recommend him and would welcome the opportunity to work with him again.",
    name: "Bernadette Chiwala",
    role: "Project and Operations Manager",
    company: "Intermediate Data Systems",
    location: "South Africa",
  },
  {
    quote:
      "He is a talented and dedicated engineer who is always willing to learn and share his knowledge with others. I especially appreciate his ability to work with people from different backgrounds and contribute to a collaborative environment.",
    full: "I had the opportunity to work with Abdulazeez through Omdena, and it was a very positive experience. He is a talented and dedicated engineer who is always willing to learn and share his knowledge with others. I especially appreciate his ability to work with people from different backgrounds and contribute to a collaborative environment. He has a genuine interest in using AI to solve real-world problems, and this is reflected in the work he does. I wish him continued success and would be happy to collaborate with him again.",
    name: "Rasha Salim",
    role: "Project Lead",
    company: "Omdena",
  },
  {
    quote:
      "He has a natural ability to bridge the gap between business requirements and technical implementation, ensuring that what is developed genuinely addresses the intended business need.",
    full: "I had the privilege of working alongside Abdulazeez on the SanCopilot AI project, where he made a significant contribution as an AI/ML Engineer, particularly in backend development and conversational solution design.\n\nWhat stood out to me was not only his technical expertise but also his practical approach to solving problems. He has a natural ability to bridge the gap between business requirements and technical implementation, ensuring that what is developed genuinely addresses the intended business need.\n\nAbdulazeez understands that successful AI solutions require much more than a working proof of concept. He appreciates the technical considerations, attention to detail, and persistence required to take a solution through to production.\n\nHe is collaborative, committed, and never hesitant to roll up his sleeves when challenges arise. These are qualities I genuinely valued throughout our time working together.\n\nI have no hesitation in recommending Abdulazeez. He brings a rare combination of technical competence, practical thinking, and dedication that makes him an asset to any team.",
    name: "Ralph G. Steele",
    role: "Senior Project Manager",
    company: "Sanlam Group Technology",
    location: "South Africa",
  },
];

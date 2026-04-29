import { Dimension } from "@/context/AssessmentContext";

export interface Question {
  id: number;
  text: string;
  dimension: Dimension;
  reverseScore?: boolean;
}

export const questions: Question[] = [
  // A. IDENTITY CLARITY
  { id: 1, text: "I have a clear understanding of who I truly am beyond roles and titles", dimension: "Identity Clarity" },
  { id: 2, text: "I can confidently describe my identity without confusion", dimension: "Identity Clarity" },
  { id: 3, text: "My sense of self is not dependent on people’s opinions", dimension: "Identity Clarity" },
  { id: 4, text: "I know the difference between who I am and who life shaped me into", dimension: "Identity Clarity" },
  { id: 5, text: "I feel internally stable in my sense of identity", dimension: "Identity Clarity" },

  // B. BELIEF ALIGNMENT
  { id: 6, text: "My core beliefs empower me rather than limit me", dimension: "Belief Alignment" },
  { id: 7, text: "I consciously examine and question my beliefs", dimension: "Belief Alignment" },
  { id: 8, text: "I am aware of beliefs I adopted from family, culture, or past experiences", dimension: "Belief Alignment" },
  { id: 9, text: "I intentionally replace limiting beliefs with truth", dimension: "Belief Alignment" },
  { id: 10, text: "My beliefs support the future I desire", dimension: "Belief Alignment" },

  // C. INTERNAL CONFLICT
  { id: 11, text: "I often feel torn between who I am and how I live", dimension: "Internal Conflict", reverseScore: true },
  { id: 12, text: "I feel like I am performing rather than being", dimension: "Internal Conflict", reverseScore: true },
  { id: 13, text: "My actions are consistent with my values", dimension: "Internal Conflict" },
  { id: 14, text: "I experience inner peace about who I am", dimension: "Internal Conflict" },
  { id: 15, text: "I rarely feel like I’m living a double life", dimension: "Internal Conflict" },

  // D. PURPOSE ALIGNMENT
  { id: 16, text: "I have a clear sense of purpose for my life", dimension: "Purpose Alignment" },
  { id: 17, text: "My daily actions align with my long-term purpose", dimension: "Purpose Alignment" },
  { id: 18, text: "I feel direction, not just motion", dimension: "Purpose Alignment" },
  { id: 19, text: "I understand how my identity connects to my purpose", dimension: "Purpose Alignment" },
  { id: 20, text: "I am actively building toward something meaningful", dimension: "Purpose Alignment" },

  // E. BEHAVIORAL CONSISTENCY
  { id: 21, text: "My habits reflect the person I believe I am", dimension: "Behavioral Consistency" },
  { id: 22, text: "I follow through on what I commit to", dimension: "Behavioral Consistency" },
  { id: 23, text: "I act in alignment with my identity even when it’s difficult", dimension: "Behavioral Consistency" },
  { id: 24, text: "My life shows evidence of intentional growth", dimension: "Behavioral Consistency" },
  { id: 25, text: "I am disciplined in becoming who I’m meant to be", dimension: "Behavioral Consistency" },
];

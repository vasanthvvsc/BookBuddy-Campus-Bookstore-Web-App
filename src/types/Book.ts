// Book type definition
export interface Book {
  id: number;
  title: string;
  author: string;
  subject: string;
  price: number;
  cover: string;
}

export type Subject = 'All' | 'Science' | 'Literature' | 'History' | 'Mathematics' | 'Computer Science' | 'Business';

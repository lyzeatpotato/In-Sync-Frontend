export interface Task {
  id: number;
  assignment_id: number;
  title: string;
  description: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'SUBMITTED' | 'VERIFIED' | 'REJECTED';
  completed: boolean; // Derived client-side for UI
  requiresSubmission: boolean; // Derived client-side for UI logic
}

export type KarilResultEntry = {
  id: string;
  demo: boolean;
  published: boolean;

  attemptNumber: number;
  maxAttempts: number;

  submissionStatus: string;
  gradingStatus: string;
  timeRemaining: string;
  lastModified: string;

  fileName: string;
  fileDate: string;

  drillbitStatus: string;
  paperId: string;
  similarityScore: number;
  aiScore: number;
};
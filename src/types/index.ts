export interface Job {
  id: string;
  title: string;
}

export interface Candidate {
  uuid: string;
  candidateId: string;
  applicationId: string;
  firstName: string;
  lastName: string;
  email: string;
}

export type JobStatus = 'idle' | 'loading' | 'success';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastData {
  message: string;
  type: ToastType;
}

export interface ApiError {
  error: string;
  message?: string;
}

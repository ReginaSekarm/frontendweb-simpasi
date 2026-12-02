export type ToastType = 'success' | 'delete' | 'error';

export type ToastState = {
  visible: boolean;
  type: ToastType;
  title: string;
  message: string;
} | null;
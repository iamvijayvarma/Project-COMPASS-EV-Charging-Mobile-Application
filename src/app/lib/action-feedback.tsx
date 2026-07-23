import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { toast } from "sonner";

const toastDuration = 2800;

type FeedbackOptions = {
  description?: string;
  loadingMessage?: string;
  errorMessage?: string;
};

export function successFeedback(message: string, description?: string) {
  return toast.success(message, {
    description,
    duration: toastDuration,
    className: "premium-toast feedback-toast",
    descriptionClassName: "premium-toast-description",
    icon: <CircleCheck className="h-4 w-4 text-accent" aria-hidden="true" />,
  });
}

export function errorFeedback(message = "Something went wrong", description = "Please try again.") {
  return toast.error(message, {
    description,
    duration: toastDuration,
    className: "premium-toast feedback-toast feedback-toast-error",
    descriptionClassName: "premium-toast-description",
    icon: <CircleAlert className="h-4 w-4 text-destructive" aria-hidden="true" />,
  });
}

export async function runWithFeedback(
  action: () => void | Promise<void>,
  { description, loadingMessage = "Processing…", errorMessage = "We couldn't complete that action. Please try again." }: FeedbackOptions,
  successMessage: string,
) {
  const id = toast.loading(loadingMessage, {
    className: "premium-toast feedback-toast feedback-toast-loading",
    descriptionClassName: "premium-toast-description",
    icon: <LoaderCircle className="h-4 w-4 animate-spin text-primary" aria-hidden="true" />,
  });

  try {
    await action();
    toast.success(successMessage, {
      id,
      description,
      duration: toastDuration,
      className: "premium-toast feedback-toast",
      descriptionClassName: "premium-toast-description",
      icon: <CircleCheck className="h-4 w-4 text-accent" aria-hidden="true" />,
    });
  } catch {
    toast.error("Action unavailable", {
      id,
      description: errorMessage,
      duration: toastDuration,
      className: "premium-toast feedback-toast feedback-toast-error",
      descriptionClassName: "premium-toast-description",
      icon: <CircleAlert className="h-4 w-4 text-destructive" aria-hidden="true" />,
    });
  }
}

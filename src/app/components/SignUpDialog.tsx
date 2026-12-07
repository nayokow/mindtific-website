import { useState, type FormEvent, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface SignUpDialogProps {
  children: ReactNode;
  onSuccess?: () => void;
}

type DialogState = "idle" | "submitting" | "success";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignUpDialog({ children, onSuccess }: SignUpDialogProps) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<DialogState>("idle");
  const [alreadySignedUp, setAlreadySignedUp] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const trimmed = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setState("submitting");

    try {
      const { error } = await supabase
        .from("signups")
        .insert({ email: trimmed });

      if (error) {
        // Postgres unique violation = already signed up
        if (error.code === "23505") {
          setAlreadySignedUp(true);
          setState("success");
          return;
        }
        throw error;
      }

      // Send welcome email via Edge Function (fire-and-forget)
      fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-welcome-email`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: trimmed }),
        }
      ).catch(console.error);

      setAlreadySignedUp(false);
      setState("success");
    } catch (err) {
      console.error("Signup error:", err);
      toast.error("Something went wrong. Please try again.");
      setState("idle");
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      // Reset state when dialog closes
      setTimeout(() => {
        setEmail("");
        setState("idle");
        setAlreadySignedUp(false);
      }, 200);
      if (state === "success") {
        onSuccess?.();
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="bg-[#FDFBF7] border-none rounded-[24px] p-8 max-w-md">
        <AnimatePresence mode="wait">
          {state === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center text-center py-4"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
              >
                <CheckCircle2 className="w-16 h-16 text-[#7CB98B] mb-4" />
              </motion.div>
              <h3 className="text-xl font-bold text-[#152A6E] mb-2">
                {alreadySignedUp ? "You're already on the list!" : "You're on the list!"}
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed max-w-xs">
                {alreadySignedUp
                  ? "We already have your email. You'll get our latest parenting insights and updates."
                  : "You're in! We'll send you parenting insights and updates."}
              </p>
              <a
                href="https://apps.apple.com/us/app/mindtific-parenting-os/id6761089282"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2.5 bg-black text-white px-5 py-3 rounded-xl hover:bg-neutral-800 transition-colors"
                aria-label="Download Mindtific on the App Store"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 flex-shrink-0" fill="white">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div className="text-left">
                  <div className="text-[9px] leading-none mb-0.5 opacity-80">Download on the</div>
                  <div className="text-sm font-semibold leading-none">App Store</div>
                </div>
              </a>
              <button
                onClick={() => handleOpenChange(false)}
                className="mt-6 text-[#152A6E] font-semibold text-sm hover:text-[#2E4A8E] transition-colors cursor-pointer"
              >
                Got it
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <DialogHeader className="text-center mb-6">
                <DialogTitle className="text-2xl font-bold text-[#152A6E]">
                  Get Parenting Updates
                </DialogTitle>
                <DialogDescription className="text-[#6B7280] text-sm mt-2">
                  Calm words for hard moments and honest parenting insights from Mindtific. The app is live — download it free on iOS.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={state === "submitting"}
                  required
                  className="w-full h-12 rounded-[12px] border border-[#E8ECF4] bg-white px-4 text-[#2D3436] placeholder:text-[#9CA3AF] outline-none transition-all focus:border-[#152A6E] focus:ring-2 focus:ring-[#152A6E]/20 disabled:opacity-50"
                />
                <motion.button
                  type="submit"
                  disabled={state === "submitting"}
                  whileHover={state !== "submitting" ? { scale: 1.01, y: -1 } : undefined}
                  whileTap={state !== "submitting" ? { scale: 0.98 } : undefined}
                  className="w-full h-12 bg-[#152A6E] text-white rounded-2xl font-semibold text-sm hover:bg-[#2E4A8E] transition-all disabled:opacity-70 cursor-pointer"
                  style={{ boxShadow: "0 4px 12px rgba(21, 42, 110, 0.2)" }}
                >
                  {state === "submitting" ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Signing up...
                    </span>
                  ) : (
                    "Sign Up"
                  )}
                </motion.button>
              </form>
              <p className="text-[#9CA3AF] text-xs text-center mt-4">
                No spam, ever. Unsubscribe any time.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}

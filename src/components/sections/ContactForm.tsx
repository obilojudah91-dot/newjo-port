"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (values: ContactValues) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-ink/12 bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-muted/60 transition-colors duration-200 focus:border-signal";

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-signal/30 bg-signal/10 py-16 text-center"
      >
        <CheckCircle2 className="text-signal" size={32} />
        <p className="text-lg font-semibold text-ink">Message sent</p>
        <p className="max-w-xs text-sm text-muted">
          Thanks for reaching out \u2014 I read every message and usually
          reply within a day or two.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-medium text-signal underline underline-offset-4"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-[13px] font-medium text-ink/70">
            Name
          </label>
          <input
            id="name"
            className={inputClass}
            placeholder="Your full name"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1.5 text-[13px] text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-ink/70">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={inputClass}
            placeholder="you@company.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1.5 text-[13px] text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="mb-1.5 block text-[13px] font-medium text-ink/70">
          Budget range <span className="text-muted/60">(optional)</span>
        </label>
        <input
          id="budget"
          className={inputClass}
          placeholder="e.g. $500 \u2013 $2,000"
          {...register("budget")}
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-[13px] font-medium text-ink/70">
          Project details
        </label>
        <textarea
          id="message"
          rows={5}
          className={cn(inputClass, "resize-none")}
          placeholder="What are you building, and what would a great outcome look like?"
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1.5 text-[13px] text-red-600">{errors.message.message}</p>
        )}
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 size={17} className="animate-spin" />
            Sending
          </>
        ) : (
          <>
            Send Message
            <Send size={16} />
          </>
        )}
      </Button>

      {status === "error" && (
        <p className="text-[13px] text-red-600">
          Something went wrong \u2014 email me directly instead.
        </p>
      )}
    </form>
  );
}

"use client";

import { startTransition, useActionState, useCallback, useEffect, useRef } from "react";
import Script from "next/script";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "motion/react";
import { submitContactForm } from "@/app/actions/contact";
import { Alert, Building, Checked, Loader, Mail, Phone, Send } from "../Icons";
import { cn } from "@/libs/cn";
import {
  contactSchema,
  HONEYPOT_FIELD,
  type ContactFormState,
  type ContactFormInput,
  type ContactFormValues,
} from "@/libs/schemas/contact";
import { InputField } from "./InputField";

const initialState: ContactFormState = { success: false, error: null };

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: { sitekey: string; theme?: "light" | "dark" | "auto" },
  ) => string | undefined;
  reset: (widget?: string) => void;
  remove: (widget: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type FormProps = {
  /** Cloudflare Turnstile site key. The widget only renders when it is set. */
  turnstileSiteKey?: string;
};

const Form = ({ turnstileSiteKey }: FormProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | undefined>(undefined);

  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState,
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors: clientErrors },
  } = useForm<ContactFormInput, unknown, ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onSubmit",
  });

  // Clear the form after each successful send. Keyed on timestamp, because
  // `success` stays true between two sends and would not re-run the effect.
  useEffect(() => {
    if (state.success && state.timestamp) {
      reset();
      formRef.current?.reset();
    }
  }, [state.success, state.timestamp, reset]);

  // Explicit render: the implicit `.cf-turnstile` scan only runs once per page
  // load, so the widget would be missing after a client-side navigation.
  const renderTurnstile = useCallback(() => {
    const el = turnstileRef.current;
    if (!turnstileSiteKey || !el || !window.turnstile || widgetIdRef.current) return;
    widgetIdRef.current = window.turnstile.render(el, {
      sitekey: turnstileSiteKey,
      theme: "dark",
    });
  }, [turnstileSiteKey]);

  useEffect(() => {
    renderTurnstile();
    return () => {
      if (widgetIdRef.current) window.turnstile?.remove(widgetIdRef.current);
      widgetIdRef.current = undefined;
    };
  }, [renderTurnstile]);

  // Turnstile tokens are single-use: get a fresh one after every submit
  useEffect(() => {
    if (state.timestamp && widgetIdRef.current) {
      window.turnstile?.reset(widgetIdRef.current);
    }
  }, [state.timestamp]);

  // Only reach the server once the client-side check passes. This form needs
  // JS on purpose (the site already does); there is no no-JS fallback.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    void handleSubmit(() => {
      const formData = new FormData(form);
      startTransition(() => formAction(formData));
    })(e);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="relative overflow-hidden p-4 lg:p-8">
        <div className="relative z-10">
          <form
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            className="space-y-6">
            {/* Honeypot: hidden from people and screen readers, bots fill it */}
            <input
              type="text"
              name={HONEYPOT_FIELD}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] size-px opacity-0"
            />

            <InputField
              id="company"
              label="Company"
              placeholder="Ex. Acme Corp"
              autoComplete="organization"
              icon={<Building className="size-5" />}
              register={register("company")}
              error={clientErrors.company || state.fieldErrors?.company}
              disabled={isPending}
            />

            <InputField
              id="email"
              label="Email"
              type="email"
              placeholder="Ex. contact@acme.com"
              autoComplete="email"
              icon={<Mail className="size-5" />}
              register={register("email")}
              error={clientErrors.email || state.fieldErrors?.email}
              disabled={isPending}
            />

            <InputField
              id="tel"
              label="Telephone"
              type="tel"
              placeholder="Ex. 099-000-0000"
              autoComplete="tel"
              icon={<Phone className="size-5" />}
              register={register("tel")}
              error={clientErrors.tel || state.fieldErrors?.tel}
              disabled={isPending}
            />

            {turnstileSiteKey && (
              <>
                <Script
                  src={TURNSTILE_SRC}
                  strategy="lazyOnload"
                  onReady={renderTurnstile}
                />
                <div ref={turnstileRef} className="flex justify-center" />
              </>
            )}

            <div className="flex items-center justify-center p-1.5 pt-4">
              <button
                type="submit"
                disabled={isPending}
                className={cn(
                  "shrink-0 btn-pixel btn-pixel--primary-dim group min-w-[200px]",
                  isPending && "opacity-70 cursor-not-allowed",
                )}>
                <AnimatePresence mode="wait">
                  {isPending ? (
                    <motion.span
                      key="loading"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex gap-x-2 items-center justify-center">
                      <span>Sending...</span>
                      <Loader className="animate-spin" />
                    </motion.span>
                  ) : state.success ? (
                    <motion.span
                      key="success"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex gap-x-2 items-center justify-center font-bold">
                      <span>Sent Successfully</span>
                      <Checked className="size-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex gap-x-2 items-center justify-center">
                      <span>Send Message</span>
                      <Send className="size-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </form>

          {/* Cleared while sending so screen readers announce every success. */}
          <p role="status" className="sr-only">
            {state.success && !isPending ? "Your message was sent successfully." : ""}
          </p>

          <AnimatePresence>
            {state.error && !isPending && (
              <motion.div
                role="alert"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 flex gap-x-2 items-center pixel-alert">
                <Alert className="size-5" />
                <span>{state.error}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export { Form };

import { useSignIn } from "@clerk/tanstack-react-start";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { Anchor, ArrowRight, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form } from "@/components/ui/form";
import {
  InputField,
  CheckboxField,
  ButtonLoading,
} from "@/components/shared/forms";
import { loginSchema, type LoginFormValues } from "#/features/auth/auth.schema";

const useSignInApp = () => {
  const { signIn, fetchStatus } = useSignIn();
  const navigate = useNavigate();
  const [globalError, setGlobalError] = useState("");

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    if (fetchStatus === "fetching") return;
    setGlobalError("");

    try {
      const { error: clerkError } = await signIn.password({
        identifier: values.email,
        password: values.password,
      });

      if (clerkError) {
        setGlobalError(clerkError.message || "Invalid credentials.");
        return;
      }

      if (signIn.status === "complete") {
        await signIn.finalize({
          navigate: ({ decorateUrl }) => {
            const url = decorateUrl("/admin");
            if (url.startsWith("http")) {
              window.location.href = url;
            } else {
              navigate({ to: url });
            }
          },
        });
      } else {
        setGlobalError("Additional steps required for login.");
      }
    } catch (err: unknown) {
      console.error("Login error:", err);
      const clerkError = err as {
        errors?: { longMessage?: string; message?: string }[];
      };
      setGlobalError(
        clerkError.errors?.[0]?.longMessage ||
          clerkError.errors?.[0]?.message ||
          "Invalid credentials.",
      );
    }
  };

  return {
    onSubmit,
    globalError,
    fetchStatus,
    form,
  };
};

export const Route = createFileRoute("/auth/sign-in")({
  component: LoginRoute,
});

function LoginRoute() {
  const { onSubmit, globalError, fetchStatus, form } = useSignInApp();

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  const isLoading = isSubmitting || fetchStatus === "fetching";

  return (
    <div className="w-full max-w-md">
      {/* Mobile Branding */}
      <div className="md:hidden flex items-center gap-st-xs mb-st-xl">
        <Anchor className="text-primary w-8 h-8" />
        <span className="font-headline-md text-headline-md font-black text-primary tracking-tight">
          Screener.AI
        </span>
      </div>

      <div className="mb-st-xl">
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-st-xs">
          Recruiter Sign In
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Enter your credentials to access the recruitment suite.
        </p>
      </div>

      {globalError && (
        <div className="mb-6 p-st-md bg-surface border border-outline-variant text-on-surface font-body-md text-body-md rounded-lg">
          {globalError}
        </div>
      )}

      <Form {...form}>
        <form className="space-y-st-lg" onSubmit={handleSubmit(onSubmit)}>
          <InputField
            control={control}
            name="email"
            label="Email Address"
            type="email"
            placeholder="name@screener.ai"
            icon={<Mail className="w-5 h-5" />}
          />

          <div className="space-y-1 relative">
            <InputField
              control={control}
              name="password"
              label="Password"
              type="password"
              placeholder="••••••••"
              icon={<Lock className="w-5 h-5" />}
            />
            <div className="absolute right-0 top-0">
              <a
                className="font-label-caps text-label-caps text-accent hover:underline"
                href="#"
              >
                Forgot Password?
              </a>
            </div>
          </div>

          <CheckboxField
            control={control}
            name="remember"
            label="Stay signed in for 30 days"
          />

          <ButtonLoading
            type="submit"
            loading={isLoading}
            label="Sign In"
            icon={<ArrowRight className="w-5 h-5" />}
            className="w-full bg-primary !text-white py-st-md px-st-lg rounded-lg font-headline-md text-headline-md hover:bg-primary/90 active:scale-[0.98] transition-all flex justify-center items-center gap-st-xs flex-row-reverse"
          />
        </form>
      </Form>

      {/* Footer Info */}
      <div className="mt-st-xl pt-st-lg border-t border-outline-variant flex flex-col gap-st-md mt-8">
        <p className="font-body-md text-body-md text-on-surface-variant text-center">
          Don't have an account?{" "}
          <Link
            to="/auth/sign-up"
            className="text-primary font-bold hover:underline"
          >
            Sign up
          </Link>
        </p>
        <div className="flex justify-center gap-st-lg">
          <Link
            className="font-label-caps text-label-caps text-outline hover:text-on-surface uppercase tracking-wide"
            to="/"
          >
            Privacy Policy
          </Link>
          <Link
            className="font-label-caps text-label-caps text-outline hover:text-on-surface uppercase tracking-wide"
            to="/"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  );
}

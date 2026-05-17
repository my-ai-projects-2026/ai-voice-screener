import { useSignUp } from "@clerk/tanstack-react-start";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { Anchor, ArrowRight, Lock, Mail, User } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form } from "@/components/ui/form";
import {
  InputField,
  CheckboxField,
  ButtonLoading,
} from "@/components/shared/forms";
import {
  signUpSchema,
  type SignUpFormValues,
} from "#/features/auth/auth.schema";

export const Route = createFileRoute("/auth/sign-up")({
  component: SignUpRoute,
});

const useSignupApp = () => {
  const { signUp, fetchStatus } = useSignUp();
  const navigate = useNavigate();
  const [globalError, setGlobalError] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      terms: false,
    },
  });

  const onSubmit = async (values: SignUpFormValues) => {
    if (fetchStatus === "fetching") return;
    setGlobalError("");

    try {
      const { error: clerkError } = await signUp.password({
        firstName: values.firstName,
        lastName: values.lastName,
        emailAddress: values.email,
        password: values.password,
      });

      if (clerkError) {
        setGlobalError(clerkError.message || "Error creating account.");
        return;
      }

      const { error: verificationError } =
        await signUp.verifications.sendEmailCode();

      if (verificationError) {
        setGlobalError(
          verificationError.message || "Error sending verification code.",
        );
        return;
      }

      setPendingVerification(true);
    } catch (err: unknown) {
      console.error("Signup error:", err);
      const clerkError = err as {
        errors?: { longMessage?: string; message?: string }[];
      };
      setGlobalError(
        clerkError.errors?.[0]?.longMessage ||
          clerkError.errors?.[0]?.message ||
          "Error creating account.",
      );
    }
  };

  const onVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (fetchStatus === "fetching") return;

    try {
      const { error: verifyError } = await signUp.verifications.verifyEmailCode(
        { code },
      );

      if (verifyError) {
        setGlobalError(verifyError.message || "Verification failed.");
        return;
      }

      if (signUp.status === "complete") {
        await signUp.finalize({
          navigate: ({ decorateUrl }) => {
            const url = decorateUrl("/");
            if (url.startsWith("http")) {
              window.location.href = url;
            } else {
              navigate({ to: url });
            }
          },
        });
      } else {
        setGlobalError("Additional steps required for verification.");
      }
    } catch (err: unknown) {
      console.error("Verification error:", err);
      const clerkError = err as {
        errors?: { longMessage?: string; message?: string }[];
      };
      setGlobalError(
        clerkError.errors?.[0]?.longMessage ||
          clerkError.errors?.[0]?.message ||
          "Invalid code.",
      );
    }
  };

  return {
    form,
    onSubmit,
    onVerify,
    pendingVerification,
    globalError,
    fetchStatus,
    code,
    navigate,
    setCode,
  };
};

function SignUpRoute() {
  const {
    form,
    onSubmit,
    onVerify,
    pendingVerification,
    globalError,
    fetchStatus,
    code,
    setCode,
  } = useSignupApp();

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  const isLoading = isSubmitting;

  return (
    <div className="w-full max-w-md py-8">
      {/* Mobile Branding */}
      <div className="md:hidden flex items-center gap-st-xs mb-st-xl">
        <Anchor className="text-primary w-8 h-8" />
        <span className="font-headline-md text-headline-md font-black text-primary tracking-tight">
          Screener.AI
        </span>
      </div>

      {!pendingVerification ? (
        <>
          <div className="mb-st-xl">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-st-xs">
              Create Account
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Enter your details to register for the recruitment suite.
            </p>
          </div>

          {globalError && (
            <div className="mb-6 p-st-md bg-surface border border-outline-variant text-on-surface font-body-md text-body-md rounded-lg">
              {globalError}
            </div>
          )}

          <Form {...form}>
            <form className="space-y-st-lg" onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  control={control}
                  name="firstName"
                  label="First Name"
                  placeholder="Jane"
                  icon={<User className="w-5 h-5" />}
                />
                <InputField
                  control={control}
                  name="lastName"
                  label="Last Name"
                  placeholder="Doe"
                  icon={<User className="w-5 h-5" />}
                />
              </div>

              <InputField
                control={control}
                name="email"
                label="Email Address"
                type="email"
                placeholder="name@screener.ai"
                icon={<Mail className="w-5 h-5" />}
              />

              <InputField
                control={control}
                name="password"
                label="Password"
                type="password"
                placeholder="••••••••"
                icon={<Lock className="w-5 h-5" />}
              />

              <CheckboxField
                control={control}
                name="terms"
                label="I agree to the Terms of Service and Privacy Policy"
              />

              <ButtonLoading
                type="submit"
                loading={isLoading}
                label="Sign Up"
                icon={<ArrowRight className="w-5 h-5" />}
                className="w-full bg-primary text-white py-st-md px-st-lg rounded-lg font-headline-md text-headline-md hover:bg-primary/90 active:scale-[0.98] transition-all flex justify-center items-center gap-st-xs flex-row-reverse"
              />
            </form>
          </Form>

          {/* Footer Info */}
          <div className="mt-st-xl pt-st-lg border-t border-outline-variant flex flex-col gap-st-md mt-8">
            <p className="font-body-md text-body-md text-on-surface-variant text-center">
              Already have an account?{" "}
              <Link
                to="/auth/sign-in"
                className="text-primary font-bold hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="mb-st-xl">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-st-xs">
              Verify Email
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Enter the verification code sent to your email address.
            </p>
          </div>

          {globalError && (
            <div className="mb-6 p-st-md bg-surface border border-outline-variant text-on-surface font-body-md text-body-md rounded-lg">
              {globalError}
            </div>
          )}

          <form className="space-y-st-lg" onSubmit={onVerify}>
            <div className="space-y-1.5 w-full">
              <label className="font-label-caps text-label-caps text-on-surface-variant">
                Verification Code
              </label>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="123456"
                className="w-full pl-3 pr-4 py-2.5 bg-white border border-outline-variant rounded-lg text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-outline-variant"
                required
              />
            </div>

            <ButtonLoading
              loading={fetchStatus === "fetching"}
              label="Verify Email"
              icon={<ArrowRight className="w-5 h-5" />}
              className="w-full bg-primary text-white py-st-md px-st-lg rounded-lg font-headline-md text-headline-md hover:bg-primary/90 active:scale-[0.98] transition-all flex justify-center items-center gap-st-xs flex-row-reverse"
            />
          </form>
        </>
      )}
    </div>
  );
}

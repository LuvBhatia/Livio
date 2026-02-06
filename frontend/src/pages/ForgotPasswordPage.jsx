import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link } from "react-router";
import { ShipWheelIcon } from "lucide-react";
import { requestPasswordReset } from "../lib/api";
import { useThemeStore } from "../store/useThemeStore";
import toast from "react-hot-toast";

const ForgotPasswordPage = () => {
  const { theme } = useThemeStore();
  const [email, setEmail] = useState("");

  const { mutate, isPending } = useMutation({
    mutationFn: requestPasswordReset,
    onSuccess: (data) => {
      toast.success(data.message || "If that email is registered, you will receive a reset link shortly.");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Something went wrong. Please try again.");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate(email);
  };

  return (
    <div
      className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"
      data-theme={theme}
    >
      <div className="border border-primary/25 w-full max-w-md mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-start gap-2">
          <ShipWheelIcon className="size-7 text-primary" />
          <span className="text-2xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
            LIVIO
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-semibold">Forgot your password?</h1>
          <p className="text-sm opacity-70">
            Enter the email connected to your account. We&apos;ll send a link to reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control w-full space-y-2">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              className="input input-bordered w-full"
              placeholder="hello@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={isPending}>
            {isPending ? (
              <>
                <span className="loading loading-spinner loading-xs" />
                Sending link...
              </>
            ) : (
              "Send reset link"
            )}
          </button>
        </form>

        <div className="text-center text-sm">
          <Link to="/login" className="text-primary hover:underline">
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;


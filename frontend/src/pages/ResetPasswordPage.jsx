import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, useParams, Link } from "react-router";
import { ShipWheelIcon } from "lucide-react";
import { resetPassword } from "../lib/api";
import { useThemeStore } from "../store/useThemeStore";
import toast from "react-hot-toast";

const ResetPasswordPage = () => {
  const { theme } = useThemeStore();
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { mutate, isPending } = useMutation({
    mutationFn: resetPassword,
    onSuccess: (data) => {
      toast.success(data.message || "Password reset successfully. You can now log in.");
      navigate("/login");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Reset link is invalid or has expired.");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    mutate({ token, password });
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
          <h1 className="text-xl font-semibold">Set a new password</h1>
          <p className="text-sm opacity-70">
            Choose a strong password for your Livio account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control w-full space-y-2">
            <label className="label">
              <span className="label-text">New password</span>
            </label>
            <input
              type="password"
              className="input input-bordered w-full"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />
          </div>

          <div className="form-control w-full space-y-2">
            <label className="label">
              <span className="label-text">Confirm password</span>
            </label>
            <input
              type="password"
              className="input input-bordered w-full"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
            />
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={isPending}>
            {isPending ? (
              <>
                <span className="loading loading-spinner loading-xs" />
                Updating password...
              </>
            ) : (
              "Update password"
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

export default ResetPasswordPage;


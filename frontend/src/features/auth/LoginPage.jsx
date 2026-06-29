import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { Button } from "../../components/common/Button.jsx";
import { Input } from "../../components/common/FormFields.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { AuthShell } from "./AuthShell.jsx";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values) {
    try {
      const user = await login(values);

      toast.success(`Welcome ${user.name}`);

      const requested = location.state?.from?.pathname;

      navigate(requested || `/${user.role}/dashboard`, {
        replace: true,
      });
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <AuthShell
      title="Login to BlockVote"
      description="Secure blockchain voting system"
    >
      <form
        className="grid gap-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Input
          label="Email"
          type="email"
          error={errors.email}
          {...register("email", {
            required: "Email is required",
          })}
        />

        <Input
          label="Password"
          type="password"
          error={errors.password}
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Minimum 6 characters",
            },
          })}
        />

        <div className="flex items-center justify-between text-sm">
          <Link
            className="font-semibold text-primary"
            to="/forgot-password"
          >
            Forgot Password?
          </Link>
        </div>

        <Button
          type="submit"
          loading={isSubmitting}
        >
          Login
        </Button>

        <p className="text-center text-sm text-slate-500">
          Don't have an account?{" "}
          <Link
            className="font-bold text-primary"
            to="/register"
          >
            Register
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
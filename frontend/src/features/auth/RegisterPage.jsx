import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../components/common/Button.jsx";
import {
  FileUpload,
  Input,
  Select,
} from "../../components/common/FormFields.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { AuthShell } from "./AuthShell.jsx";

export default function RegisterPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const password = watch("password");

  async function onSubmit(values) {
    try {
      await registerUser(values);

      alert(
        "Registration successful! Your account has been created. Please wait for admin approval."
      );

      navigate("/login");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  }

  return (
    <AuthShell
      title="Register for voter approval"
      description="Submit your information to create a secure voter account."
    >
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Full Name"
            error={errors.name}
            {...register("name", {
              required: "Full name is required",
            })}
          />

          <Input
            label="Email"
            type="email"
            error={errors.email}
            {...register("email", {
              required: "Email is required",
            })}
          />
        </div>

        <Input
          label="Password"
          type="password"
          error={errors.password}
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must contain at least 6 characters",
            },
          })}
        />

        <Input
          label="Confirm Password"
          type="password"
          error={errors.confirmPassword}
          {...register("confirmPassword", {
            required: "Confirm your password",
            validate: (value) =>
              value === password || "Passwords do not match",
          })}
        />

        <Input
          label="Wallet Address"
          error={errors.wallet}
          {...register("wallet")}
        />

        <Select
          label="Constituency"
          {...register("constituency")}
        >
          <option value="">Select Constituency</option>
          <option>North District</option>
          <option>East District</option>
          <option>South District</option>
          <option>West District</option>
        </Select>

        <FileUpload
          label="Upload Identity Proof (Optional)"
        />

        <Button
          type="submit"
          loading={isSubmitting}
        >
          Register
        </Button>

        <p className="text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link
            className="font-bold text-primary"
            to="/login"
          >
            Login
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
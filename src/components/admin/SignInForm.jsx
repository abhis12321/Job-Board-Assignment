"use client";
import { useState } from "react";
import {
  EyeIcon,
  EyeOffIcon,
  MailIcon,
  LockIcon,
  Loader2Icon,
} from "lucide-react";
import { authAPI } from "@/api/auth";
import { CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useMutationHandler } from "@/hooks/useMutationHandler";
import { useToast } from "../toast/toastProvider";
import { validateEmail, validatePassword } from "@/utils/validation";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignInForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const { toast } = useToast();
  const router = useRouter();

  // Use the mutation handler for login
  const loginMutation = useMutationHandler(authAPI.signin, {
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Your have signed-in successfully as admin!",
      });
      router.refresh();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Sign-in Failed, Try again!",
        variant: "destructive",
      });

      toast({
        title: "Error",
        description: error?.message || "Invalid Credentials! Try Again...",
        variant: "destructive",
      });
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear validation error for this field
    if (validationErrors[name]) {
      setValidationErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  const validateForm = () => {
    const errors = {};

    const emailError = validateEmail(formData.email);
    if (emailError) errors.email = emailError;

    const passwordError = validatePassword(formData.password);
    if (passwordError) errors.password = passwordError;

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    loginMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justifycenter bg-gray-100">
      {/* Header */}
      <header className="w-full bg-white shadow-sm border-b ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            <nav className="flex space-x-4">
              <Link href="/" className="text-gray-600 hover:text-gray-800">
                Jobs
              </Link>
              <Link
                href="/admin"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Admin
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="w-full flex gap-10 flex-col items-center justify-center px-4 py-8 flex-1">
        <div className="w-[500px] h-[400px] flex flex-col items-center justify-center rounded-xl shadow-[0_0_5px_gray] hover:shadow-black/70 bg-white">
          <form
            onSubmit={handleSubmit}
            className="w-[396px] h-[381px] flex flex-col items-stretch justify-evenly"
          >
            <CardHeader className="items-center">
              <CardTitle className="font-bold text-center text-[28px] text-gray-900">
                Welcome Back
              </CardTitle>
              <p className="text-center text-gray-600 mt-2 text-[19px]">
                We are so happy to see you again
              </p>
            </CardHeader>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <MailIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  disabled={loginMutation.isPending}
                  className="pl-12 py-[12px]"
                  required
                />
              </div>
              {validationErrors.email && (
                <p className="mt-1 text-sm text-red-600">
                  {validationErrors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <LockIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  disabled={loginMutation.isPending}
                  className="pl-12 pr-12 py-[12px]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  disabled={loginMutation.isPending}
                >
                  {showPassword ? (
                    <EyeOffIcon className="h-6 w-6" />
                  ) : (
                    <EyeIcon className="h-6 w-6" />
                  )}
                </button>
              </div>
              {validationErrors.password && (
                <p className="mt-1 text-sm text-red-600">
                  {validationErrors.password}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full py-[12px]"
              disabled={loginMutation.isPending}
              size=""
              variant="blue"
            >
              {loginMutation.isPending ? (
                <>
                  <Loader2Icon className="h-6 w-6 mr-2 animate-spin duration-300" />
                  Logging in...
                </>
              ) : (
                "Login Now"
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

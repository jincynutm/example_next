"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import {
  User as UserIcon,
  Mail,
  UserRoundPen,
  Save,
  X,
  ArrowLeft,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

export default function EditUserPage() {
  const [user, setUser] = useState<User | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();
  const params = useParams();
  const userId = params?.id as string;

  const isEmailValid = useMemo(() => {
    if (!email) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }, [email]);

  const canSubmit =
    firstName.trim() && lastName.trim() && isEmailValid && !saving;

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`https://reqres.in/api/users/${userId}`, {
          headers: { "x-api-key": "reqres-free-v1" },
        });
        const data = await response.json();

        if (response.ok) {
          setUser(data.data);
          setFirstName(data.data.first_name);
          setLastName(data.data.last_name);
          setEmail(data.data.email);
        } else {
          setError("Failed to fetch user details");
        }
      } catch {
        setError("Network error occurred");
      } finally {
        setLoading(false);
      }
    };

    if (userId) fetchUser();
  }, [userId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`https://reqres.in/api/users/${userId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "reqres-free-v1",
        },
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          email,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("User updated successfully!");
        setTimeout(() => router.push("/users"), 1500);
      } else {
        setError(data?.error || "Failed to update user");
      }
    } catch {
      setError("Network error occurred");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center p-6">
        <div className="rounded-2xl border border-white/20 bg-white/80 px-8 py-10 backdrop-blur-xl text-center shadow-2xl">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
            <UserRoundPen className="h-7 w-7" aria-hidden />
          </div>
          <div className="flex items-center justify-center gap-3 text-indigo-700">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            <p className="font-medium">Loading user details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <AlertCircle className="mx-auto h-6 w-6 text-red-500" aria-hidden />
          <p className="mt-3 text-red-700 font-medium">User not found</p>
          <button
            onClick={() => router.push("/users")}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to Users
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
        <div className="mx-auto p-4">
          <div className="grid grid-cols-3 items-center">
            <div className="justify-self-start">
              <button
                onClick={() => router.push("/users")}
                className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Back
              </button>
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-semibold text-gray-900">
                Edit User
              </h1>
              <p className="text-sm text-gray-500">
                Update user profile information
              </p>
            </div>

            <div className="justify-self-end w-16" aria-hidden />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-6 md:grid-cols-[220px,1fr]">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col items-center">
              <div className="relative">
                <Image
                  src={user.avatar}
                  alt={`${user.first_name} ${user.last_name}`}
                  width={128}
                  height={128}
                  className="h-32 w-32 rounded-full object-cover ring-2 ring-indigo-100"
                />
                <span className="absolute -bottom-1 -right-1 inline-flex items-center justify-center rounded-full bg-indigo-600 p-2 text-white shadow">
                  <UserIcon className="h-4 w-4" aria-hidden />
                </span>
              </div>
              <p className="mt-4 text-lg font-semibold text-gray-900">
                {user.first_name} {user.last_name}
              </p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="space-y-3">
              {error && (
                <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 flex-none text-red-500"
                    aria-hidden
                  />
                  <span>{error}</span>
                </div>
              )}
              {success && (
                <div className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 flex-none text-emerald-600"
                    aria-hidden
                  />
                  <span>{success}</span>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-5">
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  First Name
                </label>
                <div className="relative flex items-center rounded-xl border border-gray-200 bg-white shadow-sm transition focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100">
                  <span className="pl-3 text-gray-400">
                    <UserRoundPen className="h-5 w-5" aria-hidden />
                  </span>
                  <input
                    id="firstName"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full rounded-xl border-0 bg-transparent px-3 py-3 text-gray-900 placeholder-gray-400 outline-none"
                    placeholder="First name"
                    required
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Last Name
                </label>
                <div className="relative flex items-center rounded-xl border border-gray-200 bg-white shadow-sm transition focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100">
                  <span className="pl-3 text-gray-400">
                    <UserRoundPen className="h-5 w-5" aria-hidden />
                  </span>
                  <input
                    id="lastName"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full rounded-xl border-0 bg-transparent px-3 py-3 text-gray-900 placeholder-gray-400 outline-none"
                    placeholder="Last name"
                    required
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <div
                  className={[
                    "relative flex items-center rounded-xl border bg-white shadow-sm transition focus-within:ring-4 focus-within:ring-indigo-100",
                    isEmailValid
                      ? "border-gray-200 focus-within:border-indigo-400"
                      : "border-red-300",
                  ].join(" ")}
                >
                  <span className="pl-3 text-gray-400">
                    <Mail className="h-5 w-5" aria-hidden />
                  </span>
                  <input
                    id="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border-0 bg-transparent px-3 py-3 text-gray-900 placeholder-gray-400 outline-none"
                    placeholder="you@example.com"
                    required
                    aria-invalid={!isEmailValid}
                  />
                </div>
                {!isEmailValid && (
                  <p className="mt-1.5 text-xs text-red-600">
                    Invalid email format
                  </p>
                )}
              </div>
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className={[
                    "inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg transition",
                    canSubmit
                      ? "bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300"
                      : "bg-indigo-400 cursor-not-allowed opacity-70",
                  ].join(" ")}
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-5 w-5" aria-hidden />
                      Save Changes
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => router.push("/users")}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
                >
                  <X className="h-5 w-5" aria-hidden />
                  Cancel
                </button>
              </div>
            </form>

            <p className="mt-6 text-center text-xs text-gray-500">
              Changes are sent to Reqres mock API for demonstration purposes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Image from 'next/image';
import {
  AlertTriangle,
  ArrowLeft,
  Loader2,
  Trash2,
  XCircle,
  User as UserIcon,
  Mail,
} from 'lucide-react';

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

export default function DeleteUserPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const params = useParams();
  const userId = params?.id as string;

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`https://reqres.in/api/users/${userId}`, {
          headers: { 'x-api-key': 'reqres-free-v1' },
        });
        const data = await response.json();

        if (response.ok) {
          setUser(data.data);
        } else {
          setError('Failed to fetch user details');
        }
      } catch {
        setError('Network error occurred');
      } finally {
        setLoading(false);
      }
    };

    if (userId) fetchUser();
  }, [userId]);

  const handleDelete = async () => {
    setDeleting(true);
    setError('');

    try {
      const response = await fetch(`https://reqres.in/api/users/${userId}`, {
        method: 'DELETE',
        headers: { 'x-api-key': 'reqres-free-v1' },
      });

      if (response.ok || response.status === 204) {
        router.push('/users?deleted=true');
      } else {
        setError('Failed to delete user');
      }
    } catch {
      setError('Network error occurred');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center p-6">
        <div className="rounded-2xl border border-white/20 bg-white/80 px-8 py-10 backdrop-blur-xl text-center shadow-2xl">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-600 text-white shadow-md">
            <Trash2 className="h-7 w-7" aria-hidden />
          </div>
          <div className="flex items-center justify-center gap-3 text-rose-700">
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
          <XCircle className="mx-auto h-6 w-6 text-red-500" aria-hidden />
          <p className="mt-3 text-red-700 font-medium">User not found</p>
          <button
            onClick={() => router.push('/users')}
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
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push('/users')}
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back
          </button>
          <h1 className="text-lg sm:text-xl font-semibold text-gray-900">Delete User</h1>
          <div className="w-16" />
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-rose-700">
              <AlertTriangle className="h-8 w-8" aria-hidden />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              Are you sure you want to delete this user?
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              This action cannot be undone. The account will be permanently removed.
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
            <div className="relative">
              <Image
                className="rounded-full object-cover ring-2 ring-rose-100"
                src={user.avatar}
                alt={`${user.first_name} ${user.last_name}`}
                width={56}
                height={56}
              />
              <span className="absolute -bottom-1 -right-1 inline-flex items-center justify-center rounded-full bg-indigo-600 p-1.5 text-white shadow">
                <UserIcon className="h-3.5 w-3.5" aria-hidden />
              </span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-900">
                {user.first_name} {user.last_name}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 truncate text-sm text-gray-600">
                <Mail className="h-4 w-4 text-gray-400" aria-hidden />
                {user.email}
              </p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
            >
              <XCircle className="mt-0.5 h-5 w-5 flex-none text-red-500" aria-hidden />
              <span>{error}</span>
            </div>
          )}

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleDelete}
              disabled={deleting}
              className={[
                'inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-sm transition',
                deleting
                  ? 'bg-rose-400 cursor-not-allowed'
                  : 'bg-rose-600 hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-300',
              ].join(' ')}
            >
              {deleting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="h-5 w-5" aria-hidden />
                  Delete User
                </>
              )}
            </button>

            <button
              onClick={() => router.push('/users')}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden />
              Cancel
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-gray-500">
            Deletion is performed against Reqres mock API for demonstration purposes.
          </p>
        </div>
      </div>
    </div>
  );
}

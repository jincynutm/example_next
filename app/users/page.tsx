'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import {
  Users as UsersIcon,
  Plus,
  LogOut,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Loader2,
  RefreshCw,
} from 'lucide-react';

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

interface UsersResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const router = useRouter();
  const searchParams = useSearchParams();

  const fetchUsers = async (page: number = 1) => {
    const firstLoad = users.length === 0 && page === 1;
    firstLoad ? setLoading(true) : setFetching(true);
    setError('');

    try {
      const response = await fetch(`https://reqres.in/api/users?page=${page}`, {
        headers: {
          'x-api-key': 'reqres-free-v1',
        },
      });
      const data: UsersResponse = await response.json();

      if (response.ok) {
        setUsers(data.data);
        setCurrentPage(data.page);
        setTotalPages(data.total_pages);
      } else {
        setError('Failed to fetch users');
      }
    } catch {
      setError('Network error occurred');
    } finally {
      setLoading(false);
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (searchParams.get('deleted') === 'true') {
      setSuccess('User deleted successfully!');
      router.replace('/users', { scroll: false });
      const t = setTimeout(() => setSuccess(''), 3000);
      return () => clearTimeout(t);
    }
  }, [searchParams, router]);

  const handleEdit = (userId: number) => {
    router.push(`/users/${userId}/edit`);
  };

  const handleDelete = (userId: number) => {
    router.push(`/users/${userId}/delete`);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || fetching) return;
    fetchUsers(page);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center p-6">
        <div className="rounded-2xl border border-white/20 bg-white/80 px-8 py-10 backdrop-blur-xl text-center shadow-2xl">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
            <UsersIcon className="h-7 w-7" aria-hidden />
          </div>
          <div className="flex items-center justify-center gap-3 text-indigo-700">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            <p className="font-medium">Loading users...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow">
                <UsersIcon className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Manage Users</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-lg bg-red-400 px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-300"
              >
                <LogOut className="h-4 w-4" aria-hidden />
                Logout
              </button>
            </div>
          </div>

          {/* Status banners */}
          <div className="mt-4 space-y-3">
            {error && (
              <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
                <AlertCircle className="mt-0.5 h-5 w-5 flex-none text-red-500" aria-hidden />
                <span>{error}</span>
                <button
                  onClick={() => fetchUsers(currentPage)}
                  className="ml-auto inline-flex items-center gap-1 rounded-md px-2 py-1 text-red-700 hover:bg-red-100"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden />
                  Retry
                </button>
              </div>
            )}
            {success && (
              <div className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-emerald-600" aria-hidden />
                <span>{success}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Users list */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <div
              key={user.id}
              className="group rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-indigo-100">
                  <Image
                    src={user.avatar}
                    alt={`${user.first_name} ${user.last_name}`}
                    width={56}
                    height={56}
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {user.first_name} {user.last_name}
                  </p>
                  <p className="truncate text-sm text-gray-500">{user.email}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  onClick={() => handleEdit(user.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  <Edit className="h-4 w-4" aria-hidden />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-rose-700"
                >
                  <Trash2 className="h-4 w-4" aria-hidden />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {users.length === 0 && !error && (
          <div className="mt-16 flex flex-col items-center justify-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
              <UsersIcon className="h-6 w-6" aria-hidden />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-gray-900">No users</h3>
            <p className="mt-1 text-sm text-gray-600">
              Try refreshing the page or come back later.
            </p>
            <button
              onClick={() => fetchUsers(currentPage)}
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <RefreshCw className="h-4 w-4" aria-hidden />
              Refresh
            </button>
          </div>
        )}

        {/* Pagination */}
        <div className="mt-10 flex items-center justify-center">
          <nav className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white p-1 shadow-sm">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1 || fetching}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden />
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                disabled={fetching}
                className={[
                  'inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium transition',
                  page === currentPage
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-gray-700 hover:bg-gray-50',
                ].join(' ')}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages || fetching}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </nav>
        </div>

        {/* Fetching overlay (when switching pages) */}
        {fetching && (
          <div className="fixed inset-x-0 bottom-6 flex items-center justify-center">
            <div className="rounded-full bg-gray-900/80 px-3 py-1.5 text-xs text-white shadow-lg backdrop-blur">
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Loading page {currentPage}...
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

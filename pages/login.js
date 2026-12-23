import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { FaLock, FaEnvelope, FaArrowLeft, FaSignInAlt } from 'react-icons/fa';

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;
    const formData = new FormData(event.currentTarget);
    setError('');
    setLoading(true);
    try {
      const result = await signIn('credentials', {
        email: formData.get('email'),
        password: formData.get('password'),
        redirect: false,
      });
      if (result?.ok) {
        router.push('/admin/dashboard');
      } else if (result?.error === 'CredentialsSignin') {
        setError('Invalid email or password. Please try again.');
      } else {
        setError('Sign-in is currently unavailable. Check server configuration.');
      }
    } catch {
      setError('Unable to reach the server. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head>
        <title>Admin Login | Suraj Gupta Portfolio</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f9fafb] px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[#e5e7eb] bg-white p-8 shadow-xl shadow-slate-200/60">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#5b5ce6]/10 text-[#5b5ce6]">
              <FaLock className="h-5 w-5" />
            </div>
            <h1 className="font-display text-2xl font-bold text-[#111827]">Admin Login</h1>
            <p className="mt-2 text-sm text-[#4b5563]">
              Sign in to manage projects, skills, services, and experience.
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-[#111827]">
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7280]" />
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="admin@example.com"
                  className="w-full rounded-lg border border-[#d1d5db] bg-white py-2.5 pl-10 pr-4 text-sm text-[#111827] placeholder-[#9ca3af] outline-none transition focus:border-[#5b5ce6] focus:ring-2 focus:ring-[#5b5ce6]/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-[#111827]">
                Password
              </label>
              <div className="relative">
                <FaLock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7280]" />
                <input
                  id="login-password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-[#d1d5db] bg-white py-2.5 pl-10 pr-4 text-sm text-[#111827] placeholder-[#9ca3af] outline-none transition focus:border-[#5b5ce6] focus:ring-2 focus:ring-[#5b5ce6]/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#5b5ce6] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#4f46e5] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FaSignInAlt className="h-4 w-4" />
              {loading ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-6 border-t border-[#e5e7eb] pt-5 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#4b5563] transition hover:text-[#111827]"
            >
              <FaArrowLeft className="h-3.5 w-3.5" />
              Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

LoginPage.adminPage = true;

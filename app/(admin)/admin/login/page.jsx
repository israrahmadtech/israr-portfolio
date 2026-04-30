"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { portfolioProfile } from "@/app/data/portfolio.js";

export default function AdminLogin() {
    const [loading, setLoading] = useState(false);

    async function handleLogin(e) {
        e.preventDefault();

        const username = e.target.username.value;
        const password = e.target.password.value;

        if (!username || !password) {
            toast.error("Username & password required");
            return;
        }

        try {
            setLoading(true);

            const res = await fetch("/api/login", {
                method: "POST",
                cache: "no-store",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Login failed");
            }

            toast.success("Welcome Admin 👋");
            window.location.assign("/admin/dashboard");
        } catch (err) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed left-0 top-0 z-[999999] flex h-screen w-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.22),transparent_30%),linear-gradient(180deg,#f5f1ff,#ede7ff)] p-4 dark:bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.28),transparent_24%),linear-gradient(180deg,#0a0611,#13091f)]">
            <form
                onSubmit={handleLogin}
                className="w-full max-w-md rounded-[28px] border border-violet-500/20 bg-white/75 p-6 shadow-[0_30px_120px_-40px_rgba(94,14,192,0.8)] backdrop-blur-xl dark:bg-black/30"
            >
                <div className="mb-6">
                    <span className="inline-flex rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs 2xl:text-sm font-medium uppercase tracking-[0.2em] text-violet-500">
                        Secure Access
                    </span>
                </div>
                <h1 className="text-2xl 2xl:text-4xl font-bold text-violet-600 dark:text-white">
                    {portfolioProfile.brand} Admin
                </h1>
                <p className="mt-1 text-sm 2xl:text-lg leading-6 text-zinc-600 dark:text-violet-200">
                    Access the portfolio control panel for projects, leads, highlights, and content updates.
                </p>

                <div className="mt-6 space-y-4">
                    <input
                        name="username"
                        type="text"
                        placeholder="Username"
                        className="w-full rounded-xl border border-violet-500/20 bg-white/80 px-4 py-3 text-sm 2xl:text-lg text-zinc-900 outline-none transition focus:border-violet-500/80 dark:bg-black/30 dark:text-white"
                    />

                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        className="w-full rounded-xl border border-violet-500/20 bg-white/80 px-4 py-3 text-sm 2xl:text-lg text-zinc-900 outline-none transition focus:border-violet-500/80 dark:bg-black/30 dark:text-white"
                    />

                    <button
                        disabled={loading}
                        className="w-full rounded-xl bg-violet-500 py-3 text-sm 2xl:text-lg font-medium text-white transition hover:bg-violet-600 disabled:opacity-50"
                    >
                        {loading ? "Signing in..." : "Login"}
                    </button>
                </div>
            </form>
        </div>
    );
}

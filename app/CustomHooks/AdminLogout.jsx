import toast from "react-hot-toast";

export function useLogout() {
    const handleLogout = async () => {
        try {
            const res = await fetch("/api/logout", { method: "POST", cache: "no-store" });
            
            if (!res.ok) throw new Error("Logout failed");

            await res.json();

            toast.success("Logged out successfully");
            window.location.assign("/admin/login");
        } catch (err) {
            toast.error(err.message);
        }
    };

    return handleLogout;
}

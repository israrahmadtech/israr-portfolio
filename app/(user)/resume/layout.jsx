/* The resume page is a client component (tab state), so it cannot
   export metadata; this pass-through layout names the route so its
   tab/history/screen-reader announcement is not the home title. */
export const metadata = {
  title: "Resume",
  description:
    "Resume and certificates of Israr Ahmad — MERN Stack and Next.js developer.",
};

export default function ResumeLayout({ children }) {
  return children;
}

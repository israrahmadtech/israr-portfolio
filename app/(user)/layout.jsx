import CursorEffect from "../components/CursorEffect/CursorEffect";
import DarkModeToggle from "../components/DarkMode/DarkMode";
import FooterV2 from "../components/Footer/FooterV2";
import SidebarV2 from "../components/Sidebar/SidebarV2";

export default function UserLayout({ children }) {
  return (
    <>
      <div
        id="root"
        className="relative w-full min-h-screen grid grid-cols-[350px_1fr] max-w-[1920px] mx-auto"
      >
        <SidebarV2 />

        <main
          id="main"
          className="w-full h-screen relative z-40 overflow-y-auto"
        >
          <DarkModeToggle />
          {children}
          <FooterV2 />
        </main>
      </div>

      <CursorEffect />
    </>
  );
}

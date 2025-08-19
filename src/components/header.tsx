import Link from "next/link";
import AddBlog from "./buttons/add-blog";
import SearchBlog from "./buttons/search-input";
import Loginpage from "./login";
import SignupPage from "./signup";
import { ModeToggle } from "./buttons/mode-toggle";

export default function HeaderPage() {
  return (
    <header className="flex p-6 justify-center-safe items-center gap-4">
      <Link href={"/my-blogs"}>my-blogs</Link>
      <AddBlog />
      <SearchBlog />
      <Loginpage />
      <SignupPage />
      <ModeToggle />
    </header>
  );
}

import { Input } from "../ui/input";

export default function SearchBlog() {
  return (
    <div>
      <form action={"/search"}>
        <Input type="text" name="q" placeholder="Search blogs here..." />
      </form>
    </div>
  );
}

import { redirect } from "next/navigation";

export default function Home() {
  redirect("/categories/status-feedback");
}

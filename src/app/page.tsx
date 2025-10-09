import { Button } from "@/components/ui/button";
import Image from "next/image";
import { signIn } from "./actions/signIn";
import { signOut } from "./actions/signOut";
import { auth } from "@/auth";

export default async function Home() {
  const session = await auth()
  return (
    <div>
     Hiii
    </div>
  );
}

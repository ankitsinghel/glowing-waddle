import { Button } from "@/components/ui/button";
import Image from "next/image";
import { signIn } from "./actions/signIn";
import { signOut } from "./actions/signOut";

export default async function Home() {
  return (
    <>
      <form action={signIn}>
        <Button className="flex items-center gap-2 cursor-pointer">
          SIgnUp
        </Button>
      </form>
      <form action={signOut}>
        <Button>Logout</Button>
      </form>
    </>
  );
}

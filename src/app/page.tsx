import Link from "next/link";
import { Button } from "@/components/ui/button"; // shadcn/ui button

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <h1 className="text-3xl md:text-5xl font-bold mb-4">
        Welcome to Burhani Guards Ujjain
      </h1>
      <p className="text-lg md:text-xl mb-6 max-w-xl">
        In khidmat of Aqa Maula (T.U.S)
      </p>

      {/* Buttons */}
      <div className="flex gap-4 mt-4">
        <Link href="/login">
          <Button className="bg-green-700 hover:bg-green-900">Login</Button>
        </Link>
        <Link href="/register">
          <Button className="bg-amber-500 hover:bg-amber-700">Register</Button>
        </Link>
      </div>
    </>
  );
}

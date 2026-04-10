import { SignIn } from "@/components/sign-in";

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-3xl my-4">poc-authjs</h1>
      <div className="mt-8">
        <SignIn />
      </div>
    </div>
  )
}
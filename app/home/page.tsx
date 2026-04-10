import { auth } from "@/auth"

export default async function Page() {
  const session = await auth()

  console.log(session)
  if(!session?.user) return null

  return (
    <div>
      <h1 className="text-3xl my-4">Home.tsx</h1>
      <p>{session.user.name}</p>
      <p>{session.user.id}</p>
      <p>{session.user.email}</p>
      <p>{session.user.image}</p>
      <p>{session.user.extraProp}</p>
    </div>
  )
}
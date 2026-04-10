import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {
          type: "email",
          label: "Email",
          placeholder: "guest@hoge.com"
        },
        password: {
          type: "password",
          label: "Password",
          placeholder: "hoge"
        }
      },
      async authorize(credentials) {
        const user = { id: "5", name: "guest", email: "hoge", image: "fooimage", "extraProp": "extraPropValue" }

        return user
      },
    }),
    //  By default, the `id` property does not exist on `token` or `session`. See the [TypeScript](https://authjs.dev/getting-started/typescript) on how to add it.
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) { // User is available during sign-in
        token.id = user.id
        token.extraProp = user.extraProp
      }
      return token
    },
    session({ session, token }) {
      session.user.id = token.id
      session.user.extraProp = token.extraProp
      return session
    },
  },
})
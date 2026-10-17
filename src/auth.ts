import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [GitHub],
  pages: {
    signIn: "/auth/signin",
  },
  callbacks: {
    authorized: async ({ auth }) => {
      // Only allow your GitHub username
      return auth?.user?.name === "audiencewizard" || auth?.user?.email === "up2gpt@gmail.com";
    },
  },
  secret: process.env.AUTH_SECRET,
});
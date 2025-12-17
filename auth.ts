import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

// If NEXTAUTH_SECRET is not set, generate a random one
// Note: In production, you should set a secure secret in your environment variables
const secret = process.env.NEXTAUTH_SECRET || '2gyZ3GDw3LHZQKDhPmPDL3sjREVRXPr8';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [GitHub],
  secret,
  callbacks: {    async signIn({ user }) {
      // In a real application, you would store user data in a database here
      // For now, we'll just return true to allow sign in
      return true;
    },    async jwt({ token, profile }) {
      if (profile) {
        // Store the GitHub profile information directly in the token
        // Using type assertion since we know this is a GitHub profile
        const githubProfile = profile as { id: string; login: string; bio?: string };
        token.id = githubProfile.id;
        token.username = githubProfile.login;
        token.bio = githubProfile.bio || "";
      }
      return token;
    },
    async session({ session, token }) {
      // Pass the token data to the session
      Object.assign(session, {
        id: token.id,
        username: token.username,
        bio: token.bio,
      });
      return session;
    },
  },
});

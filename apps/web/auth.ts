import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { apiUrl } from "@/lib/api";

interface SyncAuthResponse {
  user?: {
    id?: string;
    email?: string;
    name?: string;
    avatar?: string;
    role?: string;
  };
  access_token?: string;
  refresh_token?: string;
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google,
    Credentials({
      name: 'Admin Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const email = credentials?.email as string | undefined;
        const password = credentials?.password as string | undefined;
        const adminEmail = process.env.ADMIN_TEST_EMAIL;
        const adminPassword = process.env.ADMIN_TEST_PASSWORD;

        if (!email || !password || email !== adminEmail || password !== adminPassword) {
          return null;
        }

        try {
          const res = await fetch(apiUrl('/api/auth/sync'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email,
              name: 'Test Admin',
            }),
          });

          if (res.ok) {
            const data = (await res.json()) as SyncAuthResponse;
            return {
              id: data.user?.id ?? email,
              email,
              name: data.user?.name ?? 'Test Admin',
              image: data.user?.avatar,
              role: 'ADMIN',
              accessToken: data.access_token,
              refreshToken: data.refresh_token,
            };
          }
        } catch (error) {
          console.warn('Unable to sync admin user', error);
        }

        return {
          id: email,
          email,
          name: 'Test Admin',
          role: 'ADMIN',
        };
      },
    }),
  ],
  pages: {
    signIn: "/sign-in",
  },
  callbacks: {
    async jwt({ token, account, profile, user }) {
      if (user) {
        token.sub = user.id ?? token.sub;
        token.email = user.email ?? token.email;
        token.name = user.name ?? token.name;
        token.picture = user.image ?? token.picture;
        token.role = user.role ?? token.role;
        token.accessToken = user.accessToken ?? token.accessToken;
        token.refreshToken = user.refreshToken ?? token.refreshToken;
      }

      // If we just logged in via Google
      if (account && profile) {
        try {
          // Call NestJS backend to sync the user and get API token
          const res = await fetch(apiUrl('/api/auth/sync'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: profile.email,
              name: profile.name,
              avatar: profile.picture,
              googleId: profile.sub,
            }),
          });
          
          if (res.ok) {
            const data = (await res.json()) as SyncAuthResponse;
            const dbUser = data.user;
            token.sub = dbUser?.id;
            token.email = dbUser?.email;
            token.name = dbUser?.name;
            token.picture = dbUser?.avatar;
            token.role = dbUser?.role;
            token.accessToken = data.access_token;
            token.refreshToken = data.refresh_token;
          }
        } catch (error) {
          console.warn('Unable to sync Google user', error);
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub as string;
        session.user.role = token.role as string;
        session.accessToken = token.accessToken as string;
        session.refreshToken = token.refreshToken as string;
      }
      return session;
    },
  },
  session: {
    strategy: 'jwt',
  },
});

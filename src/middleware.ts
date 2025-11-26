import { withAuth } from 'next-auth/middleware';

export default withAuth({
  callbacks: {
    authorized: ({ token, req }) => {
      if (req.nextUrl.pathname.startsWith('/investor')) {
        return token?.role === 'INVESTOR';
      }
      if (req.nextUrl.pathname.startsWith('/startup')) {
        return token?.role === 'STARTUP';
      }
      return !!token;
    },
  },
});

export const config = {
  matcher: ['/investor/:path*', '/startup/:path*'],
};

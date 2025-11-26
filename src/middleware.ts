
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // const token = request.cookies.get('firebaseIdToken');
  // const { pathname } = request.nextUrl;

  // // Se o usuário não está autenticado (sem token) e não está na página de autenticação,
  // // redirecione-o para a página de autenticação.
  // if (!token && pathname !== '/auth') {
  //   const authUrl = new URL('/auth', request.url);
  //   // Adiciona a rota original como um parâmetro de consulta para redirecionamento após o login
  //   authUrl.searchParams.set('redirect', pathname);
  //   return NextResponse.redirect(authUrl);
  // }

  // // Se o usuário está autenticado e tenta acessar a página de autenticação,
  // // redirecione-o para a página principal (ou a última página visitada, se aplicável).
  // if (token && pathname === '/auth') {
  //   return NextResponse.redirect(new URL('/marketplace', request.url));
  // }

  return NextResponse.next();
}

export const config = {
  // O matcher define quais rotas serão interceptadas pelo middleware.
  // Negamos rotas de arquivos estáticos, imagens e a API do Next.js.
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)'
  ],
}

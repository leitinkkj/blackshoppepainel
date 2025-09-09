
"use client";

import * as React from "react";
import { useRouter, useSearchParams } from 'next/navigation';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { useAuthFlows } from "@/hooks/use-auth-flows";
import { Loader2 } from "lucide-react";
import { BlackShoppeLogo } from "@/components/black-shoppe/BlackShoppeLogo";
import { useAuth } from "@/hooks/use-auth";

// Esquema de validação com Zod para login (agora apenas com email)
const loginSchema = z.object({
  email: z.string().email({ message: "Por favor, insira um e-mail válido." }),
  password: z.string().min(1, { message: "Senha é obrigatória." }),
});

export default function AuthPage() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/marketplace';
  const { user, loading } = useAuth();
  const router = useRouter();
  
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const {
    login,
    isLoggingIn,
  } = useAuthFlows(redirect);

  // Formulário de Login
  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function handleLogin(values: z.infer<typeof loginSchema>) {
    setErrorMessage(null);
    const error = await login(values.email, values.password);
    if (error) {
      setErrorMessage(error);
    }
  }

  // Redireciona se já estiver logado
  React.useEffect(() => {
    if (!loading && user) {
      router.push(redirect);
    }
  }, [user, loading, router, redirect]);

  if (loading || user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <span className="text-white mt-4">Carregando...</span>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen p-4 bg-background">
      <div className="absolute top-8">
        <BlackShoppeLogo />
      </div>
      <Tabs defaultValue="login" className="w-full max-w-md">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Entrar</TabsTrigger>
          <TabsTrigger value="create-access" disabled>Criar Acesso</TabsTrigger>
        </TabsList>
        
        {/* Aba de Login */}
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle>Acessar sua conta</CardTitle>
              <CardDescription>
                Use seu e-mail e senha para entrar.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
                  <FormField
                    control={loginForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>E-mail</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="seu@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={loginForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Senha</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="Sua senha" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {errorMessage && <p className="text-sm font-medium text-destructive">{errorMessage}</p>}
                  <Button type="submit" className="w-full" disabled={isLoggingIn}>
                    {isLoggingIn && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Entrar
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Aba de Criar Acesso (Desativada) */}
        <TabsContent value="create-access">
          <Card>
            <CardHeader>
              <CardTitle>Criar Acesso</CardTitle>
              <CardDescription>
                A criação de novas contas está temporariamente desativada.
              </CardDescription>
            </CardHeader>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

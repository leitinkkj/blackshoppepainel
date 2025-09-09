
"use client";

import * as React from "react";
import { useSearchParams } from 'next/navigation';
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

// Esquemas de validação com Zod
const loginSchema = z.object({
  identifier: z.string().min(1, { message: "Campo obrigatório." }),
  password: z.string().min(1, { message: "Campo obrigatório." }),
});

const createAccessStep1Schema = z.object({
  email: z.string().email({ message: "Por favor, insira um e-mail válido." }),
});

const createAccessStep2Schema = z.object({
  username: z.string().min(3, { message: "O nome de usuário deve ter pelo menos 3 caracteres." })
    .regex(/^[a-zA-Z0-9_]+$/, { message: "Apenas letras, números e underscore são permitidos." }),
  password: z.string().min(6, { message: "A senha deve ter pelo menos 6 caracteres." }),
});


export default function AuthPage() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/marketplace';
  
  const [step, setStep] = React.useState(1);
  const [emailForRegistration, setEmailForRegistration] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const {
    login,
    checkAllowlist,
    register,
    isChecking,
    isLoggingIn,
    isRegistering,
  } = useAuthFlows(redirect);

  // Formulário de Login
  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: "", password: "" },
  });

  // Formulário de Criação de Acesso (Passo 1: Email)
  const createAccessStep1Form = useForm<z.infer<typeof createAccessStep1Schema>>({
    resolver: zodResolver(createAccessStep1Schema),
    defaultValues: { email: "" },
  });

  // Formulário de Criação de Acesso (Passo 2: Username/Senha)
  const createAccessStep2Form = useForm<z.infer<typeof createAccessStep2Schema>>({
    resolver: zodResolver(createAccessStep2Schema),
    defaultValues: { username: "", password: "" },
  });

  async function handleLogin(values: z.infer<typeof loginSchema>) {
    setErrorMessage(null);
    const error = await login(values.identifier, values.password);
    if (error) {
      setErrorMessage(error);
    }
  }

  async function handleCheckEmail(values: z.infer<typeof createAccessStep1Schema>) {
    setErrorMessage(null);
    const { isAllowed, error } = await checkAllowlist(values.email);
    if (error) {
      setErrorMessage(error);
    } else if (isAllowed) {
      setEmailForRegistration(values.email);
      setStep(2);
    } else {
      setErrorMessage("E-mail não autorizado. Para solicitar acesso, fale com o suporte.");
    }
  }

  async function handleCreateAccess(values: z.infer<typeof createAccessStep2Schema>) {
    setErrorMessage(null);
    const error = await register(emailForRegistration, values.username, values.password);
    if (error) {
      setErrorMessage(error);
      if(error.includes("Nome de usuário")){
        createAccessStep2Form.setError("username", { type: "manual", message: error });
      }
    }
  }

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen p-4 bg-background">
      <div className="absolute top-8">
        <BlackShoppeLogo />
      </div>
      <Tabs defaultValue="login" className="w-full max-w-md">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Entrar</TabsTrigger>
          <TabsTrigger value="create-access">Criar Acesso</TabsTrigger>
        </TabsList>
        
        {/* Aba de Login */}
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle>Acessar sua conta</CardTitle>
              <CardDescription>
                Use seu e-mail ou nome de usuário para entrar.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
                  <FormField
                    control={loginForm.control}
                    name="identifier"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>E-mail ou Nome de Usuário</FormLabel>
                        <FormControl>
                          <Input placeholder="seu@email.com ou seu_usuario" {...field} />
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

        {/* Aba de Criar Acesso */}
        <TabsContent value="create-access">
          <Card>
            <CardHeader>
              <CardTitle>Criar seu acesso</CardTitle>
              <CardDescription>
                {step === 1 ? "Verifique se seu e-mail está autorizado a acessar." : "Complete seu cadastro."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {step === 1 && (
                <Form {...createAccessStep1Form}>
                  <form onSubmit={createAccessStep1Form.handleSubmit(handleCheckEmail)} className="space-y-4">
                    <FormField
                      control={createAccessStep1Form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>E-mail</FormLabel>
                          <FormControl>
                            <Input placeholder="seu@email.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {errorMessage && <p className="text-sm font-medium text-destructive">{errorMessage}</p>}
                    <Button type="submit" className="w-full" disabled={isChecking}>
                      {isChecking && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Verificar E-mail
                    </Button>
                  </form>
                </Form>
              )}
              {step === 2 && (
                <Form {...createAccessStep2Form}>
                  <form onSubmit={createAccessStep2Form.handleSubmit(handleCreateAccess)} className="space-y-4">
                    <FormItem>
                      <FormLabel>E-mail</FormLabel>
                      <Input value={emailForRegistration} disabled />
                    </FormItem>
                    <FormField
                      control={createAccessStep2Form.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome de Usuário</FormLabel>
                          <FormControl>
                            <Input placeholder="Crie um nome de usuário único" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={createAccessStep2Form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Senha</FormLabel>
                          <FormControl>
                            <Input type="password" placeholder="Crie uma senha segura" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     {errorMessage && !createAccessStep2Form.formState.errors.username && (
                        <p className="text-sm font-medium text-destructive">{errorMessage}</p>
                     )}
                    <Button type="submit" className="w-full" disabled={isRegistering}>
                      {isRegistering && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Criar Conta
                    </Button>
                     <Button variant="link" onClick={() => { setStep(1); setErrorMessage(null); }} className="w-full">
                        Voltar
                    </Button>
                  </form>
                </Form>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

    
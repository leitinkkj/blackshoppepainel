
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ThemeToggle } from '@/components/ThemeToggle';
import { User, Shield, Palette, LifeBuoy, Pencil } from 'lucide-react';

export default function AccountPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 w-full max-w-5xl mx-auto p-4 md:p-8 space-y-10">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold font-headline neon-orange-text">Minha Conta</h1>
          <p className="text-muted-foreground mt-2">Gerencie suas informações, preferências e segurança.</p>
        </div>

        {/* User Information Card */}
        <Card className="glassmorphism animate-fade-in-up">
          <CardHeader className="flex flex-row items-center gap-4">
            <User className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="text-2xl font-headline text-white">Informações Pessoais</CardTitle>
              <CardDescription>Veja e edite seus dados pessoais.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nome de Usuário</Label>
                <Input id="name" defaultValue="usuario_black" readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="usuario@email.com" readOnly />
              </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="phone">Telefone</Label>
                <Input id="phone" type="tel" defaultValue="(11) 98765-4321" readOnly />
              </div>
            <div className="flex justify-end">
                <Button variant="outline">
                    <Pencil className="mr-2 h-4 w-4" />
                    Editar Informações
                </Button>
            </div>
          </CardContent>
        </Card>

        {/* Security Card */}
        <Card className="glassmorphism animate-fade-in-up" style={{animationDelay: '150ms'}}>
          <CardHeader className="flex flex-row items-center gap-4">
            <Shield className="w-8 h-8 text-primary" />
            <div>
                <CardTitle className="text-2xl font-headline text-white">Segurança</CardTitle>
                <CardDescription>Altere sua senha e proteja sua conta.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="current-password">Senha Atual</Label>
                    <Input id="current-password" type="password" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="new-password">Nova Senha</Label>
                    <Input id="new-password" type="password" />
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirmar Nova Senha</Label>
                <Input id="confirm-password" type="password" />
            </div>
            <div className="flex justify-end">
                <Button>Salvar Nova Senha</Button>
            </div>
          </CardContent>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Preferences Card */}
            <Card className="glassmorphism animate-fade-in-up" style={{animationDelay: '300ms'}}>
            <CardHeader className="flex flex-row items-center gap-4">
                <Palette className="w-8 h-8 text-primary" />
                <div>
                    <CardTitle className="text-2xl font-headline text-white">Preferências</CardTitle>
                    <CardDescription>Personalize a aparência do site.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div>
                        <Label>Tema do Site</Label>
                        <p className="text-sm text-muted-foreground">Alterne entre o modo claro e escuro.</p>
                    </div>
                    <ThemeToggle />
                </div>
            </CardContent>
            </Card>

            {/* Support Card */}
            <Card className="glassmorphism animate-fade-in-up" style={{animationDelay: '450ms'}}>
            <CardHeader className="flex flex-row items-center gap-4">
                <LifeBuoy className="w-8 h-8 text-primary" />
                <div>
                    <CardTitle className="text-2xl font-headline text-white">Suporte</CardTitle>
                    <CardDescription>Precisa de ajuda? Entre em contato.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                 <Button variant="outline" className="w-full justify-start">Central de Ajuda</Button>
                 <Button variant="outline" className="w-full justify-start">Falar com um Atendente</Button>
            </CardContent>
            </Card>
        </div>

      </main>
    </div>
  );
}

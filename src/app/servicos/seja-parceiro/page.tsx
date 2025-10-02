
'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { toast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import { sendPartnerRequest, SendPartnerRequestInput } from '@/ai/flows/send-partner-request-flow';
import placeholderImages from '@/app/lib/placeholder-images.json';


const formSchema = z.object({
  fullName: z.string().min(2, { message: 'O nome deve ter pelo menos 2 caracteres.' }),
  email: z.string().email({ message: 'Por favor, insira um email válido.' }),
  storeName: z.string().min(2, { message: 'O nome da loja é obrigatório.' }),
  niche: z.string().min(2, { message: 'O nicho de mercado é obrigatório.' }),
  operationType: z.enum(['online', 'fisica', 'ambas'], {
    errorMap: () => ({ message: 'Selecione um tipo de operação.' }),
  }),
  location: z.string().min(3, { message: 'A localidade é obrigatória.' }),
  message: z
    .string()
    .min(10, { message: 'A mensagem deve ter pelo menos 10 caracteres.' })
    .max(500, { message: 'A mensagem não pode ter mais de 500 caracteres.' }),
});

export default function SejaParceiroPage() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      storeName: '',
      niche: '',
      location: '',
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const request: SendPartnerRequestInput = {
          name: values.fullName,
          email: values.email,
          storeName: values.storeName,
          niche: values.niche,
          operationType: values.operationType,
          location: values.location,
          message: values.message,
      };
      
      const response = await sendPartnerRequest(request);

      toast({
        title: 'Solicitação Enviada com Sucesso!',
        description: response.confirmationMessage,
      });
      form.reset();
    } catch (error) {
      console.error('Erro ao enviar solicitação:', error);
      toast({
        variant: 'destructive',
        title: 'Erro ao Enviar Solicitação',
        description: 'Ocorreu um erro. Por favor, tente novamente mais tarde.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 w-full flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative animate-fade-in-up hidden md:flex flex-col items-center text-center">
                <Image 
                    src={placeholderImages.mascot.mentor}
                    alt="Mascote Black Shoppe Mentor"
                    width={250}
                    height={250}
                    className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
                />
                <div className="relative mt-4">
                    <h1 className="text-4xl font-bold neon-orange-text">Tenha sua Loja na Black Shoppe</h1>
                    <p className="text-muted-foreground mt-2 max-w-sm">
                        Faça parte do nosso ecossistema de vendedores e alcance milhares de novos clientes.
                    </p>
                </div>
            </div>

            <div className="w-full glassmorphism p-8 rounded-2xl border border-white/10 animate-fade-in-up" style={{animationDelay: '200ms'}}>
                 <div className="md:hidden text-center mb-8">
                    <h1 className="text-3xl font-bold neon-orange-text">Seja um Parceiro</h1>
                    <p className="text-muted-foreground mt-1">Preencha o formulário abaixo.</p>
                </div>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="fullName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Nome Completo</FormLabel>
                                <FormControl>
                                    <Input placeholder="Seu nome" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input placeholder="seu@email.com" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    
                    <FormField
                        control={form.control}
                        name="storeName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Nome da Loja</FormLabel>
                            <FormControl>
                                <Input placeholder="O nome da sua loja" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="niche"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Nicho de Mercado</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ex: Eletrônicos, Moda..." {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="location"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Localidade</FormLabel>
                                <FormControl>
                                    <Input placeholder="Cidade / Estado" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <FormField
                    control={form.control}
                    name="operationType"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Tipo de Operação</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Sua loja é online, física ou ambas?" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="online">Online</SelectItem>
                                <SelectItem value="fisica">Física</SelectItem>
                                <SelectItem value="ambas">Ambas</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    
                    <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Sobre sua Loja</FormLabel>
                            <FormControl>
                                <Textarea
                                placeholder="Fale um pouco sobre o que você vende e por que quer se juntar à Black Shoppe."
                                className="resize-none"
                                {...field}
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />

                    <Button type="submit" disabled={isSubmitting} className="w-full font-bold text-lg py-6 neon-orange-box-shadow">
                    {isSubmitting ? (
                        <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Enviando...
                        </>
                        ) : (
                        'Enviar Solicitação'
                    )}
                    </Button>
                </form>
                </Form>
            </div>
        </div>
      </main>
    </div>
  );
}

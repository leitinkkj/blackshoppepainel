
'use server';
/**
 * @fileOverview Flow para lidar com solicitações de parceria da Black Shoppe.
 *
 * - sendPartnerRequest: Função que processa os dados do formulário de parceria.
 * - SendPartnerRequestInput: O tipo de entrada para a função sendPartnerRequest.
 * - SendPartnerRequestOutput: O tipo de retorno para a função sendPartnerRequest.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// Nota: Em um aplicativo real, os emails seriam enviados para um endereço de email fixo da administração.
// Para este exemplo, estamos usando o email fornecido no formulário como destinatário para fins de demonstração.

const SendPartnerRequestInputSchema = z.object({
  name: z.string().describe('Nome completo do solicitante.'),
  email: z.string().email().describe('Email de contato do solicitante.'),
  storeName: z.string().describe('Nome da loja do solicitante.'),
  niche: z.string().describe('Nicho de mercado da loja.'),
  operationType: z.enum(['online', 'fisica', 'ambas']).describe('Tipo de operação da loja (online, física ou ambas).'),
  location: z.string().describe('Localização da loja (Cidade/Estado).'),
  message: z.string().describe('Mensagem detalhando os produtos e o motivo do interesse em se juntar.')
});
export type SendPartnerRequestInput = z.infer<typeof SendPartnerRequestInputSchema>;

const SendPartnerRequestOutputSchema = z.object({
  success: z.boolean().describe('Indica se o processamento foi bem-sucedido.'),
  confirmationMessage: z.string().describe('Uma mensagem de confirmação para o usuário.'),
});
export type SendPartnerRequestOutput = z.infer<typeof SendPartnerRequestOutputSchema>;

export async function sendPartnerRequest(input: SendPartnerRequestInput): Promise<SendPartnerRequestOutput> {
  // Chamada direta ao flow, pois não há pré-processamento complexo necessário aqui.
  return sendPartnerRequestFlow(input);
}

// Este prompt é um exemplo de como a IA pode ser usada para processar e responder.
// Em um cenário real, a lógica principal aqui seria o envio de um email.
const emailPrompt = ai.definePrompt({
  name: 'partnerRequestEmailPrompt',
  input: { schema: SendPartnerRequestInputSchema },
  output: { schema: SendPartnerRequestOutputSchema },
  prompt: `
    Um usuário chamado {{{name}}} (email: {{{email}}}) enviou uma solicitação para adicionar sua loja "{{{storeName}}}" à Black Shoppe.

    Detalhes da Solicitação:
    - Nicho: {{{niche}}}
    - Tipo de Operação: {{{operationType}}}
    - Localidade: {{{location}}}
    - Mensagem: {{{message}}}

    Com base nesses dados, gere uma resposta de confirmação amigável para o usuário.
    Agradeça pelo interesse e informe que a solicitação foi recebida e será analisada pela equipe.
    Mencione o nome da loja dele na resposta para personalizar.
    Defina o campo 'success' como true.
  `,
});

const sendPartnerRequestFlow = ai.defineFlow(
  {
    name: 'sendPartnerRequestFlow',
    inputSchema: SendPartnerRequestInputSchema,
    outputSchema: SendPartnerRequestOutputSchema,
  },
  async (input) => {
    console.log('Recebida solicitação de parceria:', input);

    // TODO: Substituir este bloco pela lógica real de envio de email.
    // Exemplo:
    //
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    //
    // await resend.emails.send({
    //   from: 'onboarding@blackschoppe.com',
    //   to: 'admin@blackschoppe.com', // Email da administração
    //   subject: `Nova Solicitação de Parceria: ${input.storeName}`,
    //   html: `
    //     <h1>Nova Solicitação de Parceria</h1>
    //     <p><strong>Nome:</strong> ${input.name}</p>
    //     <p><strong>Email:</strong> ${input.email}</p>
    //     <p><strong>Loja:</strong> ${input.storeName}</p>
    //     <p><strong>Nicho:</strong> ${input.niche}</p>
    //     <p><strong>Operação:</strong> ${input.operationType}</p>
    //     <p><strong>Localidade:</strong> ${input.location}</p>
    //     <p><strong>Mensagem:</strong> ${input.message}</p>
    //   `,
    // });

    // Por enquanto, usaremos um prompt de IA para gerar uma mensagem de confirmação.
    const { output } = await emailPrompt(input);

    if (!output) {
        throw new Error("A IA não conseguiu gerar uma resposta de confirmação.");
    }
    
    // Simula um pequeno atraso, como se um email estivesse sendo enviado.
    await new Promise(resolve => setTimeout(resolve, 1000));

    return output;
  }
);

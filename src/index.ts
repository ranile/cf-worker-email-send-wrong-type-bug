/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */
import { EmailMessage } from 'cloudflare:email';
import { createMimeMessage } from 'mimetext';

export default {
	async fetch(request, env, ctx): Promise<Response> {
		console.log('send email request', request);
		const msg = createMimeMessage();
		msg.setSender({ name: 'Sending email test', addr: 'sender@example.com' });
		msg.setRecipient('recipient@example.com');
		msg.setSubject('An email generated in a worker');
		msg.addMessage({
			contentType: 'text/plain',
			data: `Congratulations, you just sent an email from a worker.`
		});

		const message = new EmailMessage('sender@example.com', 'recipient@example.com', msg.asRaw());
		const result = await env.EMAIL.send(message);
		console.log('email result', result);
		return Response.json(result);

	}
} satisfies ExportedHandler<Env>;

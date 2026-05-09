import { streamText, convertToModelMessages } from 'ai';
import { groq } from '@ai-sdk/groq';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { SYSTEM_PROMPT } from '../src/data/utkarsh-context.js';

export const config = { runtime: 'edge' };

let ratelimit;
try {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });
    ratelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(100, '1 h'),
      prefix: 'utkarsh-chat',
    });
  }
} catch (e) {
  console.error('Upstash ratelimit init failed:', e?.message);
  ratelimit = undefined;
}

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  if (ratelimit) {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'anonymous';
    try {
      const { success, reset } = await ratelimit.limit(ip);
      if (!success) {
        const wait = Math.max(1, Math.ceil((reset - Date.now()) / 60000));
        return new Response(
          JSON.stringify({
            error: `You've used your 100 questions for this hour. Try again in ${wait} minute${wait === 1 ? '' : 's'}.`,
          }),
          { status: 429, headers: { 'content-type': 'application/json' } }
        );
      }
    } catch (e) {
      console.error('Ratelimit check failed, allowing request:', e?.message);
    }
  }

  if (!process.env.GROQ_API_KEY) {
    const envKeys = Object.keys(process.env).filter(
      (k) =>
        k.startsWith('GROQ_') ||
        k.startsWith('UPSTASH_') ||
        k.startsWith('VERCEL_') ||
        k === 'NODE_ENV'
    );
    return new Response(
      JSON.stringify({
        error: "GROQ_API_KEY not loaded. Visible relevant env keys: " + envKeys.join(', '),
        debug: {
          totalEnvKeys: Object.keys(process.env).length,
          relevant: envKeys,
        },
      }),
      { status: 503, headers: { 'content-type': 'application/json' } }
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }

  try {
    const modelMessages = await convertToModelMessages(body.messages);
    const result = streamText({
      model: groq('llama-3.3-70b-versatile'),
      system: SYSTEM_PROMPT,
      messages: modelMessages,
      temperature: 0.5,
    });
    return result.toUIMessageStreamResponse();
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err?.message || 'Internal error' }),
      { status: 500, headers: { 'content-type': 'application/json' } }
    );
  }
}

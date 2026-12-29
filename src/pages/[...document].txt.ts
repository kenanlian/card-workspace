import type { APIRoute } from 'astro';
import { manualPaths } from '../ai/manual';

export const getStaticPaths = () => manualPaths('txt');

export const GET: APIRoute = ({ props }) => new Response(props.body, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});

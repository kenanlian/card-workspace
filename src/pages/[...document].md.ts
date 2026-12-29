import type { APIRoute } from 'astro';
import { manualPaths } from '../ai/manual';

export const getStaticPaths = () => manualPaths('md');

export const GET: APIRoute = ({ props }) => new Response(props.body, {
  headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
});

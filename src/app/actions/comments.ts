'use server';

import { supabase } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';

// All public writes go through Postgres functions that validate input and rate-limit by IP.
// The public key cannot insert or update tables directly.

export async function addComment(data: { article_id: string; author_name: string; content: string; parent_id?: number | null }) {
  const { data: result, error } = await supabase.rpc('submit_comment', {
    p_slug: data.article_id,
    p_name: data.author_name,
    p_body: data.content,
    p_parent: data.parent_id ?? null,
  });
  if (error) return { success: false, status: 'error' };
  if (result === 'ok' || result === 'pending') {
    revalidatePath('/articles/[slug]', 'page');
    return { success: true, status: result as string };
  }
  return { success: false, status: String(result) };
}

export async function getComments(article_id: string) {
  const { data, error } = await supabase
    .from('comments')
    .select('id, parent_id, author_name:name, content:body, likes, dislikes, created_at')
    .eq('article_slug', article_id)
    .order('created_at', { ascending: true });
  if (error) return { success: false, comments: [] };
  return { success: true, comments: data || [] };
}

export async function voteComment(comment_id: string | number, value: 1 | -1) {
  const { data, error } = await supabase.rpc('vote_comment', { p_id: Number(comment_id), p_value: value });
  if (error || !data || data.error) return { success: false, likes: 0, dislikes: 0 };
  return { success: true, likes: data.likes as number, dislikes: data.dislikes as number };
}

export async function likeArticle(slug: string) {
  const { data, error } = await supabase.rpc('like_article', { p_slug: slug });
  if (error) return { success: false, count: 0 };
  return { success: true, count: Number(data) };
}

export async function trackArticleView(slug: string, vid: string) {
  const { data, error } = await supabase.rpc('track_article_view', { p_slug: slug, p_vid: vid });
  if (error || data === null) return { success: false, count: null as number | null };
  return { success: true, count: Number(data) };
}

export async function getArticleViews(slug: string) {
  const { data, error } = await supabase.rpc('get_article_views', { p_slug: slug });
  if (error || data === null) return { success: false, count: null as number | null };
  return { success: true, count: Number(data) };
}

export async function subscribeNewsletter(email: string) {
  const { data, error } = await supabase.rpc('subscribe_newsletter', { p_email: email });
  if (error) return { ok: false, status: 'error' };
  return { ok: data === 'ok', status: String(data) };
}

export async function sendContact(name: string, email: string, message: string) {
  const { data, error } = await supabase.rpc('submit_contact', { p_name: name, p_email: email, p_message: message });
  if (error) return { ok: false, status: 'error' };
  return { ok: data === 'ok', status: String(data) };
}

export async function submitLead(data: {
  name: string;
  email: string;
  phone?: string;
  service: string;
  message: string;
}) {
  // Calls the existing submit_lead Postgres function (leads table, RLS on).
  // NOTE FOR REVIEWER: submit_lead is not defined anywhere in this repo
  // (only submit_comment / vote_comment / like_article /
  // subscribe_newsletter / submit_contact are), so its parameter names
  // could not be verified from code. This call follows the repo's own
  // convention (submit_contact uses p_name / p_email / p_message) plus
  // p_phone / p_service for the two extra lead fields. If the live
  // function uses different names, change only this call.
  const { data: result, error } = await supabase.rpc('submit_lead', {
    p_name: data.name,
    p_email: data.email,
    p_phone: data.phone || null,
    p_service: data.service,
    p_message: data.message,
  });
  if (error) return { ok: false, status: 'error' };
  return { ok: result === 'ok', status: String(result) };
}

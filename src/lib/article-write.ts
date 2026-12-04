import { supabase } from './supabase';

/**
 * Saves an article and stamps updatedAt when that column exists.
 * If the column has not been added yet, the save is retried without it
 * so the editor keeps working.
 */
export async function writeArticle(
  mode: 'insert' | 'update',
  id: string | null,
  fields: Record<string, unknown>,
) {
  const withStamp = { ...fields, updatedAt: new Date().toISOString() };
  const run = (row: Record<string, unknown>) =>
    mode === 'insert'
      ? supabase.from('articles').insert(row)
      : supabase.from('articles').update(row).eq('id', id as string);

  let result = await run(withStamp);
  if (result.error && /updatedAt/i.test(result.error.message || '')) {
    result = await run(fields);
  }
  if (result.error) throw result.error;
}

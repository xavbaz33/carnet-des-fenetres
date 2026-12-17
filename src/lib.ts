import { getCollection } from 'astro:content';

// En développement on voit les brouillons ; en production seuls les articles validés sont publiés.
export async function articlesPublies() {
  const tous = await getCollection('articles', ({ data }) => import.meta.env.DEV || import.meta.env.PUBLIC_APERCU === '1' || !data.brouillon);
  return tous.sort((a, b) => a.data.ordre - b.data.ordre);
}

export { THEMES } from './themes';

import { getCollection } from 'astro:content';

export async function publishedPosts() {
  const posts = await getCollection('news', ({ data }) => !data.draft);
  return posts.sort((a, b) =>
    b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id, 'de')
  );
}

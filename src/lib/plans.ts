import { getCollection, getEntry } from 'astro:content';

export async function loadPlans() {
  const entries = await getCollection('plans');
  return Promise.all(
    entries.map(async ({ id, data }) => {
      const provider = await getEntry(data.provider);
      if (!provider) throw new Error(`Plan ${id} uses an unknown provider`);
      return { id, ...data, provider: provider.data };
    }),
  );
}
export type Plan = Awaited<ReturnType<typeof loadPlans>>[number];

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-NZ', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
export const term = (months: number) => (months ? `${months} month contract` : 'No contract');

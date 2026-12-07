import { getCollection } from 'astro:content';

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export const getWork = async () =>
  (await getCollection('work', ({ data }) => !data.draft)).sort(byOrder);

export const getProjects = async () =>
  (await getCollection('projects', ({ data }) => !data.draft)).sort(byOrder);

export const getCvSections = async () => (await getCollection('cv')).sort(byOrder);

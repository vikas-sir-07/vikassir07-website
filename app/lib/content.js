import fs from 'fs';
import path from 'path';

const contentDir = path.join(process.cwd(), 'content');
const chaptersDir = path.join(contentDir, 'chapters');

export function getSiteConfig() {
  const filePath = path.join(contentDir, 'site-config.json');
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

export function getAllPdfs() {
  const filePath = path.join(contentDir, 'pdfs.json');
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

export function getPdfById(pdfId) {
  if (!pdfId) return null;
  const pdfs = getAllPdfs();
  return pdfs.find((p) => p.id === pdfId) || null;
}

export function getAllChapters() {
  if (!fs.existsSync(chaptersDir)) return [];
  const files = fs.readdirSync(chaptersDir).filter((f) => f.endsWith('.json'));
  const chapters = files.map((file) => {
    const raw = fs.readFileSync(path.join(chaptersDir, file), 'utf-8');
    return JSON.parse(raw);
  });
  return chapters.sort((a, b) => {
    if (a.classSlug !== b.classSlug) return a.classSlug.localeCompare(b.classSlug);
    if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
    return (a.chapterNumber || 0) - (b.chapterNumber || 0);
  });
}

export function getChapterBySlug(slug) {
  const filePath = path.join(chaptersDir, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

export function getChaptersByClass(classSlug) {
  return getAllChapters().filter((c) => c.classSlug === classSlug);
}

export function getClassBySlug(classSlug) {
  const config = getSiteConfig();
  return config.classes.find((c) => c.slug === classSlug) || null;
}

export function slugifySubject(subject) {
  return String(subject || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

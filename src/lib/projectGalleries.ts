import { existsSync } from 'node:fs';
import { url } from './diary';

const galleryAssets: Record<string, [file: string, caption: string, alt: string][]> = {
  'Yummi-Cal': [
    ['projects/yummical-demo.png', 'Original demo · rendered from archived source', 'The calendar theme and its original instructions.'],
    ['projects/yummical-calendar.png', 'Calendar detail', 'The responsive monthly datepicker.'],
    ['gummibear-lab-logo.png', 'Original logo', 'The Gummibear Lab bear logo.'],
  ],

};

/** Only expose assets collected for the current diary snapshot. */
export function projectGallery(repo: string) {
  return (galleryAssets[repo] ?? []).flatMap(([file, caption, alt]) => {
    const path = file.startsWith('projects/') ? file : `diary/${repo}/assets/${file}`;
    return existsSync(`public/${path}`) ? [{ src: url(path), caption, alt }] : [];
  });
}

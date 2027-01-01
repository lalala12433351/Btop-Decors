/** Points next/image at the resized copies that scripts/export-static.mjs makes. Only used by `npm run build:static`. */
export default function staticImageLoader({ src, width }: { src: string; width: number }) {
  return `/_img${src.replace(/\.\w+$/, "")}-${width}.webp`;
}

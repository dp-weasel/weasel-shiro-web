// Busca por nombre las imágenes que el contenido (src/content/) menciona: poses de EDM,
// miniaturas de los videos de YouTube y fotos del equipo. Solo para el build (usa import.meta.glob).
import type { ImageMetadata } from "astro";
import type { PoseEdm } from "./edm";

type Archivos = Record<string, { default: ImageMetadata }>;
const poses: Archivos = import.meta.glob("../assets/brand/edm/*.png", { eager: true });
const miniaturas: Archivos = import.meta.glob("../assets/youtube/*.jpg", { eager: true });
const fotos: Archivos = import.meta.glob("../assets/equipo/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}", { eager: true });

const buscar = (archivos: Archivos, carpeta: string, nombre: string) => {
  const img = archivos[`../assets/brand/${carpeta}/${nombre}.png`];
  if (!img) throw new Error(`Falta la imagen src/assets/brand/${carpeta}/${nombre}.png`);
  return img.default;
};

export const imagenEdm = (pose: PoseEdm) => buscar(poses, "edm", pose);
export const miniatura = (id: string) => {
  const img = miniaturas[`../assets/youtube/${id}.jpg`];
  if (!img) throw new Error(`Falta la miniatura src/assets/youtube/${id}.jpg: corré npm run videos`);
  return img.default;
};

/** Foto de una tarjeta de "Te presento al equipo" (campo `foto` de portada/equipo.yaml). */
export const fotoEquipo = (archivo: string) => {
  const img = fotos[`../assets/equipo/${archivo}`];
  if (!img) throw new Error(`Falta la foto src/assets/equipo/${archivo} (la pide src/content/portada/equipo.yaml)`);
  return img.default;
};

/**
 * Conteúdo da home. Copy final conforme o handoff. Galeria mistura as artes do
 * Instagram com fotos da oficina de malabarismo; hero e equipe usam fotos da equipe.
 */

import type { ImageMetadata } from 'astro';
import equipeLubaMalabares from '../assets/photos/equipe-luba-malabares.jpg';
import equipeLubaPinturaFacial from '../assets/photos/equipe-luba-pintura-facial.jpg';
import equipeRodrigoBaloes from '../assets/photos/equipe-rodrigo-baloes.jpg';
import equipeRodrigoMalabares from '../assets/photos/equipe-rodrigo-malabares.jpg';
import esculturasDeBalao from '../assets/photos/esculturas-de-balao.jpg';
import malabaresBolinhasRodrigo from '../assets/photos/malabares-bolinhas-rodrigo.jpg';
import malabaresClavesDupla from '../assets/photos/malabares-claves-dupla.jpg';
import oficinaEscolaColagem from '../assets/photos/oficina-escola-colagem.jpg';
import oficinaMalabarismoArremesso from '../assets/photos/oficina-malabarismo-arremesso.jpg';
import oficinaMalabarismoCriancas from '../assets/photos/oficina-malabarismo-criancas.jpg';
import oficinaMalabarismoEscolas from '../assets/photos/oficina-malabarismo-escolas.jpg';
import pinturaBaloesFestas from '../assets/photos/pintura-baloes-festas.jpg';
import pinturaFacialDesenhos from '../assets/photos/pintura-facial-desenhos.jpg';
import vivenciasEducadoresMalabarismo from '../assets/photos/vivencias-educadores-malabarismo.jpg';

export type Tint = 'tint-yellow' | 'tint-sand' | 'tint-coral' | 'tint-blue' | 'tint-green';

/** PENDENTE: números a confirmar com a cliente. */
export const proofPoints = ['+300 festas', 'Equipe uniformizada', 'Orçamento no mesmo dia'];

export const services = [
  {
    title: 'Pintura<br>facial',
    plainTitle: 'Pintura facial',
    description: 'Tintas hipoalergênicas',
    className: 'bg-blue text-paper',
  },
  {
    title: 'Balões',
    plainTitle: 'Balões',
    description: 'Cada criança sai com a sua escultura',
    className: 'bg-green text-green-ink',
  },
  {
    title: 'Malabares',
    plainTitle: 'Malabares',
    description: 'Workshop-show: todo mundo tenta',
    className: 'bg-ink text-paper',
  },
  {
    title: 'Escolas',
    plainTitle: 'Escolas',
    description: 'Oficinas de circo e jogos',
    className: 'bg-yellow text-ink',
  },
];

export interface GalleryPhoto {
  alt: string;
  tint: Tint;
  src: ImageMetadata;
  /**
   * Ocupa duas colunas da grade, para fotos horizontais. A altura acompanha as
   * fotos 4:5 da mesma linha, então sempre complete a linha com uma foto normal.
   */
  wide?: boolean;
  /** Ajuste do recorte na grade (classe object-position do Tailwind). */
  position?: string;
}

/** Fotos da grade da galeria, na ordem em que aparecem. */
export const gallery: GalleryPhoto[] = [
  {
    alt: 'Pinturas faciais da Fluxo Lúdico: unicórnios, Sonic, Pikachu, Stitch e desenhos nas mãos das crianças',
    tint: 'tint-coral',
    src: pinturaFacialDesenhos,
  },
  {
    alt: 'Esculturas de balão: urso no coração, pinguim, dinossauro, cachorro e criança segurando uma espada de balão',
    tint: 'tint-blue',
    src: esculturasDeBalao,
  },
  {
    alt: 'Oficina em escola: recreadores fazendo malabarismo com as crianças no pátio — movimento, aprendizado e diversão',
    tint: 'tint-green',
    src: oficinaEscolaColagem,
  },
  {
    alt: 'Oficina de malabarismo: Luba e Rodrigo ensinando as crianças a lançar bolinhas sobre o tapete de circo',
    tint: 'tint-yellow',
    src: oficinaMalabarismoCriancas,
    wide: true,
  },
  {
    alt: 'Criança lança uma bolinha de malabares para o alto enquanto Luba e Rodrigo acompanham',
    tint: 'tint-green',
    src: oficinaMalabarismoArremesso,
    position: 'object-[20%_50%]',
  },
];

/** Fotos que só aparecem no lightbox, depois das da grade ("ver todas as fotos"). */
export const galleryExtras: GalleryPhoto[] = [
  {
    alt: 'Luba e Rodrigo passando claves de malabares coloridas no ar, sobre o tapete de circo',
    tint: 'tint-coral',
    src: malabaresClavesDupla,
  },
  {
    alt: 'Rodrigo fazendo malabarismo com três bolinhas, de frente para Luba com a camiseta da Fluxo Lúdico',
    tint: 'tint-blue',
    src: malabaresBolinhasRodrigo,
  },
  {
    alt: 'Rodrigo sorrindo com bambolês no ombro e a bolsa de claves da oficina de malabarismo',
    tint: 'tint-green',
    src: equipeRodrigoMalabares,
  },
  {
    alt: 'Luba com bambolês no ombro e a bolsa de claves da oficina de malabarismo',
    tint: 'tint-blue',
    src: equipeLubaMalabares,
  },
];

/** PENDENTE: depoimentos com nome e foto reais. */
export const testimonials: {
  quote: string;
  author: string;
  /** Local (texto) ou link externo exibido após o nome. */
  place?: string;
  link?: { href: string; label: string };
  avatarClass: string;
}[] = [
  {
    quote:
      'Chegaram antes da hora, montaram tudo e as crianças ficaram hipnotizadas com o malabarismo. Melhor decisão da festa.',
    author: 'Juliana R.',
    place: 'Ipanema',
    avatarClass: 'bg-coral',
  },
  {
    quote: 'Maravilhosos! Super comprometidos e animados!',
    author: 'Simone Gavillon',
    link: { href: 'https://www.instagram.com/bubblebeats.club/', label: '@bubblebeats.club' },
    avatarClass: 'bg-green',
  },
];

export const team: { name: string; role: string; tint: Tint; src: ImageMetadata }[] = [
  { name: 'Luba', role: 'Pintura facial e malabares', tint: 'tint-blue', src: equipeLubaPinturaFacial },
  { name: 'Rodrigo', role: 'Balões e malabares', tint: 'tint-green', src: equipeRodrigoBaloes },
];

export const instagramPosts: { alt: string; tint: Tint; src: ImageMetadata }[] = [
  {
    alt: 'Post do Instagram: pintura facial e esculturas de balões para festas infantis',
    tint: 'tint-coral',
    src: pinturaBaloesFestas,
  },
  {
    alt: 'Post do Instagram: oficina de malabarismo para escolas — brincar também é aprender',
    tint: 'tint-green',
    src: oficinaMalabarismoEscolas,
  },
  {
    alt: 'Post do Instagram: vivências para educadores — o malabarismo como ferramenta pedagógica',
    tint: 'tint-sand',
    src: vivenciasEducadoresMalabarismo,
  },
];

export const serviceChips = ['Recreação', 'Pintura', 'Balões', 'Malabares'];

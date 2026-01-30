
import { Performance, GalleryImage, VideoAsset } from './types';

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/kim_sehyun',
  youtube: 'https://www.youtube.com/@FlutistSehyunKim',
  dch: 'https://www.digitalconcerthall.com/en/concert/340'
};

export const EXTERNAL_LINKS = {
  karajanAcademy: 'https://www.berliner-philharmoniker.de/en/karajan-academy/',
  seoulArtsHS: 'https://www.seoularts.hs.kr/',
  yewon: 'https://www.yewon.hs.kr/',
  kco: 'https://www.kco.or.kr/',
  spo: 'https://www.seoulphil.or.kr/',
  karts: 'https://www.karts.ac.kr/',
  kumho: 'https://www.kumhoarthall.com/',
  sjcf: 'http://www.sungjung.or.kr/',
  ibla: 'https://www.ibla.org/',
  andreaLieberknecht: 'https://www.andrea-lieberknecht.de/',
  andreasBlau: 'https://www.google.com/search?sca_esv=f845591e1947aef4&sxsrf=ANbL-n6G7LB5aiiD44hXjhpLO4f4-JVTXw:1769587802936&q=%EC%95%88%EB%93%9C%EB%A0%88%EC%95%84%EC%8A%A4+%EB%B8%94%EB%9D%BC%EC%9A%B0&si=AL3DRZER-DkoldbnWY7HDlKGRpD8dJgm1uCz91Mtc2jZR9ngwNryNmRyHnk9eV-tQIIkedj_l9LPDYnYqC1EO-29_bLadgqR1ddzXmUIn0WsK-WPJMdvmYVzu09A24RfsUdgD9hQdtvXju0VoDW1cxEWMV0y-GrE7w%3D%3D&sa=X&ved=2ahUKEwilgpKj5K2SAxUNr1YBHTbGExsQ_coHegQIBhAB&ictx=0&biw=1889&bih=1279&dpr=1&aic=0'
};

export const VIDEOS: VideoAsset[] = [
  {
    id: 'dch-1',
    title: 'Berlin Philharmonic Concert',
    subtitle: 'Karajan Academy Experience',
    thumbnail: 'https://images.unsplash.com/photo-1514320298324-a4a273653c8a?auto=format&fit=crop&q=80&w=1600',
    url: SOCIAL_LINKS.dch,
    type: 'external'
  },
  {
    id: 'qlz_UhCHkVE',
    title: 'Flute & Piano Recital',
    subtitle: 'The Artistic Dialogue',
    thumbnail: 'https://img.youtube.com/vi/qlz_UhCHkVE/maxresdefault.jpg',
    url: 'https://www.youtube.com/embed/qlz_UhCHkVE',
    type: 'youtube'
  },
  {
    id: 'iMkaaQuAz5w',
    title: 'Orchestral Masterpiece',
    subtitle: 'Principal Performance',
    thumbnail: 'https://img.youtube.com/vi/iMkaaQuAz5w/maxresdefault.jpg',
    url: 'https://www.youtube.com/embed/iMkaaQuAz5w',
    type: 'youtube'
  },
  {
    id: 'zmpxF6kcPtw',
    title: 'Solo Performance',
    subtitle: 'The Soul of Flute',
    thumbnail: 'https://img.youtube.com/vi/zmpxF6kcPtw/maxresdefault.jpg',
    url: 'https://www.youtube.com/embed/zmpxF6kcPtw',
    type: 'youtube'
  },
  {
    id: 'jOaXr_t1cPQ',
    title: 'Ensemble Series',
    subtitle: 'Harmonious Echoes',
    thumbnail: 'https://img.youtube.com/vi/jOaXr_t1cPQ/maxresdefault.jpg',
    url: 'https://www.youtube.com/embed/jOaXr_t1cPQ',
    type: 'youtube'
  }
];

export const PERFORMANCES: Performance[] = [
  {
    id: '1',
    date: '2024.11.15 (FRI) 19:30',
    title: '김세현 플루트 리사이틀: Berlin Echoes',
    venue: '예술의전당 IBK챔버홀',
    program: ['J.S. Bach - Partita in A minor', 'C. Reinecke - Sonata "Undine"', 'S. Prokofiev - Sonata in D Major'],
    link: '#'
  },
  {
    id: '2',
    date: '2024.12.05 (THU) 20:00',
    title: '코리안쳄버오케스트라(KCO) 정기연주회',
    venue: '롯데콘서트홀',
    program: ['W.A. Mozart - Flute Concerto No.2 in D Major', 'F. Mendelssohn - Symphony No.4 "Italian"'],
    link: '#'
  },
  {
    id: '3',
    date: '2025.01.20 (MON) 19:00',
    title: '카라얀 아카데미 동문 초청 실내악 밤',
    venue: '세종문화회관 체임버홀',
    program: ['A. Jolivet - Chant de Linos', 'C. Debussy - Syrinx'],
    link: '#'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: '1', url: 'https://picsum.photos/seed/sehyun1/800/600', title: 'With Berlin Philharmonic Members' },
  { id: '2', url: 'https://picsum.photos/seed/sehyun2/800/1000', title: 'Principal Flute Sehyun Kim' },
  { id: '3', url: 'https://picsum.photos/seed/sehyun3/800/600', title: 'Karajan Academy Highlights' },
  { id: '4', url: 'https://picsum.photos/seed/sehyun4/600/800', title: 'Studio Masterclass 2024' },
  { id: '5', url: 'https://picsum.photos/seed/sehyun5/800/600', title: 'Orchestral Session' },
  { id: '6', url: 'https://picsum.photos/seed/sehyun6/800/600', title: 'Solo Recital at Arts Center' }
];

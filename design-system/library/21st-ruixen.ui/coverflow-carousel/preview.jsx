import { CoverflowCarousel } from './Component';
const u = (id) => `https://images.unsplash.com/photo-${id}?w=640&h=640&fit=crop&q=70&auto=format`;
const SLIDES = [
  ['1470071459604-3b5ec3a7fe05', 'Valley fog', 'Unit 01'],
  ['1500534314209-a25ddb2bd429', 'Dune ridge', 'Unit 02'],
  ['1441974231531-c6227db76b6e', 'Forest light', 'Unit 03'],
  ['1493246507139-91e8fad9978e', 'Pastel smoke', 'Unit 04'],
  ['1501785888041-af3ef285b470', 'Mountain lake', 'Unit 05'],
  ['1465101162946-4377e57745c3', 'Light trails', 'Unit 06'],
  ['1519681393784-d120267933ba', 'Snow peak', 'Unit 07'],
].map(([id, title, subtitle]) => ({ src: u(id), alt: title, title, subtitle, meta: [{ label: 'Build', value: 'Patrol' }, { label: 'Status', value: 'In stock' }] }));
export default function Preview() {
  return <div className="w-full overflow-hidden py-6"><CoverflowCarousel slides={SLIDES} showCaption showNavigation showPagination /></div>;
}

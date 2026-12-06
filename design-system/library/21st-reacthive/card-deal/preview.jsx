import { CardDeal } from './Component';
const ITEMS = [['Design', 'Brand, product and site, in one pass.'], ['Build', 'Fast, accessible code you can keep.'], ['Launch', 'Live on your own domain within the week.'], ['Care', 'Small fixes whenever you need them.']];
const CARDS = ITEMS.map(([title, line]) => ({
  label: `${title}: ${line}`,
  content: (
    <div className="h-full w-full bg-[var(--deal-bg,#fff)] text-[var(--deal-ink,#0a0a0b)] [container-type:size]">
      <div className="flex h-full flex-col justify-between p-[6cqw]">
        <span className="text-[8cqw] font-medium leading-none tracking-[-0.03em]">{title}</span>
        <span className="max-w-[62%] text-[3.8cqw] leading-[1.3] text-[var(--deal-mute,#6e6e73)]">{line}</span>
      </div>
    </div>
  ),
}));
export default function Preview() {
  return (
    <div className="w-full bg-[#040a26] text-white">
      <CardDeal cards={CARDS} length={2}>
        <div className="absolute inset-0 bg-[#040a26]" />
      </CardDeal>
    </div>
  );
}

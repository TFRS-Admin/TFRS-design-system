import { NotchedProjectCard } from './Component';
export default function Preview() {
  return (
    <div className="grid w-full max-w-5xl gap-8 p-6 sm:grid-cols-3" style={{ background: '#f8f8f7' }}>
      {[
        ['Fleet upfit, Unit 14', 'Light bar, console and cargo build for a county sheriff.', '2026', ['Upfit', 'Law enforcement'], 'https://cdn.21st.dev/assets/mirror/c5/c5c57791868384517fc58d770bd31ef697db8f20d82c2472fcdfbca4746cd9c9.jpg'],
        ['Rapid quote portal', 'A quote request flow that replaced the phone tag.', '2025', ['Web', 'Quotes'], 'https://cdn.21st.dev/assets/mirror/41/419cedf31b174aecd64085fa834ce51a307f65ab5245408c5fe988c3f8c42eb5.jpg'],
        ['Catalog refresh', 'Vendor price lists in, clean product pages out.', '2024', ['Catalog', 'Shopify'], 'https://cdn.21st.dev/assets/mirror/da/da6e06827db10c0af8f419f8eca7041264c487235b31f8302cced094c16e657a.jpg'],
      ].map(([title, description, badge, tags, image]) => (
        <NotchedProjectCard key={title} href="#" title={title} description={description} image={image} badge={badge} tags={tags} monochrome accent="#c9a84c" surface="#f8f8f7" />
      ))}
    </div>
  );
}

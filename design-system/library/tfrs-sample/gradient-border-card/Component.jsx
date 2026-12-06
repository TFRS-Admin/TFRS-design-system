export default function GradientBorderCard({ title, children }) {
  return (
    <div className="rounded-xl bg-gradient-to-br from-brand to-primary p-px">
      <div className="rounded-[calc(theme(borderRadius.xl)-1px)] bg-card p-5">
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}

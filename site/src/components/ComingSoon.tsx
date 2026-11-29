export default function ComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h1 className="text-4xl">{title}</h1>
      <div className="my-6 h-px w-12 bg-gold" />
      <p className="max-w-lg text-muted">{text}</p>
    </div>
  );
}

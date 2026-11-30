import Shell from './Shell';

export default function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Shell>
      <section className="seo" style={{ marginTop: 0 }}>
        <h1 style={{ textAlign: 'left' }}>{title}</h1>
        {children}
      </section>
    </Shell>
  );
}

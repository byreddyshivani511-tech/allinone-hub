import AppLogo from "./AppLogo";

export default function AppCard({
  app,
}: {
  app: { name: string; domain: string; url: string };
}) {
  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      className="tile fade-up flex flex-col items-center gap-3 rounded-3xl bg-white/95 p-5 text-center text-slate-900 shadow-lg"
    >
      <AppLogo name={app.name} domain={app.domain} size={64} />
      <span className="text-base font-semibold leading-tight">{app.name}</span>
    </a>
  );
}
export function TabView({ tab, title }: { tab: string; title?: string }) {
  return (
    <div className="tab-view">
      {title && <div className="tab-title">{title}</div>}
      <pre className="tab-pre">{tab}</pre>
    </div>
  );
}

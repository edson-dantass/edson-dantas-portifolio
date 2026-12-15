// Largura única do site: header, todas as seções e footer usam este container.
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[1120px] px-6 md:px-10 ${className}`}>{children}</div>;
}

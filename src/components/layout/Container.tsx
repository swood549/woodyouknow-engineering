type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

/** Centers content at the site's page width with responsive gutters. */
export function Container({ children, className = "" }: ContainerProps) {
  return <div className={`page-container ${className}`}>{children}</div>;
}

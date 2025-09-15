import Link from "next/link";

interface CustomLinkProps {
  variant?: "primary" | "secondary";
  className?: string;
  href: string;
  children: React.ReactNode;
}

const CustomLink: React.FC<CustomLinkProps> = ({
  variant = "primary",
  className = "",
  href,
  children,
}) => {
  const baseClasses = "px-2 py-1 text-sm rounded duration-200";
  const variantClasses =
    variant === "primary"
      ? "bg-accent text-text-primary"
      : "border border-accent text-accent";

  return (
    <Link className={`${baseClasses} ${variantClasses} ${className}`} href={href}>
      {children}
    </Link>
  );
};

export default CustomLink;

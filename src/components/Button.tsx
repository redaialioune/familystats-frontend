interface ButtonProps {
  children?: React.ReactNode,
  className?: string,
  href?: string,
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
}

function buttonHrefClick(href?: string) {
  if (href == undefined) return;
  window.location.href = href;
}

const Button: React.FC<ButtonProps> = ({ children, className, href, onClick }) => {
  return (
    <button onClick={(e) => onClick?.(e) ?? buttonHrefClick(href)} className={`text-black cursor-pointer dark:text-white ${className}`}>{children}</button>
  );
};

export default Button;
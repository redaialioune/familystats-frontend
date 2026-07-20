interface ButtonProps {
  children?: React.ReactNode,
  className?: string,
  href?: string,
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void,
  disabled?: boolean
}

function buttonHrefClick(href?: string) {
  if (href == undefined) return;
  window.location.href = href;
}

// TODO: replace ButtonProps and make it use the default button tag props
const Button: React.FC<ButtonProps> = ({ children, className, href, onClick, disabled }) => {
  return (
    <button disabled={disabled} onClick={(e) => onClick?.(e) ?? buttonHrefClick(href)} className={`text-black cursor-pointer disabled:cursor-default dark:text-white ${className}`}>{children}</button>
  );
};

export default Button;
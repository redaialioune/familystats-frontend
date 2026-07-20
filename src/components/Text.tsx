interface TextProps {
  children?: React.ReactNode;
  className?: string;
}

const Text: React.FC<TextProps> = ({ children, className }) => {
  return (
    <span className={`text-black dark:text-white ${className}`}>{children}</span>
  );
};

export default Text;
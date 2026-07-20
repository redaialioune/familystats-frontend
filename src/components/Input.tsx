interface InputProps {
  className?: string;
  placeholder?: string;
}

const Input: React.FC<InputProps> = ({ className, placeholder }) => {
  return (
    <input placeholder={placeholder} className={`text-black focus:outline-black dark:text-white dark:focus:outline-white p-2 outline rounded-md w-80 ${className}`} />
  );
};

export default Input;
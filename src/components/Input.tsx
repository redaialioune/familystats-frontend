interface InputProps {
  className?: string;
  placeholder?: string;
  ref?: React.Ref<HTMLInputElement>
}

const Input: React.FC<InputProps> = ({ className, placeholder, ref }) => {
  return (
    <input ref={ref} placeholder={placeholder} className={`text-black focus:outline-black dark:text-white dark:focus:outline-white p-2 outline rounded-md ${className}`} />
  );
};

export default Input;
import { forwardRef } from "react";

const Input = forwardRef(({ id = '', type = 'text', placeholder = '', value = '', onChange, className = '' }, ref) => {
  return (
    <input
      id={id}
      ref={ref}
      name={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`text-sm w-full text-foreground placeholder:text-muted border-[1.5px] border-muted-darker/60 rounded-xl ${className} p-3 outline-0 focus:outline-2 outline-accent`}
      autoComplete="off"
    />
  );
});

export default Input;

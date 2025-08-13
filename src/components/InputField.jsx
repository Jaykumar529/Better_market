const InputField = ({ label, type, value, placeholder, name }) => {
  return (
    <div>
      <label className="block font-gilroy leading-normal text-[16px] sm:text-base font-[550px]">
        {label}
      </label>
      <input
        type={type}
        value={value}
        name={name}
        placeholder={placeholder}
        className=" w-full border-0 border-b border-black outline-none"
      />
    </div>
  );
};

export default InputField;

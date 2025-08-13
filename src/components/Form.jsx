import Button from "./Button";
import InputField from "./InputField";

const Form = () => {
  return (
    <form className="space-y-6 sm:space-y-10 text-[#343434]">
      <InputField label="Email" name="Email" />
      <InputField label="Full Name" name="fullname" />
      <InputField label="Password" name="password" />
      <Button text="Sign Up" />
    </form>
  );
};

export default Form;

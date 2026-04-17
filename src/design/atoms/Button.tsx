import "tailwindcss";

type ButtonProps = {
  text: string;
  route?: string;
};

function Button({ text }: ButtonProps) {
  return (
    <button
      type="submit"
      className="bg-blue-200 px-4 py-2 hover:bg-blue-400 
        transition-colors duration-200 rounded-full font-bold"
    >
      {text}
    </button>
  );
}

export default Button;

type ButtonProps = {
  text: string;
  type?: "button" | "submit";
};

export default function Button({ text, type = "submit" }: ButtonProps) {
  return (
    <button
      type={type}
      className="w-full bg-red-900 text-white py-3 rounded-full font-semibold mt-6"
    >
      {text}
    </button>
  );
}

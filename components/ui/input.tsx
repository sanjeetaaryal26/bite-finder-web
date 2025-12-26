type InputProps = {
  placeholder: string;
  type?: string;
  register: any;
  error?: string;
};

export default function Input({
  placeholder,
  type = "text",
  register,
  error,
}: InputProps) {
  return (
    <div className="w-full">
      <input
        type={type}
        placeholder={placeholder}
        {...register}
        className="w-full px-6 py-3 rounded-full bg-gray-200 outline-none"
      />
      {error && (
        <p className="text-sm text-red-300 mt-1 ml-4">{error}</p>
      )}
    </div>
  );
}

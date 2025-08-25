interface TextInputProps {
  label?: string;
  name: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?:boolean
}

export default function TextInput({
  label,
  name,
  type = "text",
  placeholder,
  defaultValue,
  value,
  onChange,
  disabled=false
}: TextInputProps) {
  return (
    <div className="d-flex d-flex-column w-100">
      {label && (
        <label htmlFor={name} className="label-input">
          {label}
        </label>
      )}
      <input
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        className="input-form text-gray-medium"
        defaultValue={defaultValue}
        value={value}
        onChange={onChange}
        disabled={disabled}
      />
    </div>
  );
}

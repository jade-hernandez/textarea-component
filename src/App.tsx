import { cn } from "@sglara/cn";
import { useState } from "react";

const textAreas: Itextarea[] = [
  {
    name: "description",
    placeholder: "Write your message...",
    ariaDescribedby: "character-count"
  },
  {
    name: "error-description",
    placeholder: "Enter a description...",
    ariaDescribedby: "error-character-count",
    hasError: true,
    errorMessage: "This field is required"
  },
  {
    name: "disabled-description",
    placeholder: "Write your message...",
    ariaDescribedby: "disabled-character-count",
    isDisabled: true
  }
];

interface Itextarea {
  name: string;
  maxLength?: number;
  placeholder: string;
  ariaDescribedby: string;
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  isDisabled?: boolean;
  hasError?: boolean;
  errorMessage?: string;
}

const Textarea = ({
  name,
  maxLength = 500,
  placeholder,
  ariaDescribedby,
  onChange,
  required = true,
  isDisabled,
  hasError,
  errorMessage
}: Itextarea) => {
  const [characterCount, setCharacterCount] = useState(0);

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const input = event.target.value;
    setCharacterCount(input.length);
    onChange?.(event);
  };

  return (
    <div className='flex flex-col gap-1.5'>
      <label
        htmlFor={`${name}-field`}
        className='text-sm text-neutral-700'
      >
        Description
      </label>
      <textarea
        className={cn(
          "h-27 resize-none gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-3 text-sm placeholder:text-neutral-900 focus:shadow-[0_0px_0px_1px_rgba(68,76,231,0.10),0_0px_0px_4px_rgba(68,76,231,0.12)] focus:outline-none",
          hasError && "border-red-300 placeholder:text-neutral-500",
          isDisabled && "cursor-not-allowed border-none placeholder:text-neutral-400"
        )}
        id={`${name}-field`}
        name={name}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-describedby={hasError && errorMessage ? `${name}-error` : ariaDescribedby}
        onChange={handleInputChange}
        required={required}
        disabled={isDisabled}
      />
      {hasError && errorMessage ? (
        <span
          id={`${name}-error`}
          className='text-sm text-red-600'
          aria-live='polite'
        >
          {errorMessage}
        </span>
      ) : (
        <span
          id={ariaDescribedby}
          className='self-end text-sm text-neutral-500'
          aria-live='polite'
        >
          {characterCount} / {maxLength}
        </span>
      )}
    </div>
  );
};

const TextareaShowcase = ({ textarea }: { textarea: Itextarea[] }) => {
  return (
    <div className='flex w-85 flex-col gap-8'>
      {textarea.map((area: Itextarea) => (
        <Textarea
          key={area.name}
          {...area}
        />
      ))}
    </div>
  );
};

function App() {
  return (
    <main className='mx-auto flex min-h-screen w-full min-w-dvw flex-col items-center py-28'>
      <TextareaShowcase textarea={textAreas} />
    </main>
  );
}

export default App;

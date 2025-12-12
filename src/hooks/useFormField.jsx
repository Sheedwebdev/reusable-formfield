import { useState, useEffect, useRef, useId } from "react";

function useFormField(validateFn) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [isTouched, setIsTouched] = useState(false);

  const inputRef = useRef(null);
  const id = useId(); // nice bonus for labeling

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Validate whenever value changes *after* the user has touched
  useEffect(() => {
    if (isTouched) {
      setError(validateFn(value));
    }
  }, [value, isTouched, validateFn]);

  return {
    value,
    setValue,
    error,
    isTouched,
    setIsTouched,
    inputRef,
    id,
  };
}

export default useFormField;

import React  from 'react';
import useFormField from "../../hooks/useFormField.jsx";
import styled from 'styled-components';

const validatePassword = (v) => {
  if (v.length < 8) return "Password must be at least 8 characters";
  return "";
};

function PasswordField() {
  const {
    value,
    setValue,
    error,
    isTouched,
    setIsTouched,
    inputRef,
    id
  } = useFormField(validatePassword);

  return (
    <div>
      <FieldWrapper>
        <Label htmlFor={id}>Password:</Label>
        <input
          id={id}
          ref={inputRef}
          type="password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => setIsTouched(true)}
        />
      </FieldWrapper>

      {isTouched && error && <ErrorMessage style={{ color: "red" }}>{error}</ErrorMessage>}
    </div>
  );
}

  const ErrorMessage = styled.p`
    font-size: 1.25rem;
    font-weight: 500;
  `;

  const Label = styled.label`
    font-size: 1.25rem;
    font-weight: 500;
  `;

const FieldWrapper = styled.div`
	display: flex;
	flex-direction: row;
	justify-content: flex-start;
	align-items: center;
	gap: 15px;
`;


export default PasswordField;
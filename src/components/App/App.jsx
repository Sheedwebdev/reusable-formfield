import React  from 'react';
import styled from 'styled-components';
import UsernameField from '../UsernameField';
import EmailField from '../EmailField';
import PasswordField from '../PasswordField';

  function App() {
    return (
      <FormWrapper>
        <Form onSubmit={(e) => {
          e.preventDefault();
        }}>
          <FormHeading>Signup Form</FormHeading>
          <UsernameField />
          <EmailField />
          <PasswordField />
        </Form>
      </FormWrapper>
    );
  }

  const FormHeading = styled.h2`
    align-self: center;
    font-size: 2.25rem;
  `;

  const FormWrapper = styled.div`
    display: flex;
    justify-content: Center;
    align-items: center;
    width: 100vw;
    min-height: 100vh;
  `;

  const Form = styled.form`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    min-width: 300px;
    min-height: 400px;
    gap: 30px;
    padding: 30px;
    background-color: hsl(45deg 100% 50%);
  `;


export default App;
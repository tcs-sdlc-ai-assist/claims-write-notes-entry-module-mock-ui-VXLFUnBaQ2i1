import ClaimsWriteMockFormProvider from './context/ClaimsWriteMockFormProvider';
import ClaimsWriteMockForm from './pages/ClaimsWriteMockForm';

/**
 * Root application component.
 * Wraps ClaimsWriteMockForm inside ClaimsWriteMockFormProvider to supply context.
 * Renders the full page layout.
 * @returns {JSX.Element}
 */
function App() {
  return (
    <ClaimsWriteMockFormProvider>
      <ClaimsWriteMockForm />
    </ClaimsWriteMockFormProvider>
  );
}

export default App;
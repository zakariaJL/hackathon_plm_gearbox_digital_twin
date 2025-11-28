import MainLayout from './components/Layout/MainLayout';
import { SelectionProvider } from './context/SelectionContext';
import { ValidationProvider } from './context/ValidationContext';

function App() {
  return (
    <ValidationProvider>
      <SelectionProvider>
        <MainLayout />
      </SelectionProvider>
    </ValidationProvider>
  );
}

export default App;

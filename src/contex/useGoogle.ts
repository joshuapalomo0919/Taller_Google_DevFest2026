import { useContext } from 'react';
import { GoogleContext } from './google-context';

function useGoogle() {
  const context = useContext(GoogleContext);
  if (!context) {
    throw new Error('useGoogle debe usarse dentro de GoogleProvider.');
  }
  return context;
}

export default useGoogle;

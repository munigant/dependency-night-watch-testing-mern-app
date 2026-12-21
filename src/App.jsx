import { useState } from 'react';
import Greeting from './Greeting.jsx';

export default function App() {
  const [status, setStatus] = useState('Ready to check dependencies');

  return (
    <main>
      <Greeting />
      <p>{status}</p>
      <button onClick={() => setStatus('Dependencies checked locally')}>
        Check status
      </button>
    </main>
  );
}

import { useState, useEffect } from 'react';

type User = {
  id: number;
  name: string;
  email: string;
};

const Random = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState<User[]>([]);

  useEffect(() => {
    const displayUser = async () => {
      setLoading(true);
      setError('');
      try {
      
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
          throw new Error('Failed to get users');
        }
        const data = await response.json();
        setUser(data);
      } catch (err) { 
        setError('Error detected');
      } finally {
        setLoading(false);
      }
    };

    displayUser();
  }, []);

  return (
    <div>
      <h1>User gallery</h1>
      {loading && <p>Loading please wait...</p>}
      {error && <p>{error}</p>}
      <ul>
        {user.map((u) => (
          <li key={u.id}> {u.id} {u.name} ({u.email})</li>
        ))}
      </ul>
    </div>
  );
};

export default Random;

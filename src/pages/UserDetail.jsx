import { useParams, useNavigate } from 'react-router-dom';
import { users } from '../data/users';

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const userId = Number(id);

  const user = users.find((u) => u.id === userId);

  if (!user) {
    return (
      <section className="page user-detail">
        <h2>User not found</h2>
        <button className="btn" onClick={() => navigate('/users')}>
          Back to Users
        </button>
      </section>
    );
  }

  return (
    <section className="page user-detail">
      <h1>{user.name}</h1>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
      <p>
        <strong>About:</strong> {user.bio}
      </p>

      <div className="buttons">
        <button className="btn" onClick={() => navigate('/users')}>
          Go Back
        </button>
      </div>
    </section>
  );
}
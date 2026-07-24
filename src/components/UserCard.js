export default function UserCard({ user }) {
  return (
    <div className="id-card">
      <div className="clip"></div>

      <div className="avatar">
        <img
          src={user.picture.large}
          alt={`${user.name.first} ${user.name.last}`}
        />
      </div>

      <div className="details">
        <div className="line">
          <strong>Name</strong>
          <span>
            {user.name.first} {user.name.last}
          </span>
        </div>

        <div className="line">
          <strong>Email</strong>
          <span>{user.email}</span>
        </div>

        <div className="line">
          <strong>Phone</strong>
          <span>{user.phone}</span>
        </div>
      </div>
    </div>
  );
}

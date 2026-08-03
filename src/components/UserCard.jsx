function UserCard({ user }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        marginBottom: "15px",
        borderRadius: "8px",
      }}
     >
      <h2>{user.name}</h2>
      <p>
        <strong>Email:</strong>{" "}
        {user.email}
      </p>
      <p>
        <strong>City:</strong>{" "}
        {user.address.city}
      </p>
    </div>
  );
}
export default UserCard;
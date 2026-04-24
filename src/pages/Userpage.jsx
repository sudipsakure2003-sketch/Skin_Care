import "./Userpage.css";

const Userpage = () => {
  return (
    <div className="dashboard">
      <h1>Welcome User 😎</h1>

      <div className="cards">
        <div className="card">
          <h3>My Profile</h3>
          <p>View and edit your profile details.</p>
        </div>

        <div className="card">
          <h3>My Orders</h3>
          <p>Track your recent purchases.</p>
        </div>

        <div className="card">
          <h3>Wishlist</h3>
          <p>Your saved products.</p>
        </div>
      </div>
    </div>
  );
};

export default Userpage;
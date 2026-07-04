import { Link } from "react-router-dom";

function Nav({ data, setProducts }) {
  function filterHandler(e) {
    const value = e.target.value.toLowerCase();

    const filtered = data.filter((item) =>
      item.title.toLowerCase().includes(value)
    );

    setProducts(filtered);
  }

  return (
    <nav>
      <img
        src="https://masterbundles.com/wp-content/uploads/2023/06/png-687.png"
        alt="logo"
      />

      <input
        type="search"
        placeholder="Search here..."
        onChange={filterHandler}
      />

      <div>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Nav;
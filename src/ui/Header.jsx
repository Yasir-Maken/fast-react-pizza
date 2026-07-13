import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOrder";

function Header() {
  return (
    <header>
      <Link to="/">Fast React Pizza C.o.</Link>
      <SearchOrder />

      <h6>Yasir</h6>
    </header>
  );
}

export default Header;

import "./menu.scss";
import { Link } from "react-router-dom";
import { menu } from "../../data";
import type { MenuSection, MenuItem } from "../../types";

const Menu = () => {
  return (
    <div className="menu">
      {menu.map((item: MenuSection) => (
        <div className="item" key={item.id}>
          <span className="title">{item.title}</span>
          {item.listItems.map((listItem: MenuItem) => (
            <Link to={listItem.url} className="listItem" key={listItem.id}>
              <img src={listItem.icon} alt={listItem.title} />
              <span className="listItemTitle">{listItem.title}</span>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Menu;

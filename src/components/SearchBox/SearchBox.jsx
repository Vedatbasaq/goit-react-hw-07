import { useDispatch, useSelector } from "react-redux";
import {
  selectNameFilter,
  changeFilter,
} from "../../Redux/FiltersSlice/filtersSlice";
import css from "./SearchBox.module.css";

const SearchBox = () => {
  const dispatch = useDispatch();

  const filter = useSelector(selectNameFilter);

  const handleFilterChange = (event) => {
    dispatch(changeFilter(event.target.value));
  };

  return (
    <div className={css.searchBox}>
      <label htmlFor="search" className={css.label}>
        Find contacts by name
      </label>
      <input
        type="text"
        id="search"
        className={css.input}
        value={filter}
        onChange={handleFilterChange}
      />
    </div>
  );
};

export default SearchBox;

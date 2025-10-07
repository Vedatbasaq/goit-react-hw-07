import { configureStore } from "@reduxjs/toolkit";
import { contactsReducer } from "../ContactsSlice/contactsSlice";
import { filtersReducer } from "../FiltersSlice/filtersSlice";

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
    filters: filtersReducer,
  },
});

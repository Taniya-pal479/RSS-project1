import React from "react";
import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { store } from "./store/store";
import DashboardLayout from "./layouts/DashboardLayout/DashboardLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import CategoryForm from "./pages/Categories/CategoryForm";
import "./i18n";

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Forms */}
            <Route
              path="/add-category"
              element={<CategoryForm mode="category" />}
            />
            <Route
              path="/add-subcategory/:categoryId"
              element={<CategoryForm mode="subcategory" />}
            />

            {/* Dynamic Category View (Reuse Dashboard for now) */}
            <Route path="/category/:categoryId" element={<Dashboard />} />
            <Route
              path="/category/:categoryId/subcategory/:subCategoryId"
              element={<Dashboard />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
};

export default App;

import { createHashRouter, RouterProvider } from "react-router-dom";
import { ChakraProvider } from "@chakra-ui/react";
import RootStore from "./store/root_store";
import { RootStoreContext } from "./store/store_context";
import MainPage from "./pages/main_page";
import ProductDetailPage from "./pages/product_detail_page";
import SearchPage from "./pages/search_page";
import SellerPanelPage from "./pages/seller_panel_page";
import AuthPage from "./pages/auth_page";
import NewReleasesPage from "./pages/new_releases_page";
import PopularPage from "./pages/popular_page";
import UpcomingPage from "./pages/upcoming_page";
import BuyPage from "./pages/buy_page";
import PurchaseHistoryPage from "./pages/purchase_history_page";
import ProfilePage from "./pages/profile_page";
import theme from "./theme";
const router = createHashRouter([
  { path: "/", element: <MainPage /> },
  { path: "/product/:id", element: <ProductDetailPage /> },
  { path: "/search", element: <SearchPage /> },
  { path: "/admin", element: <SellerPanelPage /> },
  { path: "/auth", element: <AuthPage /> },
  { path: "/new-releases", element: <NewReleasesPage /> },
  { path: "/popular", element: <PopularPage /> },
  { path: "/upcoming", element: <UpcomingPage /> },
  { path: "/buy", element: <BuyPage /> },
  { path: "/purchase_history", element: <PurchaseHistoryPage /> },
  { path: "/profile", element: <ProfilePage /> },
]);

function App() {
  return (
    <RootStoreContext.Provider value={new RootStore()}>
      <ChakraProvider theme={theme}>
          <RouterProvider router={router} />
      </ChakraProvider>
    </RootStoreContext.Provider>
  );
}

export default App;
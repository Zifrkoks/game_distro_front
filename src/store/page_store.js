import { makeAutoObservable } from "mobx";
import base_url from "./vars";

class pageStore {
  is_open_profile = false;
  is_open_cart = false;
  is_open_filters = false;

  all_products = [];
  user_info = {};

  selected_category = null;
  selected_producer = null;
  min_price = null;
  max_price = null;

  filteredProducts = {};
  sort = [1, 0, 0, 0];
  search_bar = "";

  selected_header = [1, 0, 0, 0];

  sum_cart_discount = 0;
  sum_cart = 0;

  category = [
  "Процессоры",
  "Видеокарты",
  "Материнские платы",
  "Оперативная память",
  "SSD накопители",
  "Жёсткие диски (HDD)",
  "Блоки питания",
  "Корпуса",
  "Системы охлаждения",
  "Звуковые карты",
  "Сетевые адаптеры",
];

  constructor() {
    makeAutoObservable(this);
  }

  updateOpenProfile = (new_profile) => {
    this.is_open_profile = new_profile;
  };
  updateOpenCart = (new_cart) => {
    this.is_open_cart = new_cart;
  };
  updateOpenFilters = (new_filters) => {
    this.is_open_filters = new_filters;
  };
  updateSelectedcategory = (new_category) => {
    this.selected_category = new_category;
  };
  updateSelectedProducer = (new_producer) => {
    this.selected_producer = new_producer;
  };
  updateMinPrice = (new_price) => {
    this.min_price = new_price;
  };
  updateMaxPrice = (new_price) => {
    this.max_price = new_price;
  };
  updateFilteredProducts = (new_prod) => {
    this.filteredProducts = new_prod;
  };
  updateSort = (new_sort) => {
    this.sort = new_sort;
  };
  updateSearchBar = (new_bar) => {
    this.search_bar = new_bar;
  };
  updateSelectedHeader = (new_select) => {
    this.selected_header = new_select;
  };

  resetFilters = () => {
    this.updateSelectedcategory(null);
    this.updateSelectedProducer(null);
    this.updateMinPrice(null);
    this.updateMaxPrice(null);
    this.updateSearchBar("");
  };

  updateSumCartWithDiscount = (new_cart) => {
    this.sum_cart_discount = new_cart;
  };
  updateSumCart = (new_cart) => {
    this.sum_cart = new_cart;
  };

  getAllProducts = async () => {
    const response = await fetch(`${base_url}/products`, {
      method: "GET",
      headers: {
        accept: "application/json",
      },
    });
    const result = await response.json();
    this.all_products = result;
  };

  createProduct = async (
    auth_token,
    name,
    desc,
    category,
    price,
    discount
  ) => {
    const response = await fetch(`${base_url}/products`, {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${auth_token}`,
      },
      body: JSON.stringify({
        name: name,
        description: desc,
        category: category,
        price: price,
        discount: discount,
      }),
    });
    if (response.ok) {
      await this.getAllProducts();
    }
    const result = await response.json();
    return result;
  };

  addPhotoToProduct = async (id, auth_token, formData) => {
    const response = await fetch(`${base_url}/photo/${id}`, {
      method: "POST",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${auth_token}`,
      },
      body: formData,
    });
    if (response.ok) {
      await this.getAllProducts();
    }
  };


  updateProduct = async (id, auth_token, values) => {
    const response = await fetch(`${base_url}/products/${id}`, {
      method: "PUT",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${auth_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: values?.name,
        discount: values?.discount,
        description: values?.description,
        category: values?.category.join(),
        price: values?.price,
      }),
    });

    if (response.ok) {
      await this.getAllProducts();
    }
    return response.ok;
  };
}

export default pageStore;

// stores/admin_store.js
import { makeAutoObservable, runInAction } from "mobx";
import Cookies from "js-cookie";
import base_url from "./vars";

class adminStore {
  auth_token = "";
  user_info = {};
  temp_data = {};

  sales = [];
  loading = false;
  error = null;

  constructor() {
    makeAutoObservable(this);
  }

  // Получение информации о текущем пользователе
  getMe = async (token) => {
    const response = await fetch(`${base_url}/admin/me`, {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const result = await response.json();
    this.user_info = result;
    return response.ok;
  };

  // Авторизация
  login = async (username, password) => {
    const response = await fetch(`${base_url}/admin/login`, {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: username,
        password: password,
      }),
    });

    if (response.ok) {
      const result = await response.json();
      this.auth_token = result.access_token;
      Cookies.set("auth_token", result.access_token, {
        expires: 1,
        secure: false,
        sameSite: "strict",
      });
    }

    return response.ok;
  };

  // Загрузка истории продаж по диапазону дат
  fetchSales = async (fromDate, toDate) => {
    this.loading = true;
    this.error = null;

    const from = new Date(fromDate);
    const to = new Date(toDate);

    const body = {
      from_year: from.getFullYear(),
      from_month: from.getMonth() + 1,
      from_day: from.getDate(),
      to_year: to.getFullYear(),
      to_month: to.getMonth() + 1,
      to_day: to.getDate(),
    };

    try {
      const response = await fetch(`${base_url}/admin/history`, {
        method: "POST",
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.auth_token}`, // добавляем токен
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();

      runInAction(() => {
        this.sales = data.sales || [];
        this.loading = false;
      });
    } catch (err) {
      runInAction(() => {
        this.error = err.message;
        this.loading = false;
      });
    }
  };
}

export default  adminStore;
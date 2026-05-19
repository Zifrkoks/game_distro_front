import { VStack, HStack, Text, SimpleGrid, Box, Stat, StatLabel, StatNumber, StatGroup, Input, Button, useToast } from "@chakra-ui/react";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";
import NewReleasesWidget from "../components/widgets/NewReleasesWidget";
import PopularGamesWidget from "../components/widgets/PopularGamesWidget";
import ReleaseCalendarWidget from "../components/widgets/ReleaseCalendarWidget";
import { useStores } from "../store/store_context";
import Cookies from "js-cookie";
import base_url from "../store/vars";
const MainPage = observer(() => {
  const { pageStore, userStore } = useStores();
  const navigate = useNavigate();
  const toast = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [publicStats, setPublicStats] = useState({ sellers_count: 0, total_commission: 0, total_purchases: 0 });

  useEffect(() => {
    pageStore.getAllProducts();
    const checkAuth = async () => {
      const token = Cookies.get("auth_token");
      if (!token) return;
      const isValid = await userStore.getMe(token);
      if (isValid) {
        userStore.updateToken(token);
        await userStore.getCart(token);
        await userStore.getBought(token);
      } else {
        Cookies.remove("auth_token");
      }
    };
    checkAuth();
    fetch(`${base_url}/public/stats`)
    .then(res => res.json())
    .then(data => setPublicStats(data))
    .catch(console.error);
  }, []);

  const totalProducts = pageStore.all_products?.length || 0;
  const avgPrice = totalProducts
    ? (pageStore.all_products.reduce((sum, p) => sum + parseFloat(p.price), 0) / totalProducts).toFixed(2)
    : 0;
  const totalSales = pageStore.all_products?.reduce((sum, p) => sum + (p.sales || 0), 0) || 0;

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      toast({ title: "Введите запрос", status: "warning", duration: 2000 });
    }
  };

  return (
    <VStack width="100%" minHeight="100vh" bg="rgba(18, 18, 18, 1)" spacing={0}>
      <Header />

      <HStack mt="80px" mb="20px" width="100%" maxW="600px" px={4}>
        <Input
          placeholder="Поиск товаров..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          bg="rgba(26, 32, 40, 1)"
          border="1px solid rgba(56, 72, 87, 1)"
          color="white"
          _placeholder={{ color: "gray.400" }}
          onKeyPress={(e) => e.key === "Enter" && handleSearch()}
        />
        <Button onClick={handleSearch} bg="rgba(0, 84, 87, 1)" color="white" _hover={{ bg: "rgba(0, 104, 107, 1)" }}>
          Найти
        </Button>
      </HStack>

      <StatGroup width="100%" maxW="1200px" px={4} mb={8}>
        <Stat textAlign="center">
          <StatLabel color="gray.300">Всего товаров</StatLabel>
          <StatNumber color="white">{totalProducts}</StatNumber>
        </Stat>
        <Stat textAlign="center">
          <StatLabel color="gray.300">Средняя цена</StatLabel>
          <StatNumber color="white">{avgPrice} ₽</StatNumber>
        </Stat>
        <Stat textAlign="center">
          <StatLabel color="gray.300">Всего продаж</StatLabel>
          <StatNumber color="white">{totalSales}</StatNumber>
        </Stat>
        <Stat textAlign="center">
          <StatLabel color="gray.300">Продавцов</StatLabel>
          <StatNumber color="white">{publicStats.sellers_count}</StatNumber>
        </Stat>
        <Stat textAlign="center">
          <StatLabel color="gray.300">Всего покупок</StatLabel>
          <StatNumber color="white">{publicStats.total_purchases}</StatNumber>
        </Stat>
      </StatGroup>

      <SimpleGrid columns={{ base: 1, lg: 3 }} spacing={8} px={{ base: 4, md: 8 }} width="100%" maxW="1400px" mb={12}>
        <NewReleasesWidget products={pageStore.all_products} />
        <PopularGamesWidget products={pageStore.all_products} />
        <ReleaseCalendarWidget products={pageStore.all_products} />
      </SimpleGrid>

      <Footer />
    </VStack>
  );
});

export default MainPage;
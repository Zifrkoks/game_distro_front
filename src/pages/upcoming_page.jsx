import { useEffect, useState } from "react";
import { VStack, SimpleGrid, Text, Spinner } from "@chakra-ui/react";
import { observer } from "mobx-react-lite";
import Header from "../components/header";
import Footer from "../components/footer";
import ProductCard from "../components/product_card";
import { useStores } from "../store/store_context";

const UpcomingPage = observer(() => {
  const { pageStore } = useStores();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      await pageStore.getAllProducts();
      const today = new Date();
      const upcoming = [...pageStore.all_products]
        .filter(p => new Date(p.date) >= today)
        .sort((a, b) => new Date(a.date) - new Date(b.date));
      setProducts(upcoming);
      setLoading(false);
    };
    fetch();
  }, []);

  return (
    <VStack width="100%" minHeight="100vh" bg="rgba(18,18,18,1)" spacing={0}>
      <Header />
      <VStack width="100%" mt="80px" px={4} pb={8}>
        <Text color="white" fontSize="2xl" fontWeight="bold" mb={4}>📅 Календарь релизов</Text>
        {loading ? (
          <Spinner color="white" />
        ) : products.length === 0 ? (
          <Text color="gray.400">Нет запланированных релизов</Text>
        ) : (
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6} width="100%">
            {products.map(product => <ProductCard key={product.id} obj={product} />)}
          </SimpleGrid>
        )}
      </VStack>
      <Footer />
    </VStack>
  );
});

export default UpcomingPage;
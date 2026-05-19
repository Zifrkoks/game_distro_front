import { useEffect, useState } from "react";
import { useSearchParams, Link as RouterLink } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { VStack, HStack, Text, SimpleGrid, Image, Link, Spinner, Box } from "@chakra-ui/react";
import Header from "../components/header";
import Footer from "../components/footer";
import { useStores } from "../store/store_context";

const SearchPage = observer(() => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const { pageStore } = useStores();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const search = async () => {
      setLoading(true);
      await pageStore.getAllProducts();
      const filtered = pageStore.all_products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
      setLoading(false);
    };
    if (query) search();
  }, [query]);

  return (
    <VStack width="100%" minHeight="100vh" bg="rgba(18, 18, 18, 1)" spacing={0}>
      <Header />
      <Box width="100%" maxW="1200px" mt="80px" px={4}>
        <Text color="white" fontSize="2xl" mb={4}>Результаты поиска по запросу: "{query}"</Text>
        {loading ? (
          <Spinner size="xl" color="white" />
        ) : results.length === 0 ? (
          <Text color="gray.400">Ничего не найдено.</Text>
        ) : (
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
            {results.map((product) => (
              <Link as={RouterLink} to={`/product/${product.id}`} key={product.id} _hover={{ textDecoration: "none" }}>
                <Box bg="rgba(26, 32, 40, 1)" borderRadius="lg" overflow="hidden" transition="0.2s" _hover={{ transform: "scale(1.02)" }}>
                  <Image src={`http://localhost:8013/${product.picture_url}`} alt={product.name} h="200px" w="100%" objectFit="cover" />
                  <VStack p={3} align="start">
                    <Text color="white" fontWeight="bold">{product.name}</Text>
                    <Text color="gray.400" fontSize="sm">{product.category}</Text>
                    <Text color="white">{product.price} ₽</Text>
                  </VStack>
                </Box>
              </Link>
            ))}
          </SimpleGrid>
        )}
      </Box>
      <Footer />
    </VStack>
  );
});

export default SearchPage;
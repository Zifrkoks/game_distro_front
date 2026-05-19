import { useEffect, useState } from "react";
import {
  VStack,
  HStack,
  Text,
  SimpleGrid,
  Box,
  Image,
  Button,
  Spinner,
  Heading,
} from "@chakra-ui/react";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";
import { useStores } from "../store/store_context";

const PurchaseHistoryPage = observer(() => {
  const { userStore } = useStores();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      if (userStore.auth_token) {
        await userStore.getBought(userStore.auth_token);
      }
      setLoading(false);
    };
    loadHistory();
  }, []);

  if (!userStore.auth_token) {
    return (
      <VStack minH="100vh" bg="rgba(18,18,18,1)" justify="center" spacing={4}>
        <Text color="white">Пожалуйста, войдите в аккаунт</Text>
        <Button onClick={() => navigate("/auth")} colorScheme="teal">
          Войти
        </Button>
      </VStack>
    );
  }

  return (
    <VStack
      width={"100%"}
      minHeight={"100vh"}
      background={"rgba(18, 18, 18, 1)"}
      spacing={0}
    >
      <Header />
      
      <Box width="100%" maxW="1200px" mt="80px" px={4} pb={8}>
        <Heading color="white" mb={6}>История покупок</Heading>

        {loading ? (
          <Spinner color="white" size="xl" />
        ) : userStore.boughts?.length === 0 ? (
          <VStack spacing={4}>
            <Text color="gray.400" fontSize="lg">Вы ещё ничего не покупали</Text>
            <Button onClick={() => navigate("/")} colorScheme="teal">
              На главную
            </Button>
          </VStack>
        ) : (
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
            {userStore.boughts.map((product) => (
              <Box
                key={product.id}
                bg="rgba(26,32,40,1)"
                borderRadius="lg"
                overflow="hidden"
                transition="0.2s"
                _hover={{ transform: "scale(1.02)" }}
                cursor="pointer"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <Image
                  src={`http://localhost:8013/${product.picture_url}`}
                  alt={product.name}
                  h="180px"
                  w="100%"
                  objectFit="cover"
                />
                <VStack p={4} align="start" spacing={2}>
                  <Text color="white" fontWeight="bold" fontSize="lg">
                    {product.name}
                  </Text>
                  <Text color="gray.400" fontSize="sm">
                    {product.genre}
                  </Text>
                  <HStack justify="space-between" w="100%">
                    <Text color="teal.300" fontWeight="bold">
                      {product.price} ₽
                    </Text>
                    {product.discount > 0 && (
                      <Text color="green.300" fontSize="sm">
                        -{product.discount}%
                      </Text>
                    )}
                  </HStack>
                  <Button size="sm" colorScheme="teal" w="100%" mt={2}>
                    Ожидает доставки
                  </Button>
                </VStack>
              </Box>
            ))}
          </SimpleGrid>
        )}
      </Box>
      <Footer />
    </VStack>
  );
});

export default PurchaseHistoryPage;
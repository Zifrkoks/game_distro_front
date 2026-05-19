import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import {
  VStack,
  HStack,
  Image,
  Text,
  Button,
  Box,
  Heading,
  Divider,
  useToast,
  Spinner,
  Alert,
  AlertIcon,
  SimpleGrid,
} from "@chakra-ui/react";
import Header from "../components/header";
import Footer from "../components/footer";
import { useStores } from "../store/store_context";
import ModalEditProduct from "../components/modal_edit_product";
import ModalDeleteProduct from "../components/modal_delete_product";
import Cookies from "js-cookie";

const ProductDetailPage = observer(() => {
  const { id } = useParams();
  const { pageStore, userStore } = useStores();
  const navigate = useNavigate();
  const toast = useToast();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedSales, setRelatedSales] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await pageStore.getAllProducts();
      const found = pageStore.all_products?.find((p) => p.id === parseInt(id));
      if (found) {
        setProduct(found);
        if (userStore.auth_token) {
          try {
            const response = await fetch(`http://localhost:8013/api/sales/product/${id}`, {
              headers: { Authorization: `Bearer ${userStore.auth_token}` },
            });
            if (response.ok) {
              const data = await response.json();
              setRelatedSales(data);
            }
          } catch (err) {
            console.warn("Не удалось загрузить продажи", err);
          }
        }
      } else {
        toast({ title: "Игра не найдена", status: "error", duration: 3000 });
        navigate("/");
      }
      setLoading(false);
    };
    fetchData();
  }, [id]);

  if (loading) return <Spinner size="xl" color="white" mt="100px" />;
  if (!product) return null;

  const isSeller = userStore.user_info?.is_seller === true;
  const totalSalesCount = relatedSales.length;

  return (
    <VStack width="100%" minHeight="100vh" bg="rgba(18, 18, 18, 1)" spacing={0}>
      <Header />
      <Box width="100%" maxW="1200px" mt="80px" mb={8} px={4}>
        <HStack align="flex-start" spacing={8} flexWrap="wrap">
          <Image
            src={`http://localhost:8013/${product.picture_url}`}
            alt={product.name}
            borderRadius="lg"
            boxSize="300px"
            objectFit="cover"
            fallbackSrc="https://via.placeholder.com/300"
          />
          <VStack align="flex-start" flex="1" spacing={3}>
            <Heading color="white">{product.name}</Heading>
            <Text color="gray.300" fontSize="lg">{product.category}</Text>
            <Text color="gray.400">{product.description}</Text>
            <HStack>
              <Text color="white" fontWeight="bold">Цена:</Text>
              <Text color="white">{product.price} ₽</Text>
              {product.discount > 0 && (
                <Text color="green.300">Скидка {product.discount}% → {(product.price * (1 - product.discount/100)).toFixed(2)} ₽</Text>
              )}
            </HStack>
            <Text color="white">Дата выхода: {new Date(product.date).toLocaleDateString()}</Text>
            <Text color="white">Разработчик: {product.producer_name || "Не указан"}</Text>
            <Text color="white">Количество продаж: {product.sales || totalSalesCount}</Text>
            <HStack spacing={4} mt={4}>
                <Button
                    colorScheme="teal"
                    onClick={async () => {
                    if (!userStore.auth_token) {
                        toast({ title: "Войдите в аккаунт", status: "warning" });
                        return;
                    }
                    const ok = await userStore.addToCart(product.id);
                    if (ok) {
                        toast({ title: "Добавлено в корзину", status: "success" });
                        await userStore.getCart(userStore.auth_token); // обновляем корзину
                    } else {
                        toast({ title: "Ошибка", status: "error" });
                    }
                    }}
                >
                    В корзину
                </Button>
                {isSeller && (
                    <>
                    <ModalEditProduct obj={product} />
                    <ModalDeleteProduct obj={product} />
                    </>
                )}
                </HStack>
            {isSeller && (
              <HStack mt={4}>
                <ModalEditProduct obj={product} />
                <ModalDeleteProduct obj={product} />
              </HStack>
            )}
          </VStack>
        </HStack>

        <Divider my={6} borderColor="gray.600" />

        <Heading size="md" color="white" mb={4}>История покупок</Heading>
        {relatedSales.length > 0 ? (
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
            {relatedSales.map((sale) => (
              <Box key={sale.id} p={3} bg="rgba(26, 32, 40, 1)" borderRadius="md">
                <Text color="white">Покупатель ID: {sale.user_id}</Text>
                <Text color="gray.300">Дата: {new Date(sale.date_buy).toLocaleString()}</Text>
                <Text color="gray.300">Цена: {sale.price} ₽</Text>
              </Box>
            ))}
          </SimpleGrid>
        ) : (
          <Text color="gray.400">Нет данных о продажах этого товара.</Text>
        )}
      </Box>
      <Footer />
    </VStack>
  );
});

export default ProductDetailPage;
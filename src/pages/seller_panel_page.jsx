import { VStack, Text, Table, Thead, Tbody, Tr, Th, Td, HStack, Image, Textarea, Button } from "@chakra-ui/react";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";
import { useStores } from "../store/store_context";
import AuthForm from "../components/forms/auth_form";
import ModalAddProduct from "../components/modal_add_product";
import ModalEditProduct from "../components/modal_edit_product";
import ModalDeleteProduct from "../components/modal_delete_product";
import Cookies from "js-cookie";

const SellerPanelPage = observer(() => {
  const { userStore, pageStore } = useStores();
  const navigate = useNavigate();

  useEffect(() => {
    const init = async () => {
      const token = Cookies.get("auth_token");
      if (!token) return;
      const isValid = await userStore.getMe(token);
      if (isValid) {
        userStore.updateToken(token);
        await pageStore.getAllProducts();
      } else {
        Cookies.remove("auth_token");
      }
    };
    init();
  }, []);

  // Нет авторизации – форма входа
  if (!userStore.auth_token) {
    return <AuthForm />;
  }

  // Авторизован, но не продавец
  if (!userStore.user_info?.is_seller) {
    return (
      <VStack minH="100vh" bg="rgba(18,18,18,1)" justify="center" spacing={4}>
        <Text color="white" fontSize="xl">Доступ запрещён</Text>
        <Text color="gray.400">Эта страница только для продавцов.</Text>
        <Button onClick={() => navigate("/")} colorScheme="teal">На главную</Button>
      </VStack>
    );
  }

  const myProducts = pageStore.all_products?.filter(
    (item) => item.producer_name === userStore.user_info?.username
  ) || [];

  return (
    <VStack width="100%" minHeight="100vh" bg="rgba(18,18,18,1)" spacing={0}>
      <Header />
      <VStack width="100%" mt="80px" px={4} align="flex-start" spacing={4} pb={8}>
        <ModalAddProduct />
        <Text color="white" fontSize="2xl" fontWeight="bold" mt={4}>Управление моими товарами</Text>
        {myProducts.length === 0 ? (
          <Text color="gray.400">У вас пока нет добавленных товаров. Нажмите «Добавить товар».</Text>
        ) : (
          <Table variant="unstyled" border="1px solid rgba(56,72,87,1)" borderRadius="lg" overflow="hidden">
            <Thead bg="rgba(26,32,40,1)">
              <Tr>
                <Th color="white">Название</Th>
                <Th color="white">Категория</Th>
                <Th color="white">Цена</Th>
                <Th color="white">Скидка</Th>
                <Th color="white">Продажи</Th>
                <Th color="white">Дата выхода</Th>
                <Th color="white">Действия</Th>
              </Tr>
            </Thead>
            <Tbody>
              {myProducts.map((product) => (
                <Tr key={product.id} _hover={{ bg: "rgba(255,255,255,0.05)" }}>
                  <Td color="white">{product.name}</Td>
                  <Td color="gray.300">{product.category}</Td>
                  <Td color="white">{product.price} ₽</Td>
                  <Td color="green.300">{product.discount}%</Td>
                  <Td color="white">{product.sales || 0}</Td>
                  <Td color="gray.300">{new Date(product.date).toLocaleDateString()}</Td>
                  <Td>
                    <HStack spacing={2}>
                      <ModalEditProduct obj={product} />
                      <ModalDeleteProduct obj={product} />
                    </HStack>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        )}
      </VStack>
      <Footer />
    </VStack>
  );
});

export default SellerPanelPage;
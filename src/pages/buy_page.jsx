import {
  Button,
  HStack,
  Image,
  Table,
  Tbody,
  Td,
  Text,
  Textarea,
  Th,
  Thead,
  Tr,
  useToast,
  VStack,
  Box,
  Heading,
  Divider,
} from "@chakra-ui/react";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";
import { useStores } from "../store/store_context";
import ModalIncreaseBalance from "../components/modal_increase_balance";

const BuyPage = observer(() => {
  const { userStore, pageStore } = useStores();
  const navigate = useNavigate();
  const toast = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (userStore.auth_token) {
      userStore.getCart(userStore.auth_token);
    }
  }, []);

  const getSumCart = () => {
    return userStore.cart.reduce((sum, obj) => sum + Number(obj?.price), 0);
  };

  const getSumCartDiscount = () => {
    return userStore.cart.reduce(
      (sum, obj) => sum + Number(obj?.price) * (1 - Number(obj?.discount) / 100),
      0
    );
  };

  const sumCart = getSumCart();
  const sumCartDiscount = getSumCartDiscount();
  const isNewUser = userStore.boughts?.length === 0;
  const finalPrice = isNewUser ? sumCartDiscount * 0.95 : sumCartDiscount;

  const handleBuy = async () => {
    if (userStore.cart.length === 0) {
      toast({
        title: "Корзина пуста",
        status: "warning",
        duration: 2000,
      });
      return;
    }

    setIsProcessing(true);
    const response = await userStore.buy(finalPrice.toString());

    if (response?.ok) {
      const result = await response.json();
      if (result.result === "money too small") {
        toast({
          title: "Недостаточно средств",
          description: "Пополните баланс",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      } else {
        toast({
          title: "Успех!",
          description: "Покупка совершена",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
        await userStore.getCart(userStore.auth_token);
        await userStore.getBought(userStore.auth_token);
        await userStore.getMe(userStore.auth_token);
        navigate("/purchase_history");
      }
    } else {
      toast({
        title: "Ошибка",
        description: "Не удалось совершить покупку",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
    setIsProcessing(false);
  };

  if (!userStore.auth_token) {
    return (
      <VStack minH="100vh" bg="rgba(18,18,18,1)" justify="center">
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
        <Heading color="white" mb={6}>Оформление заказа</Heading>

        {userStore.cart.length === 0 ? (
          <VStack spacing={4}>
            <Text color="gray.400" fontSize="lg">Ваша корзина пуста</Text>
            <Button onClick={() => navigate("/")} colorScheme="teal">
              На главную
            </Button>
          </VStack>
        ) : (
          <>
            <Table variant="unstyled" border="1px solid rgba(56,72,87,1)" borderRadius="lg" overflow="hidden">
              <Thead bg="rgba(26,32,40,1)">
                <Tr>
                  <Th color="white">Товар</Th>
                  <Th color="white">Категория</Th>
                  <Th color="white">Цена</Th>
                  <Th color="white">Скидка</Th>
                  <Th color="white">Итого</Th>
                </Tr>
              </Thead>
              <Tbody>
                {userStore.cart.map((item, idx) => {
                  const discountedPrice = item.price * (1 - item.discount / 100);
                  return (
                    <Tr key={idx} _hover={{ bg: "rgba(255,255,255,0.05)" }}>
                      <Td color="white">
                        <HStack spacing={3}>
                          <Image
                            src={`http://localhost:8013/${item.picture_url}`}
                            boxSize="50px"
                            objectFit="cover"
                            borderRadius="md"
                          />
                          <Text>{item.name}</Text>
                        </HStack>
                      </Td>
                      <Td color="gray.300">{item.genre}</Td>
                      <Td color="white">{item.price} ₽</Td>
                      <Td color="green.300">{item.discount}%</Td>
                      <Td color="teal.300">{discountedPrice.toFixed(2)} ₽</Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>

            <Divider my={6} borderColor="gray.600" />

            {userStore.user_info?.address && (
            <Box bg="rgba(26,32,40,1)" p={4} borderRadius="lg" mb={6}>
                <Text color="gray.400" fontSize="sm">Адрес доставки:</Text>
                <Text color="white">{userStore.user_info?.address}</Text>
            </Box>
            )}
            <VStack align="flex-end" spacing={3}>
              <HStack justify="space-between" width="300px">
                <Text color="gray.400">Сумма без скидок:</Text>
                <Text color="white">{sumCart} ₽</Text>
              </HStack>
              <HStack justify="space-between" width="300px">
                <Text color="gray.400">Сумма со скидками:</Text>
                <Text color="white">{sumCartDiscount.toFixed(2)} ₽</Text>
              </HStack>
              {isNewUser && (
                <HStack justify="space-between" width="300px">
                  <Text color="gray.400">Скидка новому покупателю (5%):</Text>
                  <Text color="green.300">-{(sumCartDiscount * 0.05).toFixed(2)} ₽</Text>
                </HStack>
              )}
              <Divider width="300px" borderColor="gray.600" />
              <HStack justify="space-between" width="300px">
                <Text color="teal.300" fontWeight="bold" fontSize="lg">Итого к оплате:</Text>
                <Text color="teal.300" fontWeight="bold" fontSize="lg">{finalPrice.toFixed(2)} ₽</Text>
              </HStack>
              <HStack justify="space-between" width="300px">
                <Text color="gray.400">Ваш баланс:</Text>
                <Text color={userStore.user_info?.balance >= finalPrice ? "green.300" : "red.300"}>
                  {userStore.user_info?.balance || 0} ₽
                </Text>
              </HStack>
            </VStack>

            <HStack spacing={4} mt={8} justify="flex-end">
              <ModalIncreaseBalance />
              <Button
                onClick={() => navigate("/")}
                variant="outline"
                colorScheme="gray"
              >
                Продолжить покупки
              </Button>
              <Button
                onClick={handleBuy}
                isLoading={isProcessing}
                colorScheme="teal"
                size="lg"
                isDisabled={userStore.user_info?.balance < finalPrice}
              >
                Оплатить
              </Button>
            </HStack>

            {userStore.user_info?.balance < finalPrice && (
              <Text color="red.400" mt={4} textAlign="right">
                Недостаточно средств. Пополните баланс.
              </Text>
            )}
          </>
        )}
      </Box>
      <Footer />
    </VStack>
  );
});

export default BuyPage;
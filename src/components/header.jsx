import { HStack, Text, Button, Image, Badge, Box, IconButton } from "@chakra-ui/react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { useStores } from "../store/store_context";
import logo from "../images/logo.svg";
import Cart from "./cart";
import { FiShoppingCart, FiUser, FiSearch, FiHome } from "react-icons/fi";

const Header = observer(() => {
  const { userStore, pageStore } = useStores();
  const navigate = useNavigate();

  const cartItemsCount = userStore.cart?.length || 0;

  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      w="100%"
      h="70px"
      zIndex={1000}
      bg="rgba(10,10,16,0.8)"
      backdropFilter="blur(12px)"
      borderBottom="1px solid rgba(255,255,255,0.05)"
    >
      <HStack h="100%" px={8} justify="space-between" maxW="1400px" mx="auto">
        <RouterLink to="/">
          <HStack spacing={2}>
            <Text
              fontSize="xl"
              fontWeight="bold"
              bgGradient="linear(135deg, #0284c7, #d946ef)"
              bgClip="text"
              display={{ base: "none", md: "block" }}
            >
              TechStore
            </Text>
          </HStack>
        </RouterLink>

        <HStack spacing={2}>
          <IconButton
            icon={<FiHome />}
            variant="ghost"
            color="white"
            aria-label="Главная"
            onClick={() => navigate("/")}
          />
          <IconButton
            icon={<FiSearch />}
            variant="ghost"
            color="white"
            aria-label="Поиск"
            onClick={() => navigate("/search?q=")}
          />
          
          {userStore.user_info?.is_seller && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate("/admin")}
            >
              Панель продавца
            </Button>
          )}

          <Box position="relative">
            <IconButton
              icon={<FiShoppingCart />}
              variant="ghost"
              color="white"
              aria-label="Корзина"
              onClick={() => pageStore.updateOpenCart(!pageStore.is_open_cart)}
            />
            {cartItemsCount > 0 && (
              <Badge
                position="absolute"
                top="-5px"
                right="-5px"
                bg="accent.500"
                color="white"
                borderRadius="full"
                px={1.5}
                fontSize="10px"
              >
                {cartItemsCount}
              </Badge>
            )}
          </Box>

          {!userStore.auth_token ? (
            <Button variant="primary" size="sm" onClick={() => navigate("/auth")}>
              Войти
            </Button>
          ) : (
            <HStack spacing={3}>
              <Box textAlign="right">
                <Text color="white" fontSize="xs" opacity={0.7}>
                  Баланс
                </Text>
                <Text color="brand.300" fontWeight="bold" fontSize="sm">
                  {userStore.user_info?.balance || 0} ₽
                </Text>
              </Box>
              <IconButton
                icon={<FiUser />}
                variant="secondary"
                aria-label="Профиль"
                onClick={() => navigate("/profile")}
              />
              <Button
                size="sm"
                variant="ghost"
                color="whiteAlpha.700"
                onClick={() => {
                  userStore.logout();
                  navigate("/");
                }}
              >
                Выйти
              </Button>
            </HStack>
          )}
        </HStack>
      </HStack>
      <Cart />
    </Box>
  );
});

export default Header;
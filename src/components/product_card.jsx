import { Box, Image, Text, HStack, Badge, IconButton, VStack } from "@chakra-ui/react";
import { FiShoppingCart, FiCheck, FiDownload } from "react-icons/fi";
import { observer } from "mobx-react-lite";
import { useStores } from "../store/store_context";

const ProductCard = observer(({ obj = {} }) => {
  const { userStore } = useStores();
  const isInCart = userStore.cart.some((item) => item?.id == obj?.id);
  const isBought = userStore.boughts?.some((item) => item?.id == obj?.id);

  const discountedPrice = obj.price * (1 - obj.discount / 100);

  return (
    <Box
      position="relative"
      bg="dark.200"
      borderRadius="2xl"
      overflow="hidden"
      transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      _hover={{
        transform: "translateY(-8px)",
        boxShadow: "0 20px 40px -12px rgba(0,0,0,0.5)",
        "& .product-image": {
          transform: "scale(1.05)",
        },
      }}
      cursor="pointer"
      onClick={() => window.location.href = `/#/product/${obj.id}`}
    >
      {obj.discount > 0 && (
        <Badge
          position="absolute"
          top={3}
          right={3}
          bg="accent.500"
          color="white"
          borderRadius="full"
          px={2}
          zIndex={1}
        >
          -{obj.discount}%
        </Badge>
      )}

      <Box overflow="hidden">
        <Image
          className="product-image"
          src={`http://localhost:8013/${obj.picture_url}`}
          alt={obj.name}
          h="200px"
          w="100%"
          objectFit="cover"
          transition="transform 0.5s ease"
        />
      </Box>

      <VStack p={4} align="start" spacing={2}>
        <Text color="white" fontWeight="bold" fontSize="lg" noOfLines={1}>
          {obj.name}
        </Text>
        
        <Badge bg="brand.500/20" color="brand.300" borderRadius="full" px={2}>
          {obj.genre?.split(",")[0]}
        </Badge>

        <HStack justify="space-between" w="100%" mt={2}>
          <VStack align="start" spacing={0}>
            {obj.discount > 0 && (
              <Text color="gray.400" fontSize="sm" textDecoration="line-through">
                {obj.price} ₽
              </Text>
            )}
            <Text color="white" fontWeight="bold" fontSize="xl">
              {Math.floor(discountedPrice)} ₽
            </Text>
          </VStack>

          <IconButton
            icon={isBought ? <FiDownload /> : isInCart ? <FiCheck /> : <FiShoppingCart />}
            colorScheme={isBought ? "green" : isInCart ? "brand" : "gray"}
            variant="solid"
            aria-label="В корзину"
            borderRadius="full"
            onClick={(e) => {
              e.stopPropagation();
            }}
          />
        </HStack>
      </VStack>
    </Box>
  );
});

export default ProductCard;
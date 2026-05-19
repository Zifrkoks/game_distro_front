import { VStack, HStack, Text, Image, Link, Button } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const NewReleasesWidget = ({ products }) => {
  // Сортируем по дате выхода (новые сверху) и берём топ-5
  const latest = products
    ?.filter(p => p.date)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5) || [];

  return (
    <VStack align="stretch" bg="rgba(26, 32, 40, 1)" p={4} borderRadius="xl" spacing={3}>
      <Text fontSize="xl" fontWeight="bold" color="white">🔥 Новинки</Text>
      {latest.map((product) => (
        <HStack key={product.id} spacing={3}>
          <Image src={`http://localhost:8013/${product.picture_url}`} boxSize="50px" borderRadius="md" objectFit="cover" />
          <VStack align="start" spacing={0} flex="1">
            <Link as={RouterLink} to={`/product/${product.id}`} fontWeight="semibold" color="white">
              {product.name}
            </Link>
            <Text fontSize="sm" color="gray.400">{product.category}</Text>
            <Text fontSize="sm" color="gray.400">Дата: {new Date(product.date).toLocaleDateString()}</Text>
          </VStack>
          <Button size="sm" variant="outline" colorScheme="teal">❤️ В избранное</Button>
        </HStack>
      ))}
      <Link as={RouterLink} to="/new-releases" color="teal.300" fontSize="sm">Все новинки →</Link>
    </VStack>
  );
};

export default NewReleasesWidget;
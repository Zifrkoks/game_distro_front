import { VStack, HStack, Text, Image, Link, Button } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const ReleaseCalendarWidget = ({ products }) => {
  const today = new Date();
  const upcoming = products
    ?.filter(p => new Date(p.date) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5) || [];

  return (
    <VStack align="stretch" bg="rgba(26, 32, 40, 1)" p={4} borderRadius="xl" spacing={3}>
      <Text fontSize="xl" fontWeight="bold" color="white">📅 Календарь релизов</Text>
      {upcoming.map((product) => (
        <HStack key={product.id} spacing={3}>
          <Image src={`http://localhost:8013/${product.picture_url}`} boxSize="50px" borderRadius="md" objectFit="cover" />
          <VStack align="start" spacing={0} flex="1">
            <Link as={RouterLink} to={`/product/${product.id}`} fontWeight="semibold" color="white">
              {product.name}
            </Link>
            <Text fontSize="sm" color="gray.400">Релиз: {new Date(product.date).toLocaleDateString()}</Text>
          </VStack>
          <Button size="sm" variant="outline" colorScheme="teal">❤️ В избранное</Button>
        </HStack>
      ))}
      <Link as={RouterLink} to="/upcoming" color="teal.300" fontSize="sm">Все релизы →</Link>
    </VStack>
  );
};

export default ReleaseCalendarWidget;
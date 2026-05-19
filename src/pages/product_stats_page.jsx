// src/components/ProductStatsPage.jsx
import React, { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import {
  Box,
  Heading,
  Stat,
  StatLabel,
  StatNumber,
  StatGroup,
  Input,
  Flex,
  Text,
  Spinner,
  Alert,
  AlertIcon,
  SimpleGrid,
  Select,
  FormControl,
  FormErrorMessage,
  useColorModeValue,
} from '@chakra-ui/react';
import { parseISO, format } from 'date-fns';
import { useStores } from '../store/store_context';
import AuthForm from '../components/forms/admin_login_form';
import Footer from "../components/footer";

const ProductStatsPage = observer(() => {
  const { adminStore } = useStores();
  const [startDate, setStartDate] = useState('2025-01-01');
  const [endDate, setEndDate] = useState('2025-05-07');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortField, setSortField] = useState('date_buy');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
  if (!adminStore.auth_token) return;
  adminStore.fetchSales(startDate, endDate);
  const interval = setInterval(() => {
    adminStore.fetchSales(startDate, endDate);
  }, 30000);
  return () => clearInterval(interval);
}, [startDate, endDate, adminStore.auth_token, adminStore]);

  if (!adminStore.auth_token) {
    return <AuthForm />;
  }

  const filteredSales = adminStore.sales
    .filter((sale) => {
      const price = sale.price;
      const min = minPrice ? parseFloat(minPrice) : -Infinity;
      const max = maxPrice ? parseFloat(maxPrice) : Infinity;
      return price >= min && price <= max;
    })
    .sort((a, b) => {
      const direction = sortOrder === 'asc' ? 1 : -1;
      const field = sortField;

      const getValue = (obj) => {
        if (field === 'date_buy') return parseISO(obj.date_buy);
        return obj[field];
      };

      const aVal = getValue(a);
      const bVal = getValue(b);

      if (aVal < bVal) return -1 * direction;
      if (aVal > bVal) return 1 * direction;
      return 0;
    });

  const totalSales = filteredSales.reduce((sum, sale) => sum + sale.price, 0);
  const totalCommission = filteredSales.reduce((sum, sale) => sum + sale.commission, 0);
  const totalProducts = filteredSales.length;

  // 🌗 Цвета, адаптируемые к теме
  const pageBg = useColorModeValue("rgb(18, 18, 18)", "gray.900");
  const cardBg = useColorModeValue('rgb(26, 32, 40)', 'gray.700');
  const textColor = useColorModeValue('rgb(248, 250, 252)', 'Black.900');
  const isDateInvalid = new Date(startDate) > new Date(endDate);

  return (
    <Box p={6} bg={pageBg} minH="100vh">
      <Heading mb={4} color={textColor}>
        Статистика продаж товаров
      </Heading>

      <Flex gap={4} mb={6} flexWrap="wrap">

        <FormControl isInvalid={isDateInvalid}>
          <Text color={textColor}>С даты:</Text>
          <Input
            textColor={textColor}
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </FormControl>

        <FormControl isInvalid={isDateInvalid}>
          <Text color={textColor}>По дату:</Text>
          <Input
            textColor={textColor}
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
          {isDateInvalid && (
            <FormErrorMessage>Дата "от" не может быть позже даты "до".</FormErrorMessage>
          )}
        </FormControl>
        <Box>
          <Text color={textColor}>Мин. цена:</Text>
          <Input
            textColor={textColor}
            type="number"
            placeholder="От"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </Box>
        <Box>
          <Text color={textColor}>Макс. цена:</Text>
          <Input
            textColor={textColor}
            type="number"
            placeholder="До"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </Box>
        <Box>
          <Text color={textColor}>Поле сортировки:</Text>
          <Select
            color={useColorModeValue('gray.800', 'whiteAlpha.900')}
            bg={useColorModeValue('white', 'gray.700')}
            value={sortField}
            onChange={(e) => setSortField(e.target.value)}
          >
            <option value="date_buy">Дата покупки</option>
            <option value="price">Цена</option>
            <option value="commission">Комиссия</option>
            <option value="id">ID транзакции</option>
          </Select>
        </Box>
        <Box>
          <Text color={textColor}>Направление:</Text>
          <Select
            color={useColorModeValue('gray.800', 'whiteAlpha.900')}
            bg={useColorModeValue('white', 'gray.700')}
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="desc">По убыванию</option>
            <option value="asc">По возрастанию</option>
          </Select>
        </Box>
      </Flex>

      {adminStore.loading ? (
        <Spinner size="xl" />
      ) : adminStore.error ? (
        <Alert status="error">
          <AlertIcon />
          {adminStore.error}
        </Alert>
      ) : (
        <>
          <StatGroup>
            <Stat>
              <StatLabel color={textColor}>Общая сумма продаж</StatLabel>
              <StatNumber color={textColor}>₽{totalSales.toFixed(2)}</StatNumber>
            </Stat>
            <Stat>
              <StatLabel color={textColor}>Полученная комиссия</StatLabel>
              <StatNumber color={textColor}>₽{totalCommission.toFixed(2)}</StatNumber>
            </Stat>
            <Stat>
              <StatLabel color={textColor}>Количество продаж</StatLabel>
              <StatNumber color={textColor}>{totalProducts}</StatNumber>
            </Stat>
          </StatGroup>

          <Heading size="md" mt={6} mb={4} color={textColor}>
            Список продаж:
          </Heading>

          <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
            {filteredSales.map((sale) => (
              <Box
                key={sale.id}
                p={4}
                borderWidth="1px"
                borderRadius="md"
                bg={cardBg}
              >
                <Text color={textColor}>
                  <strong>Product ID:</strong> {sale.product_id}
                </Text>
                <Text color={textColor}>
                  Дата покупки: {format(parseISO(sale.date_buy), 'dd.MM.yyyy HH:mm')}
                </Text>
                <Text color={textColor}>
                  Цена: ₽{sale.price} | Комиссия: ₽{sale.commission}
                </Text>
                <Text color={textColor}>User ID: {sale.user_id}</Text>
              </Box>
            ))}
          </SimpleGrid>
        </>
      )}
      <Footer/>
    </Box>
  );
});

export default ProductStatsPage;

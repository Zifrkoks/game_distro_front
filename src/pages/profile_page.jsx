import {
  VStack,
  HStack,
  Text,
  Button,
  Input,
  FormControl,
  FormLabel,
  FormErrorMessage,
  Box,
  Heading,
  Divider,
  useToast,
  Avatar,
  Grid,
  GridItem,
} from "@chakra-ui/react";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useStores } from "../store/store_context";
import Header from "../components/header";
import Footer from "../components/footer";
import { useNavigate } from "react-router-dom";
import ModalDeleteAccount from "../components/modal_delete_account";
import ModalIncreaseBalance from "../components/modal_increase_balance";

const ProfilePage = observer(() => {
  const { userStore } = useStores();
  const navigate = useNavigate();
  const toast = useToast();
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!userStore.auth_token) {
      navigate("/auth");
    }
  }, [userStore.auth_token]);

  const handleUpdateProfile = async (values) => {
    const success = await userStore.addFieldsMe(
      values.firstname,
      values.lastname,
      values.email,
      values.address,
      values.phone_number
    );
    if (success) {
      toast({
        title: "Успех",
        description: "Данные обновлены",
        status: "success",
        duration: 3000,
      });
      setIsEditing(false);
    } else {
      toast({
        title: "Ошибка",
        description: "Не удалось обновить данные",
        status: "error",
        duration: 3000,
      });
    }
  };

  const validationSchema = Yup.object({
    firstname: Yup.string().min(2, "Минимум 2 символа"),
    lastname: Yup.string().min(2, "Минимум 2 символа"),
    email: Yup.string().email("Неверный формат email"),
    address: Yup.string().min(5, "Введите полный адрес"),
    phone_number: Yup.string()
      .matches(/^[\d\s+()-]+$/, "Неверный формат телефона")
      .min(10, "Минимум 10 цифр"),
  });

  if (!userStore.user_info) {
    return null;
  }

  return (
    <VStack width="100%" minHeight="100vh" bg="rgba(18,18,18,1)" spacing={0}>
      <Header />
      
      <Box width="100%" maxW="1000px" mt="80px" px={4} pb={8}>
        <Heading color="white" mb={6}>Личный кабинет</Heading>

        <Grid templateColumns={{ base: "1fr", md: "300px 1fr" }} gap={8}>
          {/* Левая колонка - информация о пользователе */}
          <Box
            bg="rgba(26,32,40,1)"
            borderRadius="xl"
            p={6}
            h="fit-content"
            border="1px solid rgba(56,72,87,1)"
          >
            <VStack spacing={4}>
              <Avatar
                size="2xl"
                name={userStore.user_info?.username}
                bg="teal.500"
              />
              <Text color="white" fontSize="xl" fontWeight="bold">
                @{userStore.user_info?.username}
              </Text>
              <Divider borderColor="gray.600" />
              
              <VStack spacing={2} width="100%">
                <HStack justify="space-between" width="100%">
                  <Text color="gray.400">Баланс:</Text>
                  <Text color="teal.300" fontWeight="bold">
                    {userStore.user_info?.balance || 0} ₽
                  </Text>
                </HStack>
                <ModalIncreaseBalance />
              </VStack>

              <Divider borderColor="gray.600" />

              <Button
                width="100%"
                variant="outline"
                colorScheme="teal"
                onClick={() => navigate("/purchase_history")}
              >
                История покупок
              </Button>
              
              <ModalDeleteAccount />
            </VStack>
          </Box>

          {/* Правая колонка - форма редактирования */}
          <Box
            bg="rgba(26,32,40,1)"
            borderRadius="xl"
            p={6}
            border="1px solid rgba(56,72,87,1)"
          >
            <HStack justify="space-between" mb={6}>
              <Heading size="md" color="white">Данные доставки</Heading>
              {!isEditing && (
                <Button size="sm" colorScheme="teal" onClick={() => setIsEditing(true)}>
                  Редактировать
                </Button>
              )}
            </HStack>

            {isEditing ? (
              <Formik
                initialValues={{
                  firstname: userStore.user_info?.firstname || "",
                  lastname: userStore.user_info?.lastname || "",
                  email: userStore.user_info?.email || "",
                  address: userStore.user_info?.address || "",
                  phone_number: userStore.user_info?.number || "",
                }}
                validationSchema={validationSchema}
                onSubmit={handleUpdateProfile}
              >
                {({ errors, touched, isSubmitting }) => (
                  <Form>
                    <VStack spacing={4}>
                      <Grid templateColumns="1fr 1fr" gap={4} width="100%">
                        <FormControl isInvalid={errors.firstname && touched.firstname}>
                          <FormLabel color="gray.300">Имя</FormLabel>
                          <Field
                            as={Input}
                            name="firstname"
                            bg="rgba(14,18,22,1)"
                            border="1px solid rgba(56,72,87,1)"
                            color="white"
                            _placeholder={{ color: "gray.500" }}
                          />
                          <FormErrorMessage>{errors.firstname}</FormErrorMessage>
                        </FormControl>

                        <FormControl isInvalid={errors.lastname && touched.lastname}>
                          <FormLabel color="gray.300">Фамилия</FormLabel>
                          <Field
                            as={Input}
                            name="lastname"
                            bg="rgba(14,18,22,1)"
                            border="1px solid rgba(56,72,87,1)"
                            color="white"
                          />
                          <FormErrorMessage>{errors.lastname}</FormErrorMessage>
                        </FormControl>
                      </Grid>

                      <FormControl isInvalid={errors.email && touched.email}>
                        <FormLabel color="gray.300">Email</FormLabel>
                        <Field
                          as={Input}
                          name="email"
                          type="email"
                          bg="rgba(14,18,22,1)"
                          border="1px solid rgba(56,72,87,1)"
                          color="white"
                        />
                        <FormErrorMessage>{errors.email}</FormErrorMessage>
                      </FormControl>

                      <FormControl isInvalid={errors.phone_number && touched.phone_number}>
                        <FormLabel color="gray.300">Телефон</FormLabel>
                        <Field
                          as={Input}
                          name="phone_number"
                          placeholder="+7 (XXX) XXX-XX-XX"
                          bg="rgba(14,18,22,1)"
                          border="1px solid rgba(56,72,87,1)"
                          color="white"
                        />
                        <FormErrorMessage>{errors.phone_number}</FormErrorMessage>
                      </FormControl>

                      <FormControl isInvalid={errors.address && touched.address}>
                        <FormLabel color="gray.300">Адрес доставки</FormLabel>
                        <Field
                          as={Input}
                          name="address"
                          placeholder="Город, улица, дом, квартира"
                          bg="rgba(14,18,22,1)"
                          border="1px solid rgba(56,72,87,1)"
                          color="white"
                        />
                        <FormErrorMessage>{errors.address}</FormErrorMessage>
                      </FormControl>

                      <HStack spacing={4} width="100%" justify="flex-end" mt={4}>
                        <Button onClick={() => setIsEditing(false)} variant="ghost" colorScheme="gray">
                          Отмена
                        </Button>
                        <Button type="submit" colorScheme="teal" isLoading={isSubmitting}>
                          Сохранить
                        </Button>
                      </HStack>
                    </VStack>
                  </Form>
                )}
              </Formik>
            ) : (
              <VStack spacing={4} align="flex-start">
                <Grid templateColumns="100px 1fr" gap={3} width="100%">
                  <Text color="gray.400">Имя:</Text>
                  <Text color="white">{userStore.user_info?.firstname || "—"}</Text>
                  
                  <Text color="gray.400">Фамилия:</Text>
                  <Text color="white">{userStore.user_info?.lastname || "—"}</Text>
                  
                  <Text color="gray.400">Email:</Text>
                  <Text color="white">{userStore.user_info?.email || "—"}</Text>
                  
                  <Text color="gray.400">Телефон:</Text>
                  <Text color="white">{userStore.user_info?.number || "—"}</Text>
                  
                  <Text color="gray.400">Адрес доставки:</Text>
                  <Text color="white">{userStore.user_info?.address || "—"}</Text>
                </Grid>
              </VStack>
            )}
          </Box>
        </Grid>
      </Box>
      <Footer />
    </VStack>
  );
});

export default ProfilePage;
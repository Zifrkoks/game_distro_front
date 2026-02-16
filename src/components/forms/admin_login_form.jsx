import {
  Button,
  FormControl,
  FormErrorMessage,
  Input,
  Text,
  VStack,
  Fade,
  Box,
  useToast,
  Flex,
  useColorModeValue,
} from "@chakra-ui/react";
import { Form, Formik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { observer } from "mobx-react-lite";

import useWindowDimensions from "../windowDimensions";
import { useStores } from "../../store/store_context";

const AuthForm = observer(() => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const toast = useToast();
  const { adminStore } = useStores();

  const login = async (login, password) => {
    return await adminStore.login(login, password);
  };

  const handleLogin = async (values, { setSubmitting }) => {
    setIsSubmitting(true);
    const ok = await login(values?.login, values?.password);
    if (ok) {
      toast({
        title: "Успешный вход",
        description: "Вы успешно вошли в систему",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
      setIsSubmitting(false);
      setSubmitting(false);
      navigate("/admin");
    } else {
      toast({
        title: "Ошибка входа",
        description: "Неверный логин или пароль",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  // 🎨 Цвета, зависящие от темы
  const bgColor = useColorModeValue("rgb(18, 18, 18)", "gray.900");
  const boxBg = useColorModeValue("rgb(14, 18, 22)", "gray.800");
  const textColor = useColorModeValue("rgba(248, 250, 252, 1)", "whiteAlpha.900");

  return (
    <Flex minH="100vh" align="center" justify="center" bg={bgColor} px={4}>
      <Fade in={true} unmountOnExit>
        <Box
          bg={boxBg}
          p={8}
          borderRadius="xl"
          boxShadow="xl"
          maxW="md"
          w="100%"
          border={"1px solid rgba(56, 72, 87, 1)"}
        >
          <Text
            mb={6}
            fontSize="2xl"
            fontWeight="bold"
            textAlign="center"
            color={textColor}
          >
            Авторизация администратора
          </Text>
          <Formik 
            initialValues={{
              login: "",
              password: "",
            }}
            validationSchema={Yup.object({
              login: Yup.string().required("Обязательное поле"),
              password: Yup.string().required("Обязательное поле"),
            })}
            onSubmit={handleLogin}
          >
            {({ errors, touched, handleChange, handleBlur }) => (
              <Form 
              >
                <VStack  spacing={4}
                >
                  <FormControl isInvalid={errors.login && touched.login}>
                    <Input
                      placeholder="Логин"
                      name="login"
                      textColor={textColor}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    <FormErrorMessage>{errors.login}</FormErrorMessage>
                  </FormControl>
                  <FormControl isInvalid={errors.password && touched.password}>
                    <Input
                      textColor={textColor}
                      placeholder="Пароль"
                      name="password"
                      type="password"
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    <FormErrorMessage>{errors.password}</FormErrorMessage>
                  </FormControl>
                  <Button
                    type="submit"
                    colorScheme="teal"
                    isFullWidth
                    isLoading={isSubmitting}
                    loadingText="Вход..."
                  >
                    Войти
                  </Button>
                </VStack>
              </Form>
            )}
          </Formik>
        </Box>
      </Fade>
    </Flex>
  );
});

export default AuthForm;

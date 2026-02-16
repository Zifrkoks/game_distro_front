import {
  Button,
  FormControl,
  FormErrorMessage,
  HStack,
  Input,
  Modal,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  Text,
  useDisclosure,
  useToast,
  VStack,
} from "@chakra-ui/react";
import {Field, Form, Formik } from "formik";
import { observer } from "mobx-react-lite";
import * as Yup from "yup";
import { useStores } from "../store/store_context";
import { useNavigate } from "react-router-dom";

const ModalIncreaseBalance = observer(() => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { userStore } = useStores();
  const toast = useToast();
  const navigate = useNavigate();

  const increaseBalance = async (values) => {
    return await userStore.increaseBalance(values);
  };
  const add_card = async (card_number, cvv, date_end) => {
    return await userStore.addCard(card_number, cvv, date_end);
  };
  const handleIncreaseBalance = async (values) => {
    const ok_add_card = await add_card(values?.cardNumber,values?.cvvCode, values?.dateEnd);
    const ok_increase = await increaseBalance(values);
    if (ok_increase && ok_add_card) {
      toast({
        title: "Успех",
        description: "Баланс пополнен",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
      onClose();
    } else {
      toast({
        title: "Ошибка",
        description: "Ошибка при пополнении баланса",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    }
  };
  const formatDateInput = (value) => {
      let formattedValue = value.replace(/\D/g, ""); // Удаляем все нецифровые символы

      if (formattedValue.length > 2) {
        formattedValue =
          formattedValue.slice(0, 2) + "/" + formattedValue.slice(2, 4);
      } else if (formattedValue.length === 2) {
        formattedValue += "/";
      }
      return formattedValue;
    };
  return (
    <>
      <Text
        color={"white"}
        textDecoration={"underline"}
        cursor={"pointer"}
        onClick={onOpen}
        width={"max-content"}
      >
        Пополнить баланс
      </Text>
      <Modal
        blockScrollOnMount
        isOpen={isOpen}
        onClose={onClose}
        size={"2xl"}
        isCentered
        scrollBehavior={"inside"}
      >
        <ModalOverlay bg={"rgba(0,0,0,0.7)"} />
        <ModalContent
          padding={"20px"}
          borderRadius={"8px"}
          bg={"rgba(14, 18, 22, 1)"}
          border={"1px solid rgba(56, 72, 87, 1)"}
        >
          <ModalCloseButton color={"white"} />
          <Formik
            initialValues={{
              balance: "0",
              cardNumber: "",
              dateEnd: "",
              cvvCode: "",
            }}
            validationSchema={Yup.object({
                balance: Yup.string("Обязательное поле")
                .min(2, "Поле должно содержать минумум 2 символа")
                .matches(/^\d+$/, "Допускаются только цифры"),
                cardNumber: Yup.string()
                .required("Обязательное поле")
                .length(12, "Поле должно содержать минимум 12 символов"),
                dateEnd: Yup.string()
                .required("required")
                .matches(
                  /^(0[1-9]|1[0-2])\/\d{2}$/, // Проверка формата MM/YY
                  "MM/YY"
                ),
                cvvCode: Yup.string()
                .required("required")
                .min(3, "min 3")
                .max(3, "max 3"), 
            })}
            onSubmit={handleIncreaseBalance}
          >
            {({ errors, touched, handleChange, handleBlur }) => (
              <Form>
                <VStack gap={0}>
                  <Text
                  color={"rgba(248, 250, 252, 1)"}
                  fontWeight={"400"}
                  fontSize={"14px"}
                  >
                    Номер карты
                  </Text>
                  <FormControl
                    isInvalid={errors.cardNumber && touched.cardNumber}
                  >
                    <Input
                      fontFamily={"Inter"}
                      placeholder="Номер карты"
                      name="cardNumber"
                      id="cardNumber"
                      height={"40px"}
                      background={"rgba(14, 18, 22, 1)"}
                      border={"1px solid rgba(56, 72, 87, 1)"}
                      borderRadius={"8px"}
                      color={"rgba(248, 250, 252, 1)"}
                      _placeholder={{
                        color: "rgba(148, 163, 184, 1)",
                      }}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    <FormErrorMessage margin={"2px"} fontSize={"12px"}>
                      {errors.cardNumber}
                    </FormErrorMessage>
                  </FormControl>
                  <HStack justify={"space-between"}>
                    <VStack align={"flex-start"} gap={"4px"}>
                      <Text
                        color={"rgba(248, 250, 252, 1)"}
                        fontWeight={"400"}
                        fontSize={"14px"}
                      >
                        Срок годности
                      </Text>
                      <Field name="dateEnd">
                        {({ field, form }) => (
                          <FormControl
                            position={"relative"}
                            isInvalid={errors.dateEnd && touched.dateEnd}
                          >
                            <Input
                              {...field}
                              fontFamily={"Inter"}
                              placeholder="MM/YY"
                              name="dateEnd"
                              id="dateEnd"
                              height={"40px"}
                              background={"rgba(14, 18, 22, 1)"}
                              border={"1px solid rgba(56, 72, 87, 1)"}
                              borderRadius={"8px"}
                              color={"rgba(248, 250, 252, 1)"}
                              _placeholder={{
                                color: "rgba(148, 163, 184, 1)",
                              }}
                              onChange={(e) => {
                                const formattedValue = formatDateInput(
                                  e.target.value
                                );
                                form.setFieldValue(
                                  "dateEnd",
                                  formattedValue
                                );
                              }}
                              onBlur={handleBlur}
                            />
                            <FormErrorMessage
                              position={"absolute"}
                              margin={"2px"}
                              fontSize={"12px"}
                            >
                              {errors.dateEnd}
                            </FormErrorMessage>
                          </FormControl>
                        )}
                      </Field>
                    </VStack>
                    <VStack align={"flex-start"} gap={"4px"}>
                      <Text
                        color={"rgba(248, 250, 252, 1)"}
                        fontWeight={"400"}
                        fontSize={"14px"}
                      >
                        CVV
                      </Text>
                      <FormControl
                        position={"relative"}
                        isInvalid={errors.cvvCode && touched.cvvCode}
                      >
                        <Input
                          fontFamily={"Inter"}
                          placeholder="CVV"
                          name="cvvCode"
                          id="cvvCode"
                          height={"40px"}
                          background={"rgba(14, 18, 22, 1)"}
                          border={"1px solid rgba(56, 72, 87, 1)"}
                          borderRadius={"8px"}
                          color={"rgba(248, 250, 252, 1)"}
                          _placeholder={{
                            color: "rgba(148, 163, 184, 1)",
                          }}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />
                        <FormErrorMessage
                          position={"absolute"}
                          margin={"2px"}
                          fontSize={"12px"}
                        >
                          {errors.cvvCode}
                        </FormErrorMessage>
                      </FormControl>
                    </VStack>
                  </HStack>
                  <Text
                    color={"rgba(248, 250, 252, 1)"}
                    fontWeight={"500"}
                    fontSize={"18px"}
                  >
                    Пополнение баланса
                  </Text>

                    <FormControl isInvalid={errors.balance && touched.balance}>
                      <Input
                        fontFamily={"Inter"}
                        placeholder="Введите сумму"
                        name="balance"
                        id="balance"
                        height={"40px"}
                        marginTop={"10px"}
                        background={"rgba(14, 18, 22, 1)"}
                        border={"1px solid rgba(56, 72, 87, 1)"}
                        borderRadius={"8px"}
                        color={"rgba(248, 250, 252, 1)"}
                        _placeholder={{
                          color: "rgba(148, 163, 184, 1)",
                        }}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      <FormErrorMessage margin={"2px"} fontSize={"12px"}>
                        {errors.balance}
                      </FormErrorMessage>
                    </FormControl>
                  <HStack marginTop={"10px"}>
                    <Button
                      bg={"rgba(26, 32, 40, 1)"}
                      border={"1px solid rgba(56, 72, 87, 1)"}
                      _hover={{
                        bg: "rgba(0, 84, 87, 1)",
                      }}
                      onClick={onClose}
                    >
                      <Text
                        color={"rgba(248, 250, 252, 1)"}
                        fontSize={"16px"}
                        fontWeight={"500"}
                      >
                        Отменить
                      </Text>
                    </Button>
                    <Button
                      type="submit"
                      bg={"rgba(26, 32, 40, 1)"}
                      border={"1px solid rgba(56, 72, 87, 1)"}
                      _hover={{
                        bg: "rgba(0, 84, 87, 1)",
                      }}
                    >
                      <Text
                        color={"rgba(248, 250, 252, 1)"}
                        fontSize={"16px"}
                        fontWeight={"500"}
                      >
                        Пополнить
                      </Text>
                    </Button>
                  </HStack>
                </VStack>
              </Form>
            )}
          </Formik>
        </ModalContent>
      </Modal>
    </>
  );
});

export default ModalIncreaseBalance;

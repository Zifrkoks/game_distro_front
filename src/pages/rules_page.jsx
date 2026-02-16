import { Text, VStack, Stack } from "@chakra-ui/react";
import { observer } from 'mobx-react-lite';
import Header from "../components/header";
import Footer from "../components/footer";

const RulesPage = observer(() => {

    return (
        <VStack
            width={"100%"}
            minHeight={"100vh"}
            background={"rgba(18, 18, 18, 1)"}
            margin={0}
            padding={0}
            spacing={4}
        >
            <Header />
            <Stack margin={"auto"} spacing={4} padding={6} maxW="800px">
                <Text color={"white"} fontSize={"18px"} fontWeight={"bold"}>
                    Правила использования платформы по продаже игр
                </Text>

                <Text color={"white"} fontSize={"14px"} fontWeight={"500"}>
                    1. <strong>Регистрация и аккаунт</strong><br />
                    - Для размещения игр на платформе необходимо пройти регистрацию и создать аккаунт.<br />
                    - Пользователь обязуется предоставлять достоверную информацию при регистрации.
                </Text>

                <Text color={"white"} fontSize={"14px"} fontWeight={"500"}>
                    2. <strong>Размещение контента</strong><br />
                    - Продавец имеет право размещать только оригинальный контент, на который он обладает всеми необходимыми правами.<br />
                    - Запрещено размещать игры, нарушающие авторские права, содержащие вредоносное ПО или нарушающие законодательство.
                </Text>

                <Text color={"white"} fontSize={"14px"} fontWeight={"500"}>
                    3. <strong>Комиссия с продаж</strong><br />
                    - С каждой совершённой продажи удерживается комиссия в размере <strong>5%</strong> от стоимости товара.<br />
                    - Оставшаяся сумма перечисляется продавцу в установленные сроки.
                </Text>

                <Text color={"white"} fontSize={"14px"} fontWeight={"500"}>
                    4. <strong>Выплаты</strong><br />
                    - Выплаты продавцам осуществляются на указанные реквизиты не реже одного раза в месяц.<br />
                    - Платформа оставляет за собой право приостанавливать выплаты в случае спора или подозрения на мошенничество.
                </Text>

                <Text color={"white"} fontSize={"14px"} fontWeight={"500"}>
                    5. <strong>Ответственность</strong><br />
                    - Продавец несёт полную ответственность за качество предоставляемого товара и соблюдение всех правовых норм.<br />
                    - Платформа не несёт ответственности за убытки, вызванные действиями третьих лиц.
                </Text>

                <Text color={"white"} fontSize={"14px"} fontWeight={"500"}>
                    6. <strong>Изменения правил</strong><br />
                    - Платформа имеет право вносить изменения в настоящие правила. Все изменения вступают в силу с момента публикации на сайте.
                </Text>
            </Stack>
            <Footer/>
        </VStack>
    );
});

export default RulesPage;

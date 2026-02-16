import React from "react";
import { Box, Container, Stack, Text, Link, Divider } from "@chakra-ui/react";

const Footer = () => {
  return (
    <Box bg="gray.900" color="gray.500" py={6} mt={10}>
      <Container maxW="100%">
        <Stack spacing={4} align="center">
          <Divider />
          <Stack direction={{ base: "column", md: "row" }} spacing={6} align="center">
            <Link
              href="/public_offer.docx"
              download
              color="blue.500"
              _hover={{ textDecoration: "underline" }}
            >
              Публичная оферта
            </Link>
            <Link
              href="/data_policy.docx"
              download
              color="blue.500"
              _hover={{ textDecoration: "underline" }}
            >
              Политика в отношении персональных данных
            </Link>
          </Stack>
          <Text fontSize="sm" color="gray.500" textAlign="center">
            © {new Date().getFullYear()} Все права защищены.
          </Text>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
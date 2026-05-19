import { Box } from "@chakra-ui/react";

const GlassCard = ({ children, ...props }) => {
  return (
    <Box
      bg="rgba(255,255,255,0.03)"
      backdropFilter="blur(10px)"
      borderRadius="2xl"
      border="1px solid rgba(255,255,255,0.1)"
      transition="all 0.3s ease"
      _hover={{
        borderColor: "brand.500",
        boxShadow: "0 10px 30px -10px rgba(2,132,199,0.2)",
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

export default GlassCard;
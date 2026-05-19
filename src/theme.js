import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  config: {
    initialColorMode: "dark",
    useSystemColorMode: false,
  },
  colors: {
    brand: {
      500: "#0284c7",
    },
    accent: {
      500: "#d946ef",
    },
  },
  styles: {
    global: {
      "html, body": {
        bg: "transparent",
        color: "white",
      },
    },
  },
  components: {
    Heading: {
      baseStyle: {
        bgGradient: "linear(135deg, #ffffff, #0284c7, #d946ef)",
        bgClip: "text",
        fontWeight: "bold",
      },
    },
    Button: {
      variants: {
        primary: {
          bgGradient: "linear(135deg, #0284c7, #d946ef)",
          color: "white",
          _hover: {
            opacity: 0.9,
            transform: "translateY(-2px)",
          },
          transition: "all 0.3s ease",
        },
      },
    },
  },
});

export default theme;
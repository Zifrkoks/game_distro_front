import { Input, Button, HStack } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <HStack>
      <Input
        placeholder="Поиск..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyPress={(e) => e.key === "Enter" && handleSearch()}
        bg="rgba(26, 32, 40, 1)"
        borderColor="rgba(56, 72, 87, 1)"
        color="white"
      />
      <Button onClick={handleSearch}>Найти</Button>
    </HStack>
  );
};

export default SearchBar;
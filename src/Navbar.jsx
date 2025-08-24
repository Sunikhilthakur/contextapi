import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { Box, Flex, Button, Text } from "@chakra-ui/react";

const Navbar = () => {
  const { user, isLoggedIn, login, logout } = useContext(AuthContext);

  return (
    <Flex
      as="nav"
      bg="blue.600"
      color="white"
      p="4"
      justify="space-between"
      align="center"
    >
      <Text fontWeight="bold">MyApp</Text>
      {isLoggedIn ? (
        <Flex align="center" gap="4">
          <Text>Hello, {user.name}</Text>
          <Button size="sm" colorScheme="red" onClick={logout}>
            Logout
          </Button>
        </Flex>
      ) : (
        <Button size="sm" colorScheme="green" onClick={login}>
          Login
        </Button>
      )}
    </Flex>
  );
};

export default Navbar;

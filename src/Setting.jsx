import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { Box, Button, Text } from "@chakra-ui/react";

const Settings = () => {
  const { isLoggedIn, logout } = useContext(AuthContext);

  return (
    <Box mt="6" p="6" borderWidth="1px" borderRadius="md" shadow="sm">
      <Text fontSize="xl" fontWeight="bold">
        Settings
      </Text>
      {isLoggedIn ? (
        <Button mt="4" colorScheme="red" onClick={logout}>
          Logout from Settings
        </Button>
      ) : (
        <Text>You must be logged in to access settings.</Text>
      )}
    </Box>
  );
};

export default Settings;

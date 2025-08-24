import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { Box, Text } from "@chakra-ui/react";

const Profile = () => {
  const { user, isLoggedIn } = useContext(AuthContext);

  return (
    <Box p="6" borderWidth="1px" borderRadius="md" shadow="sm" mt="6">
      {isLoggedIn ? (
        <>
          <Text fontSize="xl" fontWeight="bold">
            Profile Information
          </Text>
          <Text>Name: {user.name}</Text>
          <Text>Email: {user.email}</Text>
        </>
      ) : (
        <Text>Please log in to see your profile.</Text>
      )}
    </Box>
  );
};

export default Profile;
A
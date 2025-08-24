import { ChakraProvider, Container, Heading } from "@chakra-ui/react";
import { AuthProvider } from "./AuthContext";
import Navbar from "./Navbar";
import Profile from "./Profile";
import Settings from "./Settings";

function App() {
  return (
    <ChakraProvider>
      <AuthProvider>
        <Navbar />
        <Container maxW="md" mt="6">
          <Heading mb="4">Dashboard</Heading>
          <Profile />
          <Settings />
        </Container>
      </AuthProvider>
    </ChakraProvider>
  );
}

export default App;

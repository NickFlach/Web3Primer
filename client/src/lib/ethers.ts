import { BrowserProvider } from "ethers";

// Function to check if Ethereum provider exists in window
export function detectEthereumProvider() {
  if (typeof window.ethereum !== "undefined") {
    return window.ethereum;
  }
  return null;
}

// Get the ethers provider
export async function getProvider() {
  const ethereum = detectEthereumProvider();
  
  if (!ethereum) {
    throw new Error("No Ethereum provider found. Please install MetaMask or another Ethereum wallet.");
  }
  
  const provider = new BrowserProvider(ethereum);
  return provider;
}

// Add a type definition for window.ethereum
declare global {
  interface Window {
    ethereum?: any;
  }
}

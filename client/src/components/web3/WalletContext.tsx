import { createContext, useState, useContext, useEffect, ReactNode } from "react";
import { BrowserProvider, JsonRpcSigner } from "ethers";
import { ethers } from "ethers";
import { getProvider } from "@/lib/ethers";

interface Transaction {
  hash: string;
  type: string;
  amount: string;
  status: string;
}

interface WalletContextType {
  address: string | null;
  balance: string | null;
  network: string | null;
  signer: JsonRpcSigner | null;
  provider: BrowserProvider | null;
  transactions: Transaction[];
  connect: () => Promise<void>;
  disconnect: () => void;
  sendTransaction: (
    to: string,
    amount: string,
    gasLimit?: string
  ) => Promise<string | null>;
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [network, setNetwork] = useState<string | null>(null);
  const [signer, setSigner] = useState<JsonRpcSigner | null>(null);
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if the user has already connected their wallet
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const injectedProvider = window.ethereum;
        if (injectedProvider && injectedProvider.selectedAddress) {
          connect();
        }
      } catch (error) {
        console.error("Error checking wallet connection:", error);
      }
    };

    checkConnection();
  }, []);

  // Listen for account changes
  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnect();
        } else if (accounts[0] !== address) {
          connect();
        }
      };

      window.ethereum.on("accountsChanged", handleAccountsChanged);
      window.ethereum.on("chainChanged", () => {
        window.location.reload();
      });

      return () => {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
      };
    }
  }, [address]);

  // Update balance when address changes
  useEffect(() => {
    const updateBalance = async () => {
      if (provider && address) {
        try {
          const balance = await provider.getBalance(address);
          setBalance(ethers.formatEther(balance));
        } catch (error) {
          console.error("Error fetching balance:", error);
        }
      }
    };

    updateBalance();
  }, [provider, address]);

  // Fetch transactions
  useEffect(() => {
    const fetchTransactions = async () => {
      if (provider && address) {
        try {
          // In a real app, we would use an API like Etherscan or The Graph
          // For this demo, we're displaying some sample transactions
          setTransactions([
            {
              hash: "0x3f5e...a1b2",
              type: "Send",
              amount: "0.1 ETH",
              status: "Confirmed",
            },
            {
              hash: "0x8a2c...7d3f",
              type: "Contract Call",
              amount: "0.01 ETH",
              status: "Confirmed",
            },
            {
              hash: "0x5d7b...9e4c",
              type: "Receive",
              amount: "0.5 ETH",
              status: "Confirmed",
            },
          ]);
        } catch (error) {
          console.error("Error fetching transactions:", error);
        }
      }
    };

    fetchTransactions();
  }, [provider, address]);

  const connect = async () => {
    if (typeof window.ethereum === "undefined") {
      setError("Please install MetaMask or another Ethereum wallet");
      return;
    }

    setIsConnecting(true);
    setError(null);

    try {
      const provider = await getProvider();
      const network = await provider.getNetwork();
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const balance = await provider.getBalance(address);

      setProvider(provider);
      setNetwork(network.name === "unknown" ? "Sepolia Testnet" : network.name);
      setSigner(signer);
      setAddress(address);
      setBalance(ethers.formatEther(balance));
    } catch (error) {
      console.error("Error connecting wallet:", error);
      setError("Failed to connect wallet. Please try again.");
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnect = () => {
    setAddress(null);
    setBalance(null);
    setSigner(null);
    setProvider(null);
    setTransactions([]);
  };

  const sendTransaction = async (to: string, amount: string, gasLimit = "21000") => {
    if (!signer) {
      setError("Please connect your wallet first");
      return null;
    }

    try {
      const tx = await signer.sendTransaction({
        to,
        value: ethers.parseEther(amount),
        gasLimit,
      });

      // Add the transaction to the list
      setTransactions([
        {
          hash: tx.hash,
          type: "Send",
          amount: `${amount} ETH`,
          status: "Pending",
        },
        ...transactions,
      ]);

      return tx.hash;
    } catch (error) {
      console.error("Error sending transaction:", error);
      setError("Failed to send transaction. Please try again.");
      return null;
    }
  };

  const value = {
    address,
    balance,
    network,
    signer,
    provider,
    transactions,
    connect,
    disconnect,
    sendTransaction,
    isConnected: !!address,
    isConnecting,
    error,
  };

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
}

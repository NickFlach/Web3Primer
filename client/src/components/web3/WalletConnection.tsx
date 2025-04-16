import { Button } from "@/components/ui/button";
import { useWallet } from "./WalletContext";

export function WalletConnection() {
  const { address, isConnected, connect, disconnect, isConnecting, network } = useWallet();

  // Format the address for display (0x1234...5678)
  const formattedAddress = address
    ? `${address.substring(0, 6)}...${address.substring(address.length - 4)}`
    : "";

  return (
    <div className="flex items-center">
      {isConnected ? (
        <div className="flex items-center">
          <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-green-900 dark:text-green-300 mr-2">
            <i className="fa-solid fa-circle text-xs mr-1 text-green-500"></i>
            Connected
          </span>
          <span className="text-sm font-medium text-gray-600 mr-3">{formattedAddress}</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={disconnect}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            <i className="fa-solid fa-power-off mr-1"></i>
            Disconnect
          </Button>
        </div>
      ) : (
        <Button onClick={connect} disabled={isConnecting}>
          <i className="fa-solid fa-wallet mr-2"></i>
          {isConnecting ? "Connecting..." : "Connect Wallet"}
        </Button>
      )}
    </div>
  );
}

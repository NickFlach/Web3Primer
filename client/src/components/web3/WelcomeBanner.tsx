import { useWallet } from "./WalletContext";
import { InstructionsModal } from "./InstructionsModal";

export function WelcomeBanner() {
  const { network } = useWallet();
  
  return (
    <div className="bg-white overflow-hidden shadow rounded-lg mb-8">
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0 bg-primary bg-opacity-10 rounded-md p-3">
            <i className="fa-solid fa-graduation-cap text-primary text-xl"></i>
          </div>
          <div className="ml-5">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Welcome to Web3 Interactive Demo
            </h3>
            <div className="mt-2 text-sm text-gray-500">
              <p>This application demonstrates core Web3 concepts through real interactions with the blockchain. You'll be able to connect your wallet, view balances, and send test transactions.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 px-4 py-4 sm:px-6">
        <div className="text-sm flex justify-between items-center">
          <span>
            Using: 
            <span className="font-medium text-primary ml-1">{network || "Goerli Testnet"}</span>
          </span>
          <div className="flex space-x-3">
            <InstructionsModal />
            <a href="https://goerli-faucet.pk910.de/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-indigo-700">
              <i className="fa-solid fa-faucet-drip mr-1"></i>
              Get Test ETH
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

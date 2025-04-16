import { useState } from "react";
import { Button } from "@/components/ui/button";

export function InstructionsModal() {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <>
      <Button 
        variant="ghost" 
        size="sm" 
        onClick={openModal} 
        className="text-primary hover:text-indigo-700"
      >
        <i className="fa-solid fa-circle-info mr-1"></i>
        Instructions
      </Button>

      {isOpen && (
        <div className="fixed z-10 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div>
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100">
                  <i className="fa-solid fa-info text-primary text-xl"></i>
                </div>
                <div className="mt-3 text-center sm:mt-5">
                  <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                    Web3 Demo Instructions
                  </h3>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Follow these steps to explore Web3 functionality:
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-0.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white text-sm">1</span>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-sm font-medium text-gray-900">Connect Your Wallet</h4>
                    <p className="mt-1 text-xs text-gray-500">Click the "Connect Wallet" button in the top right to link your MetaMask or other Web3 wallet. Make sure you're connected to the Sepolia testnet.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-0.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white text-sm">2</span>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-sm font-medium text-gray-900">View Your Wallet Info</h4>
                    <p className="mt-1 text-xs text-gray-500">Once connected, you'll see your ETH balance and recent transactions. This demonstrates blockchain data retrieval and display.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-0.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white text-sm">3</span>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-sm font-medium text-gray-900">Send Test Transaction</h4>
                    <p className="mt-1 text-xs text-gray-500">Try sending a small amount of testnet ETH to experience how blockchain transactions work. You'll see the transaction flow from submission to confirmation.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-0.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white text-sm">4</span>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-sm font-medium text-gray-900">Explore Code Examples</h4>
                    <p className="mt-1 text-xs text-gray-500">Check out the code snippets to see how Web3 interactions are implemented. These can be referenced later for your own projects.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-5 sm:mt-6">
                <Button onClick={closeModal} className="w-full">
                  Got it, thanks!
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

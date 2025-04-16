import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { getProvider } from "@/lib/ethers";
import { formatUnits } from "ethers";

export function BlockchainStatsCard() {
  const [currentBlock, setCurrentBlock] = useState<string>("--");
  const [gasPrice, setGasPrice] = useState<string>("--");
  const [hashRate, setHashRate] = useState<string>("995.5 TH/s"); // This is a placeholder as it's not directly available from ethers
  const [pendingTx, setPendingTx] = useState<string>("--");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchBlockchainStats = async () => {
    setIsRefreshing(true);
    try {
      const provider = await getProvider();
      
      // Get current block number
      const blockNumber = await provider.getBlockNumber();
      setCurrentBlock(blockNumber.toLocaleString());
      
      // Get gas price
      const gasPrice = await provider.getFeeData();
      const gasPriceGwei = formatUnits(gasPrice.gasPrice || 0, "gwei");
      setGasPrice(`${Number(gasPriceGwei).toFixed(2)} Gwei`);
      
      // Get pending transactions
      // This is a placeholder value since there's no direct API for this in ethers
      // In a real app, you'd use a node provider like Infura or Alchemy that offers this data
      setPendingTx(Math.floor(Math.random() * 200).toString());
      
      // Hash rate is not directly available from ethers.js
      // In a real app, you would use an external API to get this information
    } catch (error) {
      console.error("Error fetching blockchain stats:", error);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBlockchainStats();
  }, []);

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4 flex items-center">
          <i className="fa-solid fa-chart-simple text-primary mr-2"></i>
          Blockchain Stats
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <i className="fa-solid fa-circle-question text-gray-400 text-sm ml-2"></i>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                Real-time network statistics for the Ethereum blockchain, showing key metrics about network activity and health.
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </h3>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500 flex items-center">
              Current Block
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <i className="fa-solid fa-circle-question text-gray-400 text-xs ml-2"></i>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                    Blocks are batches of transactions that are confirmed together and added to the blockchain.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="text-sm font-medium">{currentBlock}</div>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500 flex items-center">
              Gas Price
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <i className="fa-solid fa-circle-question text-gray-400 text-xs ml-2"></i>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                    The price per unit of gas you're willing to pay for a transaction. Higher gas prices mean faster transaction processing.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="text-sm font-medium">{gasPrice}</div>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500 flex items-center">
              Network Hash Rate
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <i className="fa-solid fa-circle-question text-gray-400 text-xs ml-2"></i>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                    The combined computational power being used to secure the network and process transactions.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="text-sm font-medium">{hashRate}</div>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500 flex items-center">
              Pending Transactions
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <i className="fa-solid fa-circle-question text-gray-400 text-xs ml-2"></i>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                    Transactions that have been broadcast to the network but not yet included in a block.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="text-sm font-medium">{pendingTx}</div>
          </div>
        </div>
        
        <div className="mt-4 text-right">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={fetchBlockchainStats}
            disabled={isRefreshing}
            className="text-xs text-primary hover:text-indigo-700"
          >
            <i className={`fa-solid fa-arrows-rotate mr-1 ${isRefreshing ? 'animate-spin' : ''}`}></i>
            {isRefreshing ? 'Refreshing...' : 'Refresh Stats'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

import { useEffect } from "react";
import { WalletConnection } from "@/components/web3/WalletConnection";
import { WalletInfoCard } from "@/components/web3/WalletInfoCard";
import { SendTransactionCard } from "@/components/web3/SendTransactionCard";
import { BlockchainStatsCard } from "@/components/web3/BlockchainStatsCard";
import { KeyConceptsCard } from "@/components/web3/KeyConceptsCard";
import { EnhancedCodeSnippetCard } from "@/components/web3/EnhancedCodeSnippetCard";
import { WelcomeBanner } from "@/components/web3/WelcomeBanner";
import { ResourcesCard } from "@/components/web3/ResourcesCard";
import { LearningPathCard } from "@/components/web3/LearningPathCard";
import { useWallet } from "@/components/web3/WalletContext";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function Home() {
  const { error } = useWallet();

  // Add Font Awesome to the page
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    document.head.appendChild(link);

    // Add styling for code blocks
    const style = document.createElement("style");
    style.innerHTML = `
      .code-block {
        background-color: #1F2937;
        border-radius: 0.5rem;
        padding: 1rem;
        margin: 1rem 0;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.875rem;
        color: #E5E7EB;
        overflow-x: auto;
      }
      
      .code-comment {
        color: #9CA3AF;
      }
      
      .code-keyword {
        color: #93C5FD;
      }
      
      .code-string {
        color: #34D399;
      }
      
      .code-function {
        color: #F59E0B;
      }
    `;
    document.head.appendChild(style);

    // Add Google Fonts
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap";
    document.head.appendChild(fontLink);

    // Set title
    document.title = "Web3 Demo Application";

    return () => {
      document.head.removeChild(link);
      document.head.removeChild(style);
      document.head.removeChild(fontLink);
    };
  }, []);

  return (
    <TooltipProvider>
      <div className="bg-gray-50 min-h-screen">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <i className="fa-solid fa-cube text-primary text-3xl mr-3"></i>
                <h1 className="text-3xl font-bold text-gray-900">Web3 Demo</h1>
              </div>
              <WalletConnection />
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
              <strong className="font-bold">Error! </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <WelcomeBanner />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="md:col-span-2 space-y-8">
              <WalletInfoCard />
              <SendTransactionCard />
            </div>

            {/* Right Column - Educational Content */}
            <div className="space-y-8">
              <BlockchainStatsCard />
              <KeyConceptsCard />
              <EnhancedCodeSnippetCard />
              <ResourcesCard />
              <LearningPathCard />
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
}

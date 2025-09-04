import { useEffect, useState } from 'react';
import './App.css';
import VoteABI from './artifacts/contracts/Vote.sol/Vote.json';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Navbar from './pages/Navbar';
import Vote from './pages/Vote';
import { BrowserProvider, Contract } from 'ethers';

const VOTEAddress = process.env.REACT_APP_VOTE_ADDRESS;

function App() {
  const [account, setAccount] = useState(null);
  const [vote, setVote] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [provider, setProvider] = useState(null);

  const loadBlockchainData = async () => {
    try {
      setError(null);
      
      // Validate environment variables
      if (!VOTEAddress) {
        throw new Error('Vote contract address not found. Please check your environment variables.');
      }

      // Check if MetaMask is installed
      if (!window.ethereum) {
        throw new Error('MetaMask is not installed. Please install MetaMask to use this application.');
      }

      // Create provider and request account access
      const browserProvider = new BrowserProvider(window.ethereum);
      const accounts = await browserProvider.send("eth_requestAccounts", []);
      
      if (accounts.length === 0) {
        throw new Error('No accounts found. Please connect your wallet.');
      }

      // Get signer and create contract instance
      const signer = await browserProvider.getSigner();
      const userAccount = await signer.getAddress();
      const voteContract = new Contract(VOTEAddress, VoteABI.abi, signer);

      // Update state
      setProvider(browserProvider);
      setAccount(userAccount);
      setVote(voteContract);

      console.log('Blockchain data loaded successfully');
      console.log('Connected account:', userAccount);
      console.log('Contract address:', VOTEAddress);

    } catch (error) {
      console.error("Error loading blockchain data:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle account changes
  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      setAccount(null);
      setVote({});
      setError('Please connect your wallet');
    } else {
      setAccount(accounts[0]);
      loadBlockchainData(); // Reload with new account
    }
  };

  // Handle network changes
  const handleChainChanged = () => {
    window.location.reload(); // Reload the page on network change
  };

  useEffect(() => {
    loadBlockchainData();

    // Set up event listeners for account/network changes
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
    }

    // Cleanup event listeners
    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, []);

  // Retry connection function
  const retryConnection = () => {
    setLoading(true);
    loadBlockchainData();
  };

  if (loading) {
    return (
      <div className="App">
        <div className="loading-container" style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh',
          flexDirection: 'column' 
        }}>
          <div className="spinner" style={{
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #3498db',
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            animation: 'spin 1s linear infinite',
            marginBottom: '20px'
          }} />
          <p>Connecting to blockchain...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="App">
        <div className="error-container" style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh',
          flexDirection: 'column',
          padding: '20px',
          textAlign: 'center'
        }}>
          <div style={{ 
            background: '#fee', 
            border: '1px solid #fcc', 
            borderRadius: '8px', 
            padding: '20px',
            maxWidth: '500px'
          }}>
            <h2 style={{ color: '#c33', marginBottom: '15px' }}>Connection Error</h2>
            <p style={{ marginBottom: '20px', color: '#666' }}>{error}</p>
            <button 
              onClick={retryConnection}
              style={{
                background: '#3498db',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              Retry Connection
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="App">
        <Navbar
          account={account}
          setAccount={setAccount}
          vote={vote}
          VOTEAddress={VOTEAddress}
          provider={provider}
        />
        <Routes>
          <Route path="/" element={<Home vote={vote} account={account} />} />
          <Route path="/vote/:id" element={<Vote vote={vote} account={account} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
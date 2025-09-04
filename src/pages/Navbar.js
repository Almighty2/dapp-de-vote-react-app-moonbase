"use client";
import { useEffect } from "react";
import { Contract, BrowserProvider } from "ethers";
import { Link } from "react-router-dom";

const Navbar = ({ account, setAccount, setVote, VOTEAddress, VOTE }) => {
  
  useEffect(() => {
    const loadAccount = async () => {
      if (!window.ethereum) return;
      try {
        const accounts = await window.ethereum.request({ method: "eth_accounts" });
        if (accounts.length > 0 && !account) { // ✅ évite la boucle
          setAccount(accounts[0]);
        }
      } catch (err) {
        console.error("Erreur récupération compte :", err);
      }
    };
    loadAccount();
  // ✅ Pas de setAccount ici dans les dépendances
  }, [account, setAccount]); 

  const connectHandler = async () => {
    try {
      if (!window.ethereum) {
        alert("Veuillez installer MetaMask");
        return;
      }
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0]);

      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const voteContractWithSigner = new Contract(VOTEAddress, VOTE.abi, signer);
      setVote(voteContractWithSigner);
    } catch (err) {
      console.error("Erreur connexion wallet :", err);
    }
  };

  const disconnectHandler = () => {
    setAccount(null);
    setVote(null);
    console.log("Wallet déconnecté !");
  };

  return (
    <div className="App">
      <nav className="navbar">
        <img src="logovote.png" alt="Logo" className="logo" />
        <div>
          <Link to="/" className="nav-item">Accueil</Link>
          {account ? (
            <>
              <button type="button" className="nav-connect">
                {account.slice(0, 6) + "..." + account.slice(-4)}
              </button>
              <button type="button" className="nav-connect" onClick={disconnectHandler}>
                Disconnect
              </button>
            </>
          ) : (
            <button type="button" className="nav-connect" onClick={connectHandler}>
              Connect Wallet
            </button>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;

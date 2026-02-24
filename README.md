#   DApp Hardhat + React.js


##  Installation et lancement

### 1️⃣ Cloner le dépôt
```bash
    git clone https://github.com/ton-utilisateur/ton-projet.git
    cd dapp-voting-app-moonbase
2️⃣ Installer les dépendances
    # Backend (Hardhat)
    cd dapp-voting-app-moonbase
    npm install

Obtenez des fonds DEV (au moins 0.5 DEV)
    Allez sur https://chainlist.org/ rechercher Moonbase Alpha puis ajouter a metamask
    Allez sur metamask choisir le compte 1 copie 'adrrese
    Allez https://faucet.moonbeam.network/ coller l'adresse pour recevoir des Faucets de test
    Allez sur metamask copier la clé privé associé au compte 1 (qui as recu la faucet de test)
    creer un .env
        PRIVATE_KEY="clé_privé"
        REACT_APP_NETWORK_ID=1337

  creer hardhat.config.js a la racine
     require("@nomicfoundation/hardhat-toolbox");
    require("dotenv").config();

    module.exports = {
    solidity: "0.8.24",
        moonbase: {
        url: "https://rpc.api.moonbase.moonbeam.network",
        chainId: 1287,
        accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : []
        }
    };

    Écrire ton contrat (exemple contracts/Vote.sol)
Compilez : npx hardhat compile ✅ (déjà fait)
7️⃣ Créer le script de déploiement (scripts/deploy.js)
Testez la connexion : npx hardhat run scripts/test-moonbase.js --network moonbase
Déployez : npx hardhat run scripts/deploy.js --network moonbase

Lancé React JS
REACT_APP_VOTE_ADDRESS="0xaf6481E4d8acF3B11A107442D43c286bC6167E21"
#✅ Contrat Vote déployé à l'adresse : 0xaf6481E4d8acF3B11A107442D43c286bC6167E21
Quand tu est sur l'app React il faut choisir le compte qui a la faucet de test 1,.. DEV puis choisir dans le reseau Moonbase Alphat

const { ethers } = require("hardhat");

async function main() {
  console.log("🌙 Test de connexion à Moonbase Alpha");
  console.log("=".repeat(50));

  try {
    // Obtenir le provider et le signer
    const [deployer] = await ethers.getSigners();
    
    console.log("📍 Adresse du déployeur:", deployer.address);
    
    // Vérifier le solde
    const balance = await deployer.provider.getBalance(deployer.address);
    const balanceInDev = ethers.formatEther(balance);
    console.log("💰 Solde DEV:", balanceInDev);
    
    // Vérifier la connexion réseau
    const network = await deployer.provider.getNetwork();
    console.log("🔗 Réseau connecté:");
    console.log("   - Nom:", network.name || "Moonbase Alpha");
    console.log("   - Chain ID:", network.chainId.toString());
    
    // Vérifier le block actuel
    const blockNumber = await deployer.provider.getBlockNumber();
    console.log("📦 Block actuel:", blockNumber);
    
    // Vérifier le gas price
    const gasPrice = await deployer.provider.getGasPrice();
    console.log("⛽ Gas price:", ethers.formatUnits(gasPrice, "gwei"), "Gwei");
    
    console.log("=".repeat(50));
    
    if (parseFloat(balanceInDev) > 0) {
      console.log("✅ Connexion Moonbase réussie ! Vous pouvez déployer.");
      console.log(`💡 Vous avez ${balanceInDev} DEV tokens`);
    } else {
      console.log("⚠️  Pas de fonds DEV. Allez sur le faucet:");
      console.log("   🔗 https://apps.moonbeam.network/moonbase-alpha/faucet/");
      console.log("   🔗 https://faucet.moonbeam.network/");
    }
    
  } catch (error) {
    console.error("❌ Erreur de connexion:", error.message);
    console.log("🔧 Vérifiez votre configuration .env et votre connexion internet");
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Erreur:", error);
    process.exit(1);
  });
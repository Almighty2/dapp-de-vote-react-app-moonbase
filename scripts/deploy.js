const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("🚀 Déploiement avec le compte :", deployer.address);

  // Vérifier le solde du compte (via provider dans ethers v6)
  const balance = await deployer.provider.getBalance(deployer.address);
  console.log("💰 Solde du compte :", ethers.formatEther(balance), "DEV");

  // Récupérer le contrat compilé
  const Vote = await ethers.getContractFactory("Vote");

  // Déployer le contrat
  const vote = await Vote.deploy({
    gasPrice: ethers.parseUnits("8", "gwei"),
  });

  // Attendre la confirmation du déploiement
  await vote.waitForDeployment();

  console.log("✅ Contrat Vote déployé à l'adresse :", vote.target);
}

main().catch((err) => {
  console.error("❌ Erreur de déploiement :", err);
  process.exit(1);
});

const {expect} = require("chai");
const {ethers} = require("hardhat");



describe('Vote', async () => {
  
  let Vote,vote,owner,addr1,addr2;

  beforeEach( async () => { //Fonction qui se lance avant chaque test
     Vote = await ethers.getContractFactory('Vote'); //Cette ligne permet de charger le contrat Vote  
     vote = await Vote.deploy(); //On déploie le contrat Vote
      [owner, addr1, addr2] = await ethers.getSigners(); //On récupère les signataires (adresses) pour les tests
   });

  it('should deploy the contract', async () => { //Nom du test (should deploy the contract)
    await vote.vote(1); //On appelle la fonction vote du contrat avec 1 en paramètre qui est l'ID (Votre pour l'option 1 (Oui))
    const option = await vote.options(1); //On récupère l'option 1
    expect(option.voteCount).to.equal(1); //On vérifie que le vote de l'option 1 est égal à 1
  });

  it("Shouldn't allow double voting", async () => {
    await vote.vote(1); //On vote pour l'option 1
    await expect(vote.vote(1)).to.be.revertedWith("Vous avez deja vote"); //On essaye de voter à nouveau pour l'option 1, ce qui doit échouer
  });

  it('should initialize with correct options', async () => {
    const option0 = await vote.options(0); //On récupère l'option 0
    const option1 = await vote.options(1); //On récupère l'option 1
    const option2 = await vote.options(2); //On récupère l'option 2

    expect(option0.name).to.equal("Vote blanc"); //On vérifie que le vote de l'option 1 est égal à 1
    expect(option1.name).to.equal("Oui"); //On vérifie que le vote de l'option 2 est égal à 1
    expect(option2.name).to.equal("Non"); //On vérifie que le vote de l'option 2 est égal à 1

    expect(option0.voteCount).to.equal(0); //On vérifie que le vote de l'option 1 est égal à 0
    expect(option1.voteCount).to.equal(0); //On vérifie que le vote de l'option 2 est égal à 0
    expect(option2.voteCount).to.equal(0); //On vérifie que le vote de l'option 2 est égal à 0
  });

  it("Shouldn't allow voting for non-existent options", async () => {
    await expect(vote.vote(3)).to.be.revertedWith("Cette option n'existe pas"); //On essaye de voter pour une option qui n'existe pas, ce qui doit échouer
  });

  it('should allow different users to vote', async () => {
    await vote.vote(1); //Owner vote for option 1
    await vote.connect(addr1).vote(2); //addr1 votes for option 2
    await vote.connect(addr2).vote(0); //addr2 votes for option 0

    const option0 = await vote.options(0); //On récupère l'option 0
    const option1 = await vote.options(1); //On récupère l'option 1
    const option2 = await vote.options(2); //On récupère l'option 2

    expect(option0.voteCount).to.equal(1); //On vérifie que le vote de l'option 0 est égal à 1
    expect(option1.voteCount).to.equal(1); //On vérifie que le vote de l'option 1 est égal à 1
    expect(option2.voteCount).to.equal(1); //On vérifie que le vote de l'option 2 est égal à 1
    
  });

});

// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

// Uncomment this line to use console.log
// import "hardhat/console.sol";

contract Vote {
  //Chaque utilisateur peut voter pour une option
    //Chaque option a un voteCount (nombre de votes reçus)

   struct Option {
        uint8 id;       //Id de l'option
        string name;    //Nom de l'option
        uint64 voteCount; //Nombre de votes reçus pour cette option
    }

    uint8 public totalOptions;  //Nombre total d'options

    mapping(uint8 => Option) public options; //Mapping des options par leur id options[id] = Option(id, name, voteCount)
    mapping(address => bool) public voters; //Mapping des voters par leur adresse pour vérifier si l'utilisateur a voté

    string private constant OPTION_NOT_EXIST = "Cette option n'existe pas"; // Message d'erreur si l'option n'existe pas
    string private constant ALREADY_VOTED = "Vous avez deja vote"; // Message d'erreur si l'utilisateur a déjà voté
    
    constructor() {
       addOption("Vote blanc"); // Ajoute une option par défaut id 0
       addOption("Oui"); // Ajoute une autre option par défaut  id 1
       addOption("Non"); // Ajoute une autre option par défaut  id 2
    }
    //Fonction pour ajouter une option
    //Quand l'option est ajoutée, son voteCount est initialisé à 0 car personne n'a voté pour cette option a l'instant de la création
    function addOption(string memory _name) public {
        options[totalOptions] = Option(totalOptions, _name, 0); // Ajoute une nouvelle option avec l'id totalOptions, le nom _name et un voteCount de 0
        totalOptions++; // Incrémente le nombre total d'options
    }

    function vote(uint8 _optionId) public {
        require(_optionId < totalOptions, OPTION_NOT_EXIST); // Vérifie si l'option existe
        require(!voters[msg.sender], ALREADY_VOTED); // Vérifie si l'utilisateur n'a pas déjà voté

        voters[msg.sender] = true; // Marque l'utilisateur comme ayant voté
        options[_optionId].voteCount++; // Incrémente le voteCount de l'option choisie
    }

    function getOption(uint8 _optionId) public view returns (uint8 id, string memory name, uint voteCount) {
        require(_optionId < totalOptions, OPTION_NOT_EXIST); // Vérifie si l'option existe
        Option memory option = options[_optionId]; // Récupère l'option
        return (option.id, option.name, option.voteCount); // Retourne l'id, le nom et le nombre de votes de l'option
    }

    function getOptions() public view returns (Option[] memory) {
        Option[] memory allOptions = new Option[](totalOptions); // Crée un tableau d'options de la taille totalOptions
        for (uint8 i = 0; i < totalOptions; i++) {
            allOptions[i] = options[i]; // Remplit le tableau avec les options existantes
        }
        return allOptions; // Retourne le tableau d'options
    }
    
    function getTotalOptions() public view returns (uint8) {
        return totalOptions; // Retourne le nombre total d'options
    }  
}

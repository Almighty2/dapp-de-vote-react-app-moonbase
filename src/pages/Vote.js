import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Vote = ({ vote }) => {
  const [option, setOption] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  const getOption = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await vote.getOption(id);
      const optionData = {
        id: Number(data[0]),
        name: String(data[1]),
        voteCount: Number(data[2]),
      };
      setOption(optionData);
    } catch (err) {
      setError("Impossible de récupérer l'option : " + (err?.message || err));
    } finally {
      setLoading(false);
    }
  };
  

  useEffect(() => {
    if (vote && id) {
      getOption();
    }
  }, []);

  const voting = async () => {
    try {
      setError(null);
      const votingTx = await vote.vote(id);
      await votingTx.wait();
      alert("Vote enregistré avec succès !");
      navigate("/");
    } catch (err) {
      if (err?.message?.includes("Vous avez deja vote")) {
        setError("Vous avez déjà voté pour cette option.");
      } else {
        setError(`Une erreur s'est produite lors du vote : ${err?.message || err}`);
        console.error("Erreur vote :", err);
      }
    }
  };

  return (
    <div className="vote-container">
      {loading ? (
        <p>Chargement...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : (
        <div className="vote-option">
          <div className="option-container">
            <div className="option-title">Vote pour l'option : {option.name}</div>
            <div className="option-count">Nombre de votes actuels : {option.voteCount}</div>
            <button className="vote-button" onClick={voting}>
              Votez maintenant
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Vote;

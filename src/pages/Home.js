import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

const Home = ({ vote }) => {
  const [options, setOptions] = useState([]);
  const navigate = useNavigate();

  const fetchOptions = useCallback(async () => {
    const data = await vote.getOptions();
    const newOptions = data.map((item) => ({
      id: Number(item[0]),
      name: String(item[1]),
      voteCount: Number(item[2]),
    }));
    setOptions(newOptions);
  }, [vote]);

  useEffect(() => {
    if (vote) {
      fetchOptions();
    }
  }, [vote, fetchOptions]);

  const goTovote = (id) => {
    navigate(`/vote/${id}`);
  };

  return (
    <div className="app">
      <div className="title-container">
        <h1>Faites votre choix</h1>
      </div>
      <div className="app-container">
        {options.map((option) => (
          <div
            key={option.id}
            className="option"
            onClick={() => goTovote(option.id)}
          >
            <h2>{option.name}</h2>
            <p>Votes: {option.voteCount}</p>
            <button
              className="vote-button"
              onClick={() => goTovote(option.id)}
            >
              Cliquez pour voter
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

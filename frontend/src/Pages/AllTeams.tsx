import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import type { Team } from "../Types/team";
import { DEFAULT_LOGO, getTeamLogoUrl } from "../Types/teamLogo";
import "./AllTeams.css";

export default function AllTeams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [error, setError] = useState<string>("");
  const [topTenOnly, setTopTenOnly] = useState<boolean>(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const rawData = await fetch("http://localhost:3030/api/teams");

        if (!rawData.ok) {
          throw new Error(`Erreur HTTP : ${rawData.status}`);
        }

        const cleanData = (await rawData.json()) as Team[];
        setTeams(cleanData);
        setError("");
      } catch (err) {
        console.error("Erreur lors du chargement des équipes :", err);
        setError("Impossible de charger les équipes depuis le serveur.");
      }
    }

    fetchData();
  }, []);

  async function handleDelete(team: Team) {
    const confirmed = window.confirm(
      `Confirmer la suppression de ${team.name} ?`,
    );
    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:3030/api/teams/${team.id}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }

      setTeams((prevTeams) => prevTeams.filter((item) => item.id !== team.id));
      toast.success(`${team.name} a été supprimée.`);
    } catch (err) {
      console.error("Erreur lors de la suppression :", err);
      toast.error(`Échec de la suppression de ${team.name}.`);
    }
  }

  const visibleTeams = topTenOnly ? teams.slice(0, 10) : teams;

  return (
    <main className="all-teams">
      <div className="all-teams__header">
        <h1>{topTenOnly ? "Top 10 des équipes" : "Toutes les équipes"}</h1>
        <button
          type="button"
          className="all-teams__filter-btn"
          onClick={() => setTopTenOnly((prev) => !prev)}
        >
          {topTenOnly ? "Afficher toutes les équipes" : "Top 10"}
        </button>
      </div>

      {error && <p className="all-teams__error">{error}</p>}

      <ul className="all-teams__list">
        {visibleTeams.map((team, index) => (
          <li key={team.id} className="all-teams__item">
            <button
              type="button"
              className="all-teams__delete-btn"
              onClick={() => handleDelete(team)}
            >
              Supprimer
            </button>
            <Link to={`/teamInfo/${team.id}`} className="all-teams__link">
              <span className="all-teams__rank">#{index + 1}</span>
              <img
                src={getTeamLogoUrl(team.short_name, team.name)}
                alt={`Logo ${team.name}`}
                className="all-teams__logo"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = DEFAULT_LOGO;
                }}
              />
              <strong>{team.name}</strong> ({team.short_name})
              <span>{team.total_goals} buts</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

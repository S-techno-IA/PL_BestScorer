import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Scorer } from "../Types/scorer";
import type { TeamScorersResponse } from "../Types/teamScorersResponse";
import { DEFAULT_LOGO, getTeamLogoUrl } from "../Types/teamLogo";
import "./TeamInfo.css";

export default function TeamInfo() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<TeamScorersResponse | null>(null);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    async function fetchTeamScorers() {
      if (!id) return;

      try {
        const rawData = await fetch(
          `http://localhost:3030/api/teams/${id}/scorers`,
        );

        if (!rawData.ok) {
          throw new Error(`Erreur HTTP : ${rawData.status}`);
        }

        const cleanData = (await rawData.json()) as TeamScorersResponse;
        setData(cleanData);
        setError("");
      } catch (err) {
        console.error("Erreur lors du chargement des buteurs :", err);
        setError("Impossible de charger les informations de l'équipe.");
      }
    }

    fetchTeamScorers();
  }, [id]);

  if (error) {
    return (
      <main className="team-info">
        <p className="team-info__error">{error}</p>
        <Link to="/allTeams" className="team-info__back">
          ← Retour aux équipes
        </Link>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="team-info">
        <p className="team-info__loading">Chargement...</p>
      </main>
    );
  }

  return (
    <main className="team-info">
      <Link to="/allTeams" className="team-info__back">
        ← Retour aux équipes
      </Link>

      <h1 className="team-info__title">
        <img
          src={getTeamLogoUrl(data.team.short_name, data.team.name)}
          alt={`Logo ${data.team.name}`}
          className="team-info__logo"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = DEFAULT_LOGO;
          }}
        />
        <span>
          {data.team.name} ({data.team.short_name})
        </span>
      </h1>

      <h2 className="team-info__subtitle">Buteurs</h2>

      {data.scorers.length === 0 ? (
        <p className="team-info__empty">
          Aucun buteur enregistré pour cette équipe.
        </p>
      ) : (
        <ul className="team-info__list">
          {data.scorers.map((scorer: Scorer) => (
            <li key={scorer.id} className="team-info__item">
              <strong>{scorer.name}</strong> — {scorer.total_goals} buts
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

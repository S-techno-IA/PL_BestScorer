import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import type { Scorer } from "../Types/scorer";
import type { TeamScorersResponse } from "../Types/teamScorersResponse";
import { DEFAULT_LOGO, getTeamLogoUrl } from "../Types/teamLogo";
import "./TeamInfo.css";

export default function TeamInfo() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<TeamScorersResponse | null>(null);
  const [error, setError] = useState<string>("");

  const [scorerName, setScorerName] = useState<string>("");
  const [totalGoals, setTotalGoals] = useState<string>("0");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [updatingScorerId, setUpdatingScorerId] = useState<number | null>(null);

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

  async function handleAddScorer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!id || !data) return;

    const trimmedName = scorerName.trim();
    const parsedGoals = Number(totalGoals);

    if (!trimmedName) {
      toast.error("Veuillez saisir le nom du buteur.");
      return;
    }

    if (!Number.isInteger(parsedGoals) || parsedGoals < 0) {
      toast.error(
        "Le nombre de buts doit être un entier supérieur ou égal à 0.",
      );
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(
        `http://localhost:3030/api/teams/${id}/scorers`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            total_goals: parsedGoals,
          }),
        },
      );

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.error || `Erreur HTTP : ${response.status}`);
      }

      const createdScorer = payload as Scorer;

      setData((prev) => {
        if (!prev) return prev;
        const updatedScorers = [...prev.scorers, createdScorer].sort(
          (a, b) => b.total_goals - a.total_goals,
        );
        return {
          ...prev,
          scorers: updatedScorers,
        };
      });

      setScorerName("");
      setTotalGoals("0");
      toast.success(`${createdScorer.name} a été ajouté à ${data.team.name}.`);
    } catch (err) {
      console.error("Erreur lors de l'ajout du buteur :", err);
      toast.error(
        err instanceof Error ? err.message : "Échec de l'ajout du buteur.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUpdateGoals(scorer: Scorer, nextGoals: number) {
    if (nextGoals < 0) return;

    try {
      setUpdatingScorerId(scorer.id);

      const response = await fetch(
        `http://localhost:3030/api/scorers/${scorer.id}/goals`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            total_goals: nextGoals,
          }),
        },
      );

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.error || `Erreur HTTP : ${response.status}`);
      }

      setData((prev) => {
        if (!prev) return prev;
        const updatedScorers = prev.scorers
          .map((item) =>
            item.id === scorer.id
              ? { ...item, total_goals: payload.total_goals }
              : item,
          )
          .sort((a, b) => b.total_goals - a.total_goals);

        return {
          ...prev,
          scorers: updatedScorers,
        };
      });

      toast.success(`${scorer.name} : ${payload.total_goals} buts.`);
    } catch (err) {
      console.error("Erreur lors de la mise à jour des buts :", err);
      toast.error(
        err instanceof Error
          ? err.message
          : "Échec de la mise à jour des buts.",
      );
    } finally {
      setUpdatingScorerId(null);
    }
  }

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

      <section
        aria-labelledby="add-scorer-heading"
        className="team-info__form-card"
      >
        <h2 id="add-scorer-heading" className="team-info__subtitle">
          Ajouter un buteur
        </h2>

        <form onSubmit={handleAddScorer} className="team-info__form">
          <div className="team-info__field">
            <label htmlFor="scorer-name" className="team-info__label">
              Nom du joueur
            </label>
            <input
              id="scorer-name"
              type="text"
              value={scorerName}
              onChange={(e) => setScorerName(e.target.value)}
              placeholder="Ex. Bukayo Saka"
              className="team-info__input"
              required
            />
          </div>

          <div className="team-info__field team-info__field--goals">
            <label htmlFor="scorer-goals" className="team-info__label">
              Buts
            </label>
            <input
              id="scorer-goals"
              type="number"
              min={0}
              step={1}
              value={totalGoals}
              onChange={(e) => setTotalGoals(e.target.value)}
              className="team-info__input"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="team-info__submit"
          >
            {isSubmitting ? "Ajout..." : "Ajouter"}
          </button>
        </form>
      </section>

      <h2 className="team-info__subtitle">Buteurs</h2>

      {data.scorers.length === 0 ? (
        <p className="team-info__empty">
          Aucun buteur enregistré pour cette équipe.
        </p>
      ) : (
        <ul className="team-info__list">
          {data.scorers.map((scorer: Scorer) => {
            const isUpdating = updatingScorerId === scorer.id;
            return (
              <li key={scorer.id} className="team-info__item">
                <span>
                  <strong>{scorer.name}</strong> — {scorer.total_goals} buts
                </span>
                <button
                  type="button"
                  disabled={isUpdating}
                  onClick={() =>
                    handleUpdateGoals(scorer, scorer.total_goals + 1)
                  }
                  className="team-info__goal-btn"
                >
                  {isUpdating ? "..." : "+1 but"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}

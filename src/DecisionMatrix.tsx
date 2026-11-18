import { useState } from "react"

import questionsData from "../questions.json"

type MatrixAnswers = Record<string, number | null>
type DecisionMatrixNavigate = (page: "gateway" | "hcai") => void

const recommendationDetails = {
  exploratory: {
    frame: {
      owner: "Human with AI",
      examples:
        "A human defines the question (for example, which regions behave differently?) while AI suggests angles and variables the human had not considered.",
    },
    act: {
      owner: "AI",
      examples:
        "AI runs many quick clustering experiments and generates draft charts without waiting for approval, because mistakes are cheap.",
    },
    learn: {
      owner: "Human",
      examples:
        "The human reviews which experiments produced insight and decides what to keep, drop, or retest.",
    },
  },
  strategic: {
    frame: {
      owner: "Human with AI",
      examples:
        "Leadership defines the goal and constraints, while AI surfaces scenarios, risks, and comparable cases to sharpen the framing.",
    },
    act: {
      owner: "Human with AI",
      examples:
        "AI drafts options and forecasts with confidence scores, and a human committee reviews and approves each step before it proceeds.",
    },
    learn: {
      owner: "Human",
      examples:
        "After rollout, leaders review what worked and why, then revise strategy and policy themselves.",
    },
  },
  routine: {
    frame: {
      owner: "AI",
      examples:
        "The system decides which records or alerts fall into which category using fixed, well-understood rules.",
    },
    act: {
      owner: "AI",
      examples:
        "AI automatically sends scheduled reports, flags standard anomalies, and tags incoming tickets with no human step.",
    },
    learn: {
      owner: "AI",
      examples:
        "The model retrains on new data and tunes thresholds on its own, with a Model Health indicator (OK/Warning/Error) for monitoring.",
    },
  },
  consequential: {
    frame: {
      owner: "AI",
      examples:
        "Criteria are well defined (eligibility rules, thresholds), so the system classifies each case against them.",
    },
    act: {
      owner: "AI",
      examples:
        "AI processes decisions at scale, such as scoring applications or issuing allocations, within strict guardrails and audit logs.",
    },
    learn: {
      owner: "Human",
      examples:
        "People review error rates, bias, and outcomes, then decide whether to change the rules or retrain the model, because a wrong update affects many people.",
    },
  },
} as const

function scoreDimension(dimension: string, answers: MatrixAnswers) {
  const values = questionsData.items
    .filter((item) => item.dimension === dimension)
    .flatMap((item) => {
      const answer = answers[item.id]
      if (typeof answer !== "number") return []
      const value = item.polarity === "R" ? 6 - answer : answer
      return [{ value, weight: item.weight }]
    })

  if (!values.length) return { n: 0, mean: null, se: null }
  const weightTotal = values.reduce((sum, item) => sum + item.weight, 0)
  const mean =
    values.reduce((sum, item) => sum + item.weight * item.value, 0) /
    weightTotal
  const variance =
    values.reduce(
      (sum, item) => sum + item.weight * (item.value - mean) ** 2,
      0,
    ) / weightTotal

  return { n: values.length, mean, se: Math.sqrt(variance / values.length) }
}

function DecisionMatrixBreadcrumbs({ navigate }: { navigate: DecisionMatrixNavigate }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <button onClick={() => navigate("gateway")} type="button">
        Guidelines
      </button>
      <span className="breadcrumb-part">
        <span aria-hidden="true">›</span>
        <button onClick={() => navigate("hcai")} type="button">
          HCAI
        </button>
      </span>
      <span className="breadcrumb-part">
        <span aria-hidden="true">›</span>
        <button aria-current="page" type="button">
          AI Decision Matrix
        </button>
      </span>
    </nav>
  )
}

export default function DecisionMatrixPage({
  navigate,
}: {
  navigate: DecisionMatrixNavigate
}) {
  const [answers, setAnswers] = useState<MatrixAnswers>({})
  const [questionOrder] = useState(() => {
    const shuffled = [...questionsData.items]
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1))
      ;[shuffled[index], shuffled[randomIndex]] = [
        shuffled[randomIndex],
        shuffled[index],
      ]
    }
    return shuffled
  })
  const [currentPage, setCurrentPage] = useState(0)
  const scaleLabels = questionsData.scale.labels.en
  const pageSize = 4
  const pageCount = Math.ceil(questionOrder.length / pageSize)
  const currentQuestions = questionOrder.slice(
    currentPage * pageSize,
    currentPage * pageSize + pageSize,
  )
  const ambiguity = scoreDimension("ambiguity", answers)
  const riskScore = scoreDimension("risk", answers)
  const knockoutItems = questionsData.items.filter(
    (item) =>
      item.knockout &&
      answers[item.id] !== null &&
      (answers[item.id] ?? 0) >= 4,
  )
  const risk = knockoutItems.length
    ? Math.max(riskScore.mean ?? 0, questionsData.scoring.knockout_floor)
    : riskScore.mean
  const threshold = questionsData.scoring.threshold
  const matrixBoundary =
    ((questionsData.scoring.borderline[0] - 1) / 4) * 100
  const inBand = (value: number | null) =>
    value !== null &&
    value >= questionsData.scoring.borderline[0] &&
    value <= questionsData.scoring.borderline[1]
  const isHigh = (value: number | null) =>
    value !== null && (value > threshold || inBand(value))
  const plotted =
    ambiguity.n >= questionsData.scoring.min_answered_to_plot &&
    (riskScore.n >= questionsData.scoring.min_answered_to_plot ||
      knockoutItems.length > 0)
  const enough =
    ambiguity.n >= questionsData.scoring.min_answered_per_dimension &&
    (riskScore.n >= questionsData.scoring.min_answered_per_dimension ||
      knockoutItems.length > 0)
  const quadrant = plotted
    ? isHigh(ambiguity.mean)
      ? isHigh(risk)
        ? "strategic"
        : "exploratory"
      : isHigh(risk)
        ? "consequential"
        : "routine"
    : null
  const quadrantData = quadrant ? questionsData.quadrants[quadrant] : null
  const matrixQuadrants = [
    "exploratory",
    "strategic",
    "routine",
    "consequential",
  ] as const

  const setAnswer = (id: string, value: number | null) => {
    const next = { ...answers, [id]: value }
    setAnswers(next)
    const currentPageComplete = currentQuestions.every((item) =>
      Object.prototype.hasOwnProperty.call(next, item.id),
    )
    if (currentPageComplete && currentPage < pageCount - 1) {
      setCurrentPage((page) => page + 1)
    }
  }

  const clearForm = () => {
    setAnswers({})
    setCurrentPage(0)
  }

  return (
    <main className="site-page decision-page">
      <div className="page-shell decision-shell">
        <DecisionMatrixBreadcrumbs navigate={navigate} />
        <header className="decision-header">
          <span className="eyebrow">03 / Decision tool</span>
          <h1>AI Decision Matrix</h1>
          <p>
            Think of one specific decision that AI should support or take over.
            Answer every statement for exactly this decision.
          </p>
          <div className="research-basis">
            <span>Based on Research</span>
            <div className="research-logos" aria-label="Research partners">
              <img alt="MIT CISR" src={`${import.meta.env.BASE_URL}assets/mit-cisr.png`} />
              <img alt="MIT Sloan School of Management" src={`${import.meta.env.BASE_URL}assets/mit-sloan.png`} />
              <img alt="University of Münster" src={`${import.meta.env.BASE_URL}assets/uni-muenster.svg`} />
              <img alt="ERCIS" src={`${import.meta.env.BASE_URL}assets/ercis.png`} />
            </div>
            <cite>
              Sebastian, I. M., Weill, P., Haskamp, T., &amp; vom Brocke, J.
              (2026). Designing Decision Rights for AI. MIT CISR Research
              Briefing, XXVI(6).
            </cite>
          </div>
        </header>

        <div className="decision-layout">
          <section className="decision-questions" aria-label="Decision questions">
            <div className="decision-section-heading">
              <div>
                <span className="eyebrow">Answer selections</span>
                <h2>Describe the decision</h2>
              </div>
              <button
                className="decision-clear-button"
                onClick={clearForm}
                type="button"
              >
                Clear form
              </button>
            </div>
            <div className="decision-question-list">
              {currentQuestions.map((item) => {
                const answer = answers[item.id]
                return (
                  <article className="decision-question" key={item.id}>
                    <div className="decision-question-copy">
                      <span>Question {String(questionOrder.indexOf(item) + 1).padStart(2, "0")}</span>
                      <h3>{item.text.en}</h3>
                    </div>
                    <div
                      className="decision-options"
                      role="group"
                      aria-label={`Answer for ${item.id}`}
                    >
                      {scaleLabels.map((label, optionIndex) => {
                        const value = optionIndex + 1
                        return (
                          <button
                            aria-pressed={answer === value}
                            className={answer === value ? "is-selected" : ""}
                            key={label}
                            onClick={() => setAnswer(item.id, value)}
                            type="button"
                          >
                            <strong>{value}</strong>
                            <span>{label}</span>
                          </button>
                        )
                      })}
                      <button
                        aria-pressed={answer === null}
                        className={
                          answer === null ? "is-selected is-neutral" : ""
                        }
                        onClick={() => setAnswer(item.id, null)}
                        type="button"
                      >
                        <strong>—</strong>
                        <span>{questionsData.scale.dont_know.en}</span>
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
            <div className="decision-pagination">
              <button
                disabled={currentPage === 0}
                onClick={() => setCurrentPage((page) => page - 1)}
                type="button"
              >
                Back
              </button>
              <span aria-live="polite">
                Questions {currentPage * pageSize + 1}–
                {Math.min((currentPage + 1) * pageSize, questionOrder.length)}{" "}
                of {questionOrder.length}
              </span>
              <button
                disabled={currentPage === pageCount - 1}
                onClick={() => setCurrentPage((page) => page + 1)}
                type="button"
              >
                Next
              </button>
            </div>
          </section>

          <aside className="decision-results" aria-label="Decision matrix results">
            <div className="decision-score-panel">
              <div className="decision-score-row">
                <span>Ambiguity</span>
                <strong>
                  {ambiguity.mean === null ? "—" : ambiguity.mean.toFixed(1)}
                </strong>
              </div>
              <div className="decision-score-row">
                <span>Risk</span>
                <strong>{risk === null ? "—" : risk.toFixed(1)}</strong>
              </div>
              {knockoutItems.length > 0 && (
                <p className="decision-warning">
                  A knockout guardrail is active. Treat risk as high.
                </p>
              )}
            </div>

            <div className="decision-matrix-card">
              {!plotted && (
                <p className="matrix-guidance">
                  Answer at least {questionsData.scoring.min_answered_to_plot} questions per dimension to plot.
                </p>
              )}
              <div className="matrix-y-label">Ambiguity</div>
              <div
                className="decision-matrix"
                style={{
                  gridTemplateColumns: `${matrixBoundary}% ${100 - matrixBoundary}%`,
                  gridTemplateRows: `${100 - matrixBoundary}% ${matrixBoundary}%`,
                }}
              >
                {matrixQuadrants.map((key) => (
                  <div
                    className={`matrix-quadrant matrix-${key} ${quadrant === key ? "is-active" : ""}`}
                    key={key}
                  >
                    <strong>{questionsData.quadrants[key].name}</strong>
                    <span>{questionsData.quadrants[key].approach}</span>
                  </div>
                ))}
                {plotted && risk !== null && ambiguity.mean !== null && (
                  <span
                    aria-label="Current decision position"
                    className="matrix-marker"
                    style={{
                      left: `${((risk - 1) / 4) * 100}%`,
                      top: `${100 - ((ambiguity.mean - 1) / 4) * 100}%`,
                    }}
                  />
                )}
              </div>
              <div className="matrix-x-label">
                <span>Lower risk</span>
                <span>Higher risk</span>
              </div>
            </div>

            <div className={`decision-recommendation ${enough ? "is-ready" : ""}`}>
              <span className="eyebrow">Recommendation</span>
              {quadrantData ? (
                <>
                  <h2>{quadrantData.name}</h2>
                  <p>{quadrantData.summary}</p>
                  <strong>{quadrantData.trust}</strong>
                  <div className="recommendation-stages">
                    {(["frame", "act", "learn"] as const).map((stage) => (
                      <section className="recommendation-stage" key={stage}>
                        <span className="recommendation-stage-label">
                          {stage}
                        </span>
                        <strong>
                          {recommendationDetails[quadrant][stage].owner}
                        </strong>
                        <p>{recommendationDetails[quadrant][stage].examples}</p>
                      </section>
                    ))}
                  </div>
                </>
              ) : (
                <p>
                  Complete more answers to receive a recommendation based on
                  both dimensions.
                </p>
              )}
              {!enough && plotted && (
                <small>
                  Live preview. Answer {questionsData.scoring.min_answered_per_dimension} questions per dimension for a report.
                </small>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  playableRounds,
  resultFor,
  truthGame,
  type TruthRound,
  type TruthStatement,
} from "@/content/two-truths";

function shuffle<T>(items: readonly T[]) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = next[index];
    next[index] = next[swap];
    next[swap] = current;
  }
  return next;
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function statementClass(locked: boolean, lie: boolean) {
  if (locked && lie) return "border-ink bg-ink text-paper";
  if (locked) return "border-ink bg-paper text-ink";
  return "border-ink bg-paper text-ink hover:bg-ink hover:text-paper";
}

export function TwoTruths({ rounds = playableRounds() }: { rounds?: TruthRound[] }) {
  const [phase, setPhase] = useState<"ready" | "round" | "results">("ready");
  const [index, setIndex] = useState(0);
  const [order, setOrder] = useState<string[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const board = useRef<HTMLDivElement>(null);

  if (rounds.length === 0) return null;

  const round = rounds[Math.min(index, rounds.length - 1)];
  const dealt = order
    .map((id) => round.statements.find((statement) => statement.id === id))
    .filter((statement): statement is TruthStatement => Boolean(statement));
  const locked = picked !== null;
  const chosen = round.statements.find((statement) => statement.id === picked);
  const last = index === rounds.length - 1;
  const band = resultFor(score);

  function showBoard() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    board.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  }

  function deal(next: TruthRound) {
    setOrder(shuffle(next.statements.map((statement) => statement.id)));
    setPicked(null);
  }

  function start() {
    setScore(0);
    setIndex(0);
    deal(rounds[0]);
    setPhase("round");
    showBoard();
  }

  function choose(id: string) {
    if (picked) return;
    const statement = round.statements.find((item) => item.id === id);
    if (!statement) return;
    setPicked(id);
    if (statement.lie) setScore((current) => current + 1);
  }

  function advance() {
    if (!last) {
      const nextIndex = index + 1;
      setIndex(nextIndex);
      deal(rounds[nextIndex]);
      return;
    }
    setPhase("results");
    showBoard();
  }

  const control =
    "border border-ink px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper";

  return (
    <div ref={board} className="mt-8">
      {phase === "ready" ? (
        <button type="button" className={control} onClick={start}>
          Let&apos;s Play
        </button>
      ) : null}

      {phase === "round" ? (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em]">
            <p>
              {pad(index + 1)}
              <span className="text-ink/55"> / {pad(rounds.length)}</span>
            </p>
            <ol className="flex items-center gap-1" aria-hidden="true">
              {rounds.map((item, mark) => (
                <li
                  key={item.id}
                  className={`h-[3px] ${mark <= index ? "w-5 bg-ink" : "w-3 bg-ink/25"}`}
                />
              ))}
            </ol>
            <p>
              Score <span className="text-ink">{score}</span>
            </p>
          </div>

          <h3 className="mt-6 font-display text-3xl leading-none tracking-[-0.03em]">{round.title}</h3>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
            {locked ? (chosen?.lie ? truthGame.correct : truthGame.incorrect) : "Pick the lie."}
          </p>

          <div className="mt-5 grid gap-3" role="group" aria-label={`${round.title}. Pick the lie.`}>
            {dealt.map((statement) => {
              const mine = picked === statement.id;
              return (
                <button
                  key={statement.id}
                  type="button"
                  aria-pressed={mine}
                  aria-disabled={locked}
                  onClick={() => choose(statement.id)}
                  className={`border px-4 py-3 text-left ${statementClass(locked, statement.lie)} ${
                    locked ? "cursor-default" : ""
                  }`}
                >
                  <span className="block font-sans text-sm leading-relaxed">{statement.text}</span>
                  {locked ? (
                    <span className="mt-3 block font-mono text-[10px] uppercase tracking-[0.16em]">
                      {statement.lie ? "Lie" : "True"}
                      {mine ? " · Your pick" : ""}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {locked ? (
            <div aria-live="polite" className="mt-6 max-w-xl">
              {round.reveal.map((paragraph) => (
                <p key={paragraph} className="mt-4 font-sans text-sm leading-relaxed">
                  {paragraph}
                </p>
              ))}
              <button type="button" className={`${control} mt-6`} onClick={advance}>
                {last ? truthGame.results : truthGame.next}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      {phase === "results" ? (
        <div aria-live="polite">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em]">
            {score} / {rounds.length}
          </p>
          <h3 className="mt-4 max-w-xl font-display text-[clamp(2rem,4vw,3.25rem)] italic leading-[0.95] tracking-[-0.03em]">
            {band.title}
          </h3>
          <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed">{band.message}</p>
          <p className="mt-6 max-w-xl font-display text-2xl italic leading-snug tracking-[-0.02em]">
            {truthGame.closing}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" className={control} onClick={start}>
              {truthGame.again}
            </button>
            <Link href="/work" className={control}>
              {truthGame.artwork}
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}

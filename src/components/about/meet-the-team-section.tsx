"use client";

import { useCallback, useEffect, useRef, type CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { useScrollSequence } from "@/hooks/use-scroll-sequence";
import { AboutSectionHeading } from "./section-heading";
import styles from "./about-reference.module.css";

const contactHref = "/contact-us?from=meet-the-team#meeting";

const notes = [
  {
    role: "The client",
    lines: ["Can the kids’ room", "see the mango tree?"],
    answer: "Yes. Window turned to face it.",
    color: "#64563a",
    x: 14,
    y: 82,
    point: [300, 150],
    leader: "M214 102C257 102 257 150 300 150",
  },
  {
    role: "Architect",
    lines: ["Living room opens south-east,", "for the winter sun."],
    color: "#1c7046",
    x: 14,
    y: 276,
    point: [272, 330],
    leader: "M214 296C243 296 243 330 272 330",
  },
  {
    role: "Site engineer",
    lines: ["Courtyard falls 1:100.", "No puddles after the monsoon."],
    color: "#955517",
    x: 14,
    y: 396,
    point: [372, 286],
    leader: "M214 416C293 416 293 286 372 286",
  },
  {
    role: "Project manager",
    lines: ["Kitchen tiles arrive Tuesday.", "Client walk-through Thursday."],
    color: "#395f9e",
    x: 572,
    y: 82,
    point: [482, 140],
    leader: "M564 102C523 102 523 140 482 140",
  },
  {
    role: "Interior designer",
    lines: ["Lime plaster in the bedroom.", "Cool to the touch in May."],
    color: "#944463",
    x: 572,
    y: 248,
    point: [486, 318],
    leader: "M564 268C525 268 525 318 486 318",
  },
  {
    role: "Structural consultant",
    lines: ["Beam stays hidden", "inside the ceiling."],
    color: "#465254",
    x: 572,
    y: 396,
    point: [430, 372],
    leader: "M564 416C497 416 497 372 430 372",
  },
] as const;

function FloorPlan() {
  return (
    <svg viewBox="0 0 800 470" aria-hidden="true">
      <g className={styles.planLines}>
        <path pathLength="1" d="M230 80H530V400H230Z" strokeWidth="5" />
        <path
          pathLength="1"
          d="M330 80V150M330 176V190H230M430 80V112M430 138V190H530M330 290V330M330 356V400M430 290V400M430 290H530"
          strokeWidth="3"
        />
        <path pathLength="1" d="M330 190H430V290H330Z" strokeWidth="1.2" />
        <path
          pathLength="1"
          d="M330 150A26 26 0 0 1 356 176M430 112A26 26 0 0 0 404 138M330 330A26 26 0 0 1 356 356M300 400A26 26 0 0 1 274 374"
          strokeWidth="1.2"
        />
        <path
          pathLength="1"
          d="M262 80H298M262 84H298M462 80H498M462 84H498M230 270V310M234 270V310M526 290V330M530 290V330M298 400H262"
          strokeWidth="1.4"
        />
        <circle pathLength="1" cx="380" cy="240" r="30" strokeWidth="1.2" />
        <circle pathLength="1" cx="380" cy="240" r="18" strokeWidth="1" />
        <path pathLength="1" d="M230 52H530M230 46V58M530 46V58M380 46V58" />
        <path pathLength="1" d="M548 70V46M542 54L548 46L554 54" strokeWidth="1.4" />
      </g>
      {notes.map((note, index) => (
        <g
          key={note.role}
          className={styles.annotation}
          style={{ color: note.color, "--note-start": 0.38 + index * 0.09 } as CSSProperties}
        >
          <path className={styles.leader} pathLength="1" d={note.leader} />
          <circle cx={note.point[0]} cy={note.point[1]} r="3.5" fill="currentColor" />
          <text className={styles.noteRole} x={note.x} y={note.y}>
            {note.role.toUpperCase()}
          </text>
          <text className={styles.noteText} x={note.x} y={note.y + 22}>
            {note.lines.map((line, lineIndex) => (
              <tspan key={line} x={note.x} dy={lineIndex === 0 ? 0 : 22}>
                {line}
              </tspan>
            ))}
          </text>
          {"answer" in note && (
            <text className={styles.noteAnswer} x={note.x} y={note.y + 70}>
              ↳ {note.answer}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export function MeetTheTeamSection() {
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const updateDrawing = useCallback((progress: number) => {
    const track = trackRef.current;
    if (!track) return;

    track.style.setProperty("--plan-progress", String(progress));
    track.style.setProperty("--plan-draw", String(Math.min(1, progress / 0.42)));
    track.toggleAttribute("data-plan-finished", progress > 0.92);
    track.setAttribute("data-plan-ready", "");
  }, []);

  useScrollSequence({ trackRef, panelRef, steps: 1, onProgress: updateDrawing });

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !window.IntersectionObserver) return;

    const motion = window.matchMedia(
      "(max-width: 900px) and (prefers-reduced-motion: no-preference)",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-entered", "");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 },
    );

    const update = () => {
      observer.disconnect();
      track.toggleAttribute("data-mobile-motion", motion.matches);
      if (motion.matches) {
        track.querySelectorAll("[data-team-reveal]:not([data-entered])").forEach((item) => {
          observer.observe(item);
        });
      }
    };

    motion.addEventListener("change", update);
    update();
    return () => {
      motion.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={trackRef}
      id="meet-the-team"
      aria-labelledby="meet-the-team-title"
      className={styles.team}
    >
      <div ref={panelRef} className={styles.teamPanel}>
        <div className={`mx-(--gutter) ${styles.teamLayout}`}>
          <div>
            <AboutSectionHeading
              id="meet-the-team-title"
              description="You won’t find our faces here. You will find our handwriting. Every drawing that leaves our office carries the notes of the people who shaped it."
              stacked
            >
              Meet Us in <br />
              <em className="text-brand not-italic whitespace-nowrap">the Margins</em>
            </AboutSectionHeading>
            <div className={styles.teamClosing}>
              <ButtonLink href={contactHref}>Meet the team in person</ButtonLink>
            </div>
          </div>
          <div>
            <a
              className={styles.blueprint}
              href={contactHref}
              data-team-reveal
              aria-label="Meet the people behind the ground-floor plan"
            >
              <FloorPlan />
              <span className={styles.sheetLabel}>Sheet A-101 · Ground floor</span>
              <span className={styles.planLinkText}>Meet the people behind these notes →</span>
            </a>
            <ol className={styles.notes} aria-label="Notes on the drawing">
              {notes.map((note) => (
                <li key={note.role} data-team-reveal style={{ color: note.color }}>
                  <span className={styles.noteRole}>{note.role}</span>
                  <p className={styles.noteText}>{note.lines.join(" ")}</p>
                  {"answer" in note && (
                    <p className={styles.noteAnswer}>↳ Architect: {note.answer}</p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

import { skills } from "@/lib/data";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Database, Monitor, Server, TestTube2, Wrench } from "lucide-react";

const skillIcons = {
  Frontend: Monitor,
  Backend: Server,
  Database,
  Testing: TestTube2,
  "Tools & Deployment": Wrench,
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section relative">
      <div className="section-inner">
        <Reveal>
          <h2 id="skills-title" className="mono-label text-cyan">
            Technical Skills
          </h2>
        </Reveal>
        <Reveal delay={0.05} className="mt-3">
          <p className="font-display text-3xl font-semibold tracking-tight text-ink-dark sm:text-4xl">
            Tools across the full product stack.
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-dark">
            A practical toolkit for building interfaces, APIs, databases, tests, and production deployments.
          </p>
        </Reveal>
        <div className="skills-grid mt-8">
          {skills.map((group, index) => (
            <Reveal
              key={group.group}
              delay={index * 0.05}
              className={`skill-group skill-group-${group.color}`}
            >
              <div className="skill-group-heading">
                {(() => {
                  const Icon = skillIcons[group.group as keyof typeof skillIcons];
                  return <Icon size={18} aria-hidden="true" />;
                })()}
                <h3>{group.group}</h3>
                <small>{group.items.length} skills</small>
              </div>
              <Stagger className="mt-5 flex flex-wrap gap-2" delay={0.045}>
                {group.items.map((item) => (
                  <StaggerItem key={item}>
                    <span className="skill-chip badge">
                      {item}
                    </span>
                  </StaggerItem>
                ))}
              </Stagger>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

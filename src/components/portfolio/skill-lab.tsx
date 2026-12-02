import { useState } from "react";
import { Bar, BarChart, Cell, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { useI18n } from "@/components/portfolio/language";

export function SkillLab() {
  const { t } = useI18n();
  const groups = t.skills.groups;
  const [active, setActive] = useState(0);
  const current = groups[active] ?? groups[0];
  const data = groups.map((group, index) => ({
    name: group.title,
    value: group.focus,
    fill: index === active ? "var(--color-cinnabar)" : "var(--color-line)",
  }));

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_18rem]">
      <div className="border border-line bg-paper-2 p-4 sm:p-6">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
              <XAxis type="number" domain={[0, 10]} hide />
              <YAxis
                type="category"
                dataKey="name"
                width={188}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--color-muted)", fontSize: 13 }}
              />
              <Bar dataKey="value" barSize={16} radius={0}>
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-2 text-sm text-muted">{t.skills.note}</p>
      </div>
      <div>
        <div className="grid grid-cols-2 gap-2">
          {groups.map((group, index) => (
            <button
              key={group.title}
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={`h-11 border px-3 text-sm ${
                index === active
                  ? "border-cinnabar bg-cinnabar text-on-cinnabar"
                  : "border-line bg-paper-2 text-ink"
              }`}
            >
              {group.title}
            </button>
          ))}
        </div>
        {current ? (
          <div className="mt-5 border border-line p-5">
            <p className="text-sm text-cinnabar">
              {current.focus}
              <span className="text-muted"> / 10</span>
            </p>
            <h3 className="mt-2 text-2xl">{current.title}</h3>
            <p className="mt-3 text-muted">{current.detail}</p>
            <p className="mt-4 text-sm">{current.items}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

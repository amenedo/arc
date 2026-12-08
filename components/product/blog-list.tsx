"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/brand/icon";
import { Tag } from "@/components/ui/system";

type Article = {
  path: string;
  minutes: number;
  meta: {
    title: string;
    description: string;
    tags: readonly string[];
    date: string;
    author?: string;
  };
};

export function BlogList({ entries }: { entries: readonly Article[] }) {
  const [tag, setTag] = useState("");
  const topics = [...new Set(entries.flatMap(({ meta }) => meta.tags))];
  const visible = tag ? entries.filter(({ meta }) => meta.tags.includes(tag)) : entries;
  return (
    <div className="blog-list">
      <label className="blog-filter">
        Tema
        <select value={tag} onChange={(event) => setTag(event.target.value)}>
          <option value="">Todos los temas</option>
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>
      <p className="sr-only" aria-live="polite">
        {visible.length} artículos
      </p>
      <ul className="blog-articles">
        {visible.map(({ path, meta, minutes }) => (
          <li key={path}>
            <Link href={path}>
              <div>
                <div className="cluster">
                  <span>{minutes} min de lectura</span>
                  {meta.tags.map((topic) => (
                    <Tag key={topic}>{topic}</Tag>
                  ))}
                </div>
                <h3>{meta.title}</h3>
                <p>{meta.description}</p>
              </div>
              <Icon name="arrow" />
            </Link>
            <div className="cluster blog-byline">
              {!meta.date.startsWith("[") && <time dateTime={meta.date}>{meta.date}</time>}
              {!meta.author?.startsWith("[") && meta.author}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

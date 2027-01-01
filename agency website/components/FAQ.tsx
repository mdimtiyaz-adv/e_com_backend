"use client";
import { Plus } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/lib/data";
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {faqs.map(([q, a], i) => (
        <div className={`faq-item ${open === i ? "open" : ""}`} key={q}>
          <button
            className="faq-q"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            {q}
            <Plus
              size={18}
              style={{
                transform: open === i ? "rotate(45deg)" : "none",
                transition: ".2s",
                color: "var(--accent)",
              }}
            />
          </button>
          <div className="faq-a">
            <p>{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import {
  DIETARY_LABELS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type DietaryTag,
  type MenuCategory,
} from "@/data/restaurant";
import styles from "./MenuExplorer.module.css";

interface MenuExplorerProps {
  initialCategory?: string;
}

const ALL_LABEL = "All";
const DIETARY_KEYS: DietaryTag[] = ["V", "VG", "GF", "DF"];

export default function MenuExplorer({ initialCategory }: MenuExplorerProps) {
  const validInitial =
    initialCategory &&
    MENU_CATEGORIES.includes(initialCategory as MenuCategory)
      ? (initialCategory as MenuCategory)
      : ALL_LABEL;

  const [activeCategory, setActiveCategory] = useState<MenuCategory | typeof ALL_LABEL>(
    validInitial
  );
  const [activeDietary, setActiveDietary] = useState<DietaryTag | null>(null);

  const visibleCategories = useMemo(() => {
    const targetCats =
      activeCategory === ALL_LABEL ? MENU_CATEGORIES : [activeCategory];

    return targetCats
      .map((cat) => {
        const items = MENU_ITEMS.filter((item) => {
          if (item.category !== cat) return false;
          if (activeDietary && !item.dietary?.includes(activeDietary)) return false;
          return true;
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [activeCategory, activeDietary]);

  return (
    <div>
      <div className={styles.controls}>
        <div
          className={styles.filterTabs}
          role="tablist"
          aria-label="Filter menu by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === ALL_LABEL}
            className={`${styles.tabBtn} ${activeCategory === ALL_LABEL ? styles.tabActive : ""}`}
            onClick={() => setActiveCategory(ALL_LABEL)}
          >
            All Courses
          </button>
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`${styles.tabBtn} ${activeCategory === category ? styles.tabActive : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={styles.subControls}>
          <div className={styles.dietaryFilters} aria-label="Filter by dietary preference">
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-text-muted-light)", marginRight: "0.3rem" }}>
              Dietary:
            </span>
            {DIETARY_KEYS.map((tag) => {
              const isSelected = activeDietary === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  className={`${styles.dietFilterBtn} ${isSelected ? styles.dietFilterActive : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => setActiveDietary(isSelected ? null : tag)}
                  title={DIETARY_LABELS[tag]}
                >
                  {DIETARY_LABELS[tag]} ({tag})
                </button>
              );
            })}
          </div>

          <span className="demo-note">
            Sample demonstration menu &amp; pricing.
          </span>
        </div>
      </div>

      {visibleCategories.length === 0 ? (
        <div className={styles.emptyState}>
          <h2 className={styles.emptyTitle}>No dishes match this filter</h2>
          <p className={styles.emptyText}>
            Try clearing the dietary selection or choosing another course category.
          </p>
          <button
            type="button"
            className={styles.resetBtn}
            onClick={() => {
              setActiveCategory(ALL_LABEL);
              setActiveDietary(null);
            }}
          >
            Show Full Menu
          </button>
        </div>
      ) : (
        visibleCategories.map(({ category, items }) => (
          <section
            key={category}
            id={category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
            className={styles.categoryBlock}
          >
            <div className={styles.categoryHeader}>
              <h2 className={styles.categoryTitle}>{category}</h2>
              <span className={styles.categoryCount}>
                {items.length} {items.length === 1 ? "Selection" : "Selections"}
              </span>
            </div>

            <div className={styles.menuGrid}>
              {items.map((item) => (
                <article key={item.id} className={styles.menuCard}>
                  {item.image && (
                    <div className={`img-frame ${styles.menuThumb}`}>
                      <img src={item.image} alt={item.name} />
                    </div>
                  )}
                  <div className={styles.itemTop}>
                    <h3 className={styles.itemName}>{item.name}</h3>
                    <span className={styles.itemPrice}>${item.price}</span>
                  </div>
                  <p className={styles.itemDesc}>{item.description}</p>
                  <div className={styles.itemFooter}>
                    {item.badge && (
                      <span className={styles.featuredBadge}>
                        <Sparkles size={11} aria-hidden="true" />
                        {item.badge}
                      </span>
                    )}
                    {item.dietary && (
                      <div className="dietary-list">
                        {item.dietary.map((tag) => (
                          <span
                            key={tag}
                            className="dietary-tag"
                            title={DIETARY_LABELS[tag]}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NODE_COUNT = 63;
const CATEGORIES = [
  { id: "sales", label: "Sales", color: "#8385f6", angle: 90 },
  { id: "support", label: "Support", color: "#b18cf5", angle: 210 },
  { id: "product", label: "Product", color: "#7dd3fc", angle: 330 },
];
const CLUSTER_RADIUS = 92;
const PACK_RADIUS = 36;

function seedNodes() {
  const nodes = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const category = CATEGORIES[i % CATEGORIES.length];
    nodes.push({
      id: i,
      category,
      scattered: {
        x: (Math.random() - 0.5) * 300,
        y: (Math.random() - 0.5) * 220,
      },
      size: 5 + Math.random() * 5,
    });
  }
  return nodes;
}

function clusterPosition(node, indexInCategory, totalInCategory) {
  const rad = (node.category.angle * Math.PI) / 180;
  const cx = Math.cos(rad) * CLUSTER_RADIUS;
  const cy = Math.sin(rad) * CLUSTER_RADIUS;
  const packAngle = (indexInCategory / totalInCategory) * Math.PI * 2 * 2.4;
  const packR = PACK_RADIUS * Math.sqrt(indexInCategory / totalInCategory);
  return { x: cx + Math.cos(packAngle) * packR, y: cy + Math.sin(packAngle) * packR };
}

export default function SignatureInteraction() {
  const [organized, setOrganized] = useState(false);
  // Random node positions must only exist on the client: generating them
  // during render would make the server's HTML and the client's first
  // render disagree (Math.random() gives different values each time it
  // runs), which is exactly what was causing the hydration mismatch.
  // Starting empty and filling in after mount keeps server and client
  // identical until this effect runs.
  const [nodes, setNodes] = useState([]);

  useEffect(() => {
    setNodes(seedNodes());
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = {};
    nodes.forEach((n) => {
      counts[n.category.id] = (counts[n.category.id] || 0) + 1;
    });
    return counts;
  }, [nodes]);

  const nodesWithClusterPositions = useMemo(() => {
    const trackers = {};
    return nodes.map((node) => {
      trackers[node.category.id] = (trackers[node.category.id] || 0) + 1;
      const idx = trackers[node.category.id] - 1;
      const total = categoryCounts[node.category.id];
      return { ...node, clustered: clusterPosition(node, idx, total) };
    });
  }, [nodes, categoryCounts]);

  return (
    <section className="relative bg-ink px-6 py-24 md:py-36">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-14 max-w-2xl text-center"
      >
        <span className="text-xs font-medium uppercase tracking-[0.25em] text-accent">
          Signature Interaction
        </span>
        <h2 className="mt-4 text-3xl font-semibold text-paper md:text-4xl">
          Cause the transformation yourself.
        </h2>
        <p className="mt-4 text-paper/60">
          This is the one moment you drive, not just watch. Click the cluster.
        </p>
      </motion.div>

      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <button
          type="button"
          onClick={() => setOrganized((v) => !v)}
          className="relative h-[340px] w-[340px] cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={
            organized
              ? "Scatter the signals back to raw"
              : "Organize the signals into categories"
          }
        >
          <div className="absolute inset-0">
            {nodesWithClusterPositions.map((node) => {
              const target = organized ? node.clustered : node.scattered;
              return (
                <motion.span
                  key={node.id}
                  className="absolute left-1/2 top-1/2 rounded-full"
                  style={{
                    width: node.size,
                    height: node.size,
                    backgroundColor: node.category.color,
                    marginLeft: -node.size / 2,
                    marginTop: -node.size / 2,
                  }}
                  animate={{
                    x: target.x,
                    y: target.y,
                    opacity: organized ? 0.95 : 0.5,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 55,
                    damping: 13,
                    delay: (node.id % 12) * 0.012,
                  }}
                />
              );
            })}
          </div>

          <AnimatePresence>
            {organized &&
              CATEGORIES.map((cat) => {
                const rad = (cat.angle * Math.PI) / 180;
                const lx = Math.cos(rad) * CLUSTER_RADIUS;
                const ly = Math.sin(rad) * CLUSTER_RADIUS + PACK_RADIUS + 20;
                return (
                  <motion.span
                    key={cat.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.35, duration: 0.4 }}
                    className="pointer-events-none absolute left-1/2 top-1/2 whitespace-nowrap text-xs font-medium uppercase tracking-widest"
                    style={{
                      transform: `translate(calc(-50% + ${lx}px), calc(-50% + ${ly}px))`,
                      color: cat.color,
                    }}
                  >
                    {cat.label}
                  </motion.span>
                );
              })}
          </AnimatePresence>
        </button>

        <p className="mt-10 text-sm text-paper/40">
          {organized
            ? "Click to scatter back to raw signal."
            : "Click to organize."}
        </p>
      </div>
    </section>
  );
}

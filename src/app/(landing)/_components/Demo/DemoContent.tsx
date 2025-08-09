"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function DemoClientContent() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleValidate = async () => {
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/suggestion", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: `Validate this startup idea: ${idea}`,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to validate idea");
      }

      const { data } = await response.json();
      setResult(data.choices?.[0]?.message?.content || "No response from AI");
    } catch (error) {
      console.error("Error:", error);
      setResult("Error: Failed to validate idea. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="text-4xl font-bold mb-4 text-gray-900"
      >
        Try the Demo
      </motion.h2>

      <motion.p
        variants={fadeUp}
        custom={1}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="text-gray-600 mb-8"
      >
        Describe your startup idea and let AI validate it instantly.
      </motion.p>

      <motion.div
        variants={fadeUp}
        custom={2}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <Textarea
          className="w-full max-w-xl mx-auto mb-4 resize-none min-h-[120px] bg-white/70 backdrop-blur border border-border focus-visible:ring-primary/40 transition-shadow"
          placeholder="Describe your startup idea here..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
        />
      </motion.div>

      <motion.div
        variants={fadeUp}
        custom={3}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <Button
          onClick={handleValidate}
          disabled={loading || !idea}
          className="mt-2"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin mr-2 h-4 w-4" />
              Evaluating...
            </>
          ) : (
            "Validate Idea"
          )}
        </Button>
      </motion.div>

      {result && (
        <motion.pre
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-8 bg-gray-50 border border-border text-left text-gray-800 p-6 rounded-xl shadow-inner whitespace-pre-wrap"
        >
          {result.split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              {word + " "}
            </motion.span>
          ))}
        </motion.pre>
      )}
    </>
  );
}

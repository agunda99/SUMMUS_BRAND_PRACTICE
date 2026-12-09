"use client";
import { useState } from "react";
import type { LayerSlug } from "@/types";
import { DIAGNOSTIC_QUESTIONS } from "@/lib/content/questions";
import { scoreDiagnostic } from "@/lib/diagnostic";
import { FRAMEWORK_LAYERS } from "@/lib/content/framework";
import { Button } from "@/components/ui/Button";
import { Radar } from "@/components/diagnostic/Radar";

export function Quiz() {
  const [answers, setAnswers] = useState<Partial<Record<LayerSlug, number>>>({});
  const [submitted, setSubmitted] = useState(false);
  const count = Object.keys(answers).length;
  const progress = count / DIAGNOSTIC_QUESTIONS.length * 100;
  const result = submitted ? scoreDiagnostic(answers as Record<LayerSlug, number>) : null;
  return <div>
    <div className="mb-8" aria-label={`${count} of ${DIAGNOSTIC_QUESTIONS.length} questions answered`}><div className="mb-2 flex justify-between text-sm"><span>Progress</span><span>{count}/{DIAGNOSTIC_QUESTIONS.length}</span></div><div className="h-2 overflow-hidden rounded-full bg-charcoal/10"><div className="h-full bg-blue transition-all" style={{width:`${progress}%`}} /></div></div>
    {!submitted && <p className="mb-6 text-lg leading-8 text-charcoal/75">Rate each statement from <strong>1 (not true)</strong> to <strong>5 (very true)</strong>. Answer quickly and go with your first instinct.</p>}
    {!submitted ? <form onSubmit={(event) => { event.preventDefault(); if (count === DIAGNOSTIC_QUESTIONS.length) setSubmitted(true); }}>
      <div className="space-y-5">{DIAGNOSTIC_QUESTIONS.map((question, index) => <fieldset key={question.id} className="rounded-sm border border-charcoal/10 p-5 sm:p-6">
        <legend className="px-2 text-base font-semibold"><span className="mr-2 text-gold-ink">{String(index+1).padStart(2,"0")}</span>{question.question}</legend>
        <div className="mt-4 grid grid-cols-5 gap-2">{[1,2,3,4,5].map((value) => <label key={value} className="cursor-pointer"><input className="peer sr-only" type="radio" name={question.id} value={value} checked={answers[question.layer]===value} onChange={() => setAnswers((current) => ({...current,[question.layer]:value}))} /><span className="flex min-h-12 items-center justify-center rounded-sm border border-charcoal/15 text-sm font-bold peer-checked:border-blue peer-checked:bg-blue peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue">{value}</span></label>)}</div>
        <div className="mt-2 flex justify-between text-xs text-charcoal/65"><span>Not true</span><span>Very true</span></div>
      </fieldset>)}</div>
      <button type="submit" disabled={count < DIAGNOSTIC_QUESTIONS.length} className="mt-6 min-h-12 rounded-sm bg-blue px-6 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">See my result</button>
    </form> : result && <div aria-live="polite" className="rise rounded-md border border-blue/20 bg-[#edf4f8] p-6 sm:p-10">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue">{result.band} · {result.score} out of 40</p>
          <h2 className="mt-3 font-serif text-4xl text-charcoal">{result.headline}</h2>
          <p className="mt-4 text-lg leading-8 text-charcoal/75">{result.body}</p>
        </div>
        <Radar points={FRAMEWORK_LAYERS.map((layer) => ({ label: layer.title, value: answers[layer.slug] ?? 1 }))} />
      </div>
      <h3 className="mt-8 font-semibold">What to do next</h3>
      <ul className="mt-4 space-y-3">{result.nextSteps.map((step) => <li key={step} className="flex gap-3 leading-7 text-charcoal/75"><span aria-hidden="true" className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-blue text-xs font-bold text-white">✓</span>{step}</li>)}</ul>
      <h3 className="mt-8 font-semibold">Recommended layers</h3><div className="mt-3 flex flex-wrap gap-2">{result.recommendedLayers.map((slug) => { const layer = FRAMEWORK_LAYERS.find((item) => item.slug === slug); return layer ? <Button key={slug} href={`/framework/${slug}`} variant="secondary">{layer.title}</Button> : null; })}</div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href={`/contact?interest=${result.recommendedLayers[0] ?? "all"}`}>Discuss this result</Button>
        <button type="button" onClick={() => { setAnswers({}); setSubmitted(false); }} className="inline-flex min-h-11 items-center justify-center rounded-sm border border-charcoal/25 px-5 py-3 text-sm font-semibold text-charcoal transition hover:border-blue hover:text-blue">Retake the check</button>
      </div>
    </div>}
  </div>;
}

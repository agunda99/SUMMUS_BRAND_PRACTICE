import type { TieBreakRule } from "@/types";
interface Props { rules: TieBreakRule[]; }
export function RulesTable({ rules }: Props) {
  return <div>
    <div className="hidden overflow-hidden rounded-sm border border-charcoal/10 md:block"><table className="w-full text-left"><thead className="bg-blue text-white"><tr><th className="p-4">Topic</th><th className="p-4">Decision lives in</th><th className="p-4">Other layers receive</th></tr></thead><tbody>{rules.map((rule,index)=><tr key={rule.topic} className={index%2?"bg-[#f7f7f5]":"bg-white"}><td className="p-4 font-semibold">{rule.topic}</td><td className="p-4">{rule.livesIn}</td><td className="p-4">{rule.receives}</td></tr>)}</tbody></table></div>
    <div className="grid gap-3 md:hidden">{rules.map((rule)=><article key={rule.topic} className="rounded-sm border border-charcoal/10 p-5"><h2 className="font-serif text-xl">{rule.topic}</h2><p className="mt-3 text-sm"><strong>Lives in:</strong> {rule.livesIn}</p><p className="mt-2 text-sm"><strong>Receives:</strong> {rule.receives}</p></article>)}</div>
  </div>;
}

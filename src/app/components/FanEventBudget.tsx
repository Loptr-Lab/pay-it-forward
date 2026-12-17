"use client";
import {useState} from "react";

const fields = [
  ["tickets","Tickets sold",60],
  ["price","Net ticket revenue per ticket ($)",15],
  ["merch","Authorized merchandise receipts, net of sales tax ($)",200],
  ["venue","Venue and production costs ($)",250],
  ["artist","Artist guaranteed fee ($)",350],
  ["fan","Organizer fixed fee ($)",100],
  ["expenses","Organizer approved expenses ($)",50],
  ["merchCost","Merchandise costs ($)",100],
  ["other","Other costs, permits, insurance and reserves ($)",0],
] as const;
type Key = typeof fields[number][0];
const initial = Object.fromEntries(fields.map(([key,,value])=>[key,String(value)])) as Record<Key,string>;
const money = (value:number) => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(value);
export default function FanEventBudget(){
 const [values,setValues]=useState(initial);
 const amounts=Object.fromEntries(fields.map(([key])=>[key,Number(values[key])])) as Record<Key,number>;
 const valid=fields.every(([key])=>values[key].trim()!==""&&Number.isFinite(amounts[key])&&amounts[key]>=0&&amounts[key]<=100000000)&&Number.isInteger(amounts.tickets);
 const receipts=amounts.tickets*amounts.price+amounts.merch;
 const costs=amounts.venue+amounts.artist+amounts.fan+amounts.expenses+amounts.merchCost+amounts.other;
 const breakEven=amounts.price>0?Math.max(0,Math.ceil((costs-amounts.merch)/amounts.price)):null;
 return <section id="event-budget" className="editorial-card editorial-card-spaced" aria-labelledby="event-budget-title">
 <h3 id="event-budget-title">Try a small event budget</h3>
 <p>Hypothetical USD example, not a booking quote. Include all costs, local taxes and reserves. Merchandise belongs in this shared budget only with the artist’s written consent. Artist fees are placeholders, not minimum rates.</p>
 <div className="builder-panel"><div className="builder-fields">{fields.map(([key,label])=><label key={key} className="builder-field">{label}<input type="number" min="0" max="100000000" step={key==="tickets"?1:0.01} inputMode={key==="tickets"?"numeric":"decimal"} value={values[key]} onChange={e=>setValues(old=>({...old,[key]:e.target.value}))}/></label>)}</div>
 <button className="button secondary" type="button" onClick={()=>setValues({...initial})}>RESET EXAMPLE</button>
 <div role="status" aria-live="polite" aria-atomic="true">{valid?<dl><dt>Authorized receipts</dt><dd>{money(receipts)}</dd><dt>Total budgeted costs</dt><dd>{money(costs)}</dd><dt>Organizer fee and expense reimbursement (included above)</dt><dd>{money(amounts.fan+amounts.expenses)}</dd><dt>Remaining event balance</dt><dd>{money(receipts-costs)} {receipts<costs?"(shortfall to cover)":""}</dd><dt>Break-even tickets</dt><dd>{breakEven===null?"No ticket revenue: compare other receipts with costs.":breakEven}</dd></dl>:<p>Enter a nonnegative amount in each field and a whole number of tickets. Blank or invalid entries cannot be calculated.</p>}</div></div>
 <p className="builder-note">Nothing is saved or sent. A projected surplus is not spendable cash; settle actual receipts, refunds and contracted fees. Donations are excluded. Do not book a show or incur expenses based on this estimate.</p>
 </section>;
}

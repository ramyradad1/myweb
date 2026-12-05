'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import styles from '@/app/tools/vpn-comparison/page.module.css';
import { PAID_CONTEXT, VPN_ARTICLE_SLUG, VPN_CHECKED_ON, VPN_PLANS, VPN_VS_PAID_SLUG } from '@/lib/vpn-plans';

type SortKey = 'data' | 'name';

const QUIZ_PICKS: Record<string, { plan: string; why: string }> = {
  'hide.me Free': {
    plan: 'hide.me Free',
    why: 'It is the only plan on this list with unlimited data and no sign-up at all - the article says so explicitly.',
  },
  'Proton VPN Free': {
    plan: 'Proton VPN Free',
    why: 'Unlimited data with no speed limits and no ads. Caveat from the article: its page does not state the free-plan device count or server choice.',
  },
  'Windscribe Free': {
    plan: 'Windscribe Free',
    why: 'Unlimited devices on one account with a 10 GB monthly cap - the standout if you want one account across a phone, laptop and tablet.',
  },
  'TunnelBear': {
    plan: 'TunnelBear',
    why: 'Its free tier is pitched for exactly this: "Testing and limited usage". For ongoing use, the other plans state clearer terms.',
  },
  'PrivadoVPN Free': {
    plan: 'PrivadoVPN Free',
    why: 'A clear 10 GB every 30 days on one device. Simple terms, and free emergency servers if you run out.',
  },
};

export default function VpnComparisonTool() {
  const [unlimitedOnly, setUnlimitedOnly] = useState(false);
  const [noSignupOnly, setNoSignupOnly] = useState(false);
  const [unlimitedDevicesOnly, setUnlimitedDevicesOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>('data');
  const [need, setNeed] = useState('');
  const [devices, setDevices] = useState('');
  const [account, setAccount] = useState('');

  const plans = useMemo(() => {
    let list = [...VPN_PLANS];
    if (unlimitedOnly) list = list.filter((p) => p.dataGb === null);
    if (noSignupOnly) list = list.filter((p) => p.noSignup);
    if (unlimitedDevicesOnly) list = list.filter((p) => p.unlimitedDevices);
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => (a.dataGb === null ? 0 : a.dataGb === -1 ? 2 : 1) - (b.dataGb === null ? 0 : b.dataGb === -1 ? 2 : 1));
    return list;
  }, [unlimitedOnly, noSignupOnly, unlimitedDevicesOnly, sort]);

  const recommendation = useMemo(() => {
    if (!need || !devices || !account) return null;
    const score: Record<string, number> = {};
    const add = (plan: string, n: number) => { score[plan] = (score[plan] || 0) + n; };
    if (account === 'none' && need === 'unlimited') add('hide.me Free', 3);
    if (need === 'unlimited' && account === 'ok') add('Proton VPN Free', 2);
    if (devices === 'many') add('Windscribe Free', 3);
    if (need === 'testing') add('TunnelBear', 3);
    if (need === '10gb' && devices === 'one') add('PrivadoVPN Free', 2);
    if (need === 'unlimited') add('hide.me Free', 1);
    const best = Object.entries(score).sort((a, b) => b[1] - a[1])[0];
    return best ? QUIZ_PICKS[best[0]] : null;
  }, [need, devices, account]);

  return (
    <div>
      <section className={styles.quiz} aria-label="Find the best free VPN for you">
        <h2>Find the best free VPN for you</h2>
        <p>Three questions - the same logic as the comparison article, nothing added.</p>
        <div className={styles.quizGrid}>
          <label>
            How much data do you need?
            <select value={need} onChange={(e) => setNeed(e.target.value)}>
              <option value="">Choose...</option>
              <option value="unlimited">Unlimited</option>
              <option value="10gb">About 10 GB a month is fine</option>
              <option value="testing">Just trying a VPN out</option>
            </select>
          </label>
          <label>
            How many devices?
            <select value={devices} onChange={(e) => setDevices(e.target.value)}>
              <option value="">Choose...</option>
              <option value="many">Lots - phone, laptop, tablet</option>
              <option value="one">Just one</option>
              <option value="any">Does not matter</option>
            </select>
          </label>
          <label>
            Do you want to create an account?
            <select value={account} onChange={(e) => setAccount(e.target.value)}>
              <option value="">Choose...</option>
              <option value="none">No, none at all</option>
              <option value="ok">A free account is fine</option>
              <option value="any">Does not matter</option>
            </select>
          </label>
        </div>
        {recommendation && (
          <p className={styles.recommendation}>
            <strong>Best fit: {recommendation.plan}.</strong> {recommendation.why}
          </p>
        )}
      </section>

      <section aria-label="Filter and sort">
        <div className={styles.filters}>
          <label><input type="checkbox" checked={unlimitedOnly} onChange={(e) => setUnlimitedOnly(e.target.checked)} /> Unlimited data only</label>
          <label><input type="checkbox" checked={noSignupOnly} onChange={(e) => setNoSignupOnly(e.target.checked)} /> No sign-up required</label>
          <label><input type="checkbox" checked={unlimitedDevicesOnly} onChange={(e) => setUnlimitedDevicesOnly(e.target.checked)} /> Unlimited devices</label>
          <label>
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              <option value="data">Most data first</option>
              <option value="name">Name A-Z</option>
            </select>
          </label>
        </div>
      </section>

      <section aria-label="Comparison table">
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr><th>Free plan</th><th>Monthly data</th><th>Devices</th><th>Locations</th><th>Account needed</th><th>Notes</th></tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.name}>
                  <td><strong>{p.name}</strong></td>
                  <td>{p.data}</td>
                  <td>{p.devices}</td>
                  <td>{p.locations}</td>
                  <td>{p.account}</td>
                  <td>{p.notes}</td>
                </tr>
              ))}
              {plans.length === 0 && (
                <tr><td colSpan={6}>No plan matches those filters. Clear a filter to see all five.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <p className={styles.checkedOn}>
          Checked on {VPN_CHECKED_ON} from each vendor page. Where a page was silent, the cell says
          Not stated instead of guessing. This page is part of a monthly check: if a plan changes, the
          table and the date will be updated. Full detail in the{' '}
          <Link href={`/articles/${VPN_ARTICLE_SLUG}`}>Top 5 Free VPN Plans Compared (2026)</Link> article.
        </p>
      </section>

      <section className={styles.paidBox} aria-label="What a paid VPN costs">
        <h2>What if free is not enough?</h2>
        <p>
          From our <Link href={`/articles/${VPN_VS_PAID_SLUG}`}>Free VPN vs Paid VPN</Link> guide
          (Security.org 2026 price guide): paid VPNs cost {PAID_CONTEXT.monthly} on a monthly plan,{' '}
          {PAID_CONTEXT.oneYear} on a one-year plan, and {PAID_CONTEXT.twoYear} on a two-year plan.{' '}
          {PAID_CONTEXT.note}
        </p>
      </section>
    </div>
  );
}

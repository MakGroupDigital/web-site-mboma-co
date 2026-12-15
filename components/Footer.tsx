
import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { BRAND_SLOGAN } from '../constants';
import { quickNavigation } from '../data/navigation.mjs';

const linkStyle = 'block rounded py-2 text-sm leading-snug text-[#E3EDDF] underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CBDFBC]';

export default function Footer() {
  return <footer className="bg-[#213424] text-white">
    <div className="mx-auto max-w-[1500px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="grid gap-8 border-b border-white/15 pb-9 md:grid-cols-2">
        <div>
          <Link to="/" className="inline-block rounded focus-visible:outline focus-visible:outline-2"><Logo variant="white" size="md" /></Link>
          <p className="mt-5 max-w-md font-serif italic text-[#E3EDDF]">« {BRAND_SLOGAN} »</p>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-bold">Contact à Kinshasa</h2>
          <address className="not-italic text-[#E3EDDF]">
            <p>16 Avenue Adama, Kinshasa, République démocratique du Congo</p>
            <div className="mt-2 flex flex-wrap gap-x-6">
              <a className={linkStyle} href="mailto:co@mboma.org">co@mboma.org</a>
              <a className={linkStyle} href="tel:+243978324865">+243 978 324 865</a>
            </div>
          </address>
        </div>
      </div>
      <nav aria-label="Liens utiles et accès rapides" className="py-9">
        <h2 className="mb-5 text-2xl font-bold">Liens utiles et accès rapides</h2>
        <ul className="mb-8 flex flex-wrap gap-x-6 border-b border-white/15 pb-5">
          {quickNavigation[0].links.map(({path,label}) => <li key={path}><Link className={linkStyle} to={path}>{label}</Link></li>)}
        </ul>
        <div className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {quickNavigation.slice(1).map(group => <details key={group.title} className="rounded-lg border border-white/20 bg-white/5 px-4">
            <summary className="cursor-pointer rounded py-3 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#CBDFBC]">{group.title}</summary>
            <ul className="border-t border-white/15 pb-2 pt-1">{group.links.map(({path,label}) => <li key={path}><Link className={linkStyle} to={path}>{label}</Link></li>)}</ul>
          </details>)}
        </div>
      </nav>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-sm text-[#D3E2CD]">
        <p>© {new Date().getFullYear()} MboMa &amp; Co. Tous droits réservés.</p>
        <a className={linkStyle} href="/sitemap.xml">Plan du site (XML)</a>
      </div>
    </div>
  </footer>;
}

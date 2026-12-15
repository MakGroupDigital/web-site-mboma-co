
import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';

const primary = [
  ['Domaines', '/domaines'], ['Expertises', '/expertises'], ['Institution', '/institution'],
  ['Rapports', '/rapports'], ['Partenaires', '/technology-partnership-program']
];
const secondary = [['Vision et valeurs', '/vision'], ['Architecture', '/architecture'], ['Masterclass', '/masterclass']];
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#44602D]';
const action = 'inline-flex min-h-11 items-center justify-center rounded-md px-4 text-sm font-bold ' + focus;

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const navLink = ([label, path]: string[]) => (
    <Link key={path} to={path} onClick={close} aria-current={pathname === path ? 'page' : undefined}
      className={'block rounded px-3 py-3 text-sm font-semibold ' + focus + (pathname === path ? ' bg-[#E8F0E0] text-[#284421]' : ' text-[#26352A] hover:bg-[#F1F5ED]')}>{label}</Link>
  );

  return <header className="fixed inset-x-0 top-0 z-50 border-b border-[#E2E8DD] bg-white text-[#26352A] shadow-sm">
    <a href="#contenu-principal" className="sr-only rounded bg-white p-3 text-[#223621] focus:not-sr-only focus:absolute focus:left-3 focus:top-2 focus:z-10">Aller au contenu</a>
    <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-3 px-4 sm:px-6 xl:px-10">
      <Link to="/" aria-label="MboMa & Co., accueil" onClick={close} className={'shrink-0 rounded ' + focus}><Logo size="sm" /></Link>
      <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 lg:flex xl:gap-2">{primary.map(navLink)}</nav>
      <div className="flex shrink-0 items-center gap-2">
        <a href="mailto:co@mboma.org" className={action + ' hidden border border-[#BECDB6] hover:bg-[#F1F5ED] sm:inline-flex'}>Contact</a>
        <Link to="/audit-informatique-kinshasa" onClick={close} className={action + ' hidden bg-[#36552B] text-white hover:bg-[#274122] md:inline-flex'}>Audit gratuit</Link>
        <button ref={trigger} type="button" aria-expanded={open} aria-controls="menu-navigation"
          onClick={() => setOpen(value => !value)} className={action + ' gap-2 border border-[#BECDB6] hover:bg-[#F1F5ED]'}>
          <span className="hidden sm:inline">{open ? 'Fermer' : 'Menu'}</span>
          <span className="sr-only sm:hidden">{open ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
      </div>
    </div>
    <nav id="menu-navigation" aria-label="Tous les accès" hidden={!open} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#E2E8DD] bg-white">
      <div className="mx-auto grid max-w-[1500px] gap-5 px-4 py-4 sm:grid-cols-2 sm:px-6 xl:px-10">
        <div className="space-y-1"><p className="px-3 text-xs font-bold uppercase tracking-widest text-[#486241]">Le site</p>{primary.map(navLink)}</div>
        <div className="space-y-1"><p className="px-3 text-xs font-bold uppercase tracking-widest text-[#486241]">Accès utiles</p>{secondary.map(navLink)}
          {navLink(['Réserver un audit', '/audit-booking'])}
          <a href="mailto:co@mboma.org" className={'block rounded px-3 py-3 text-sm font-semibold hover:bg-[#F1F5ED] ' + focus}>Nous contacter</a>
        </div>
      </div>
    </nav>
  </header>;
}

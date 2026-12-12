import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/trips';
import { TripForm } from '@/components/trip-form';
export const Route=createFileRoute('/loo-reis')({head:()=>pageHead('Algata oma reis'),component:Create});
function Create(){return <div className="container page-content"><span className="eyebrow">IGAL REISIL ON ALGATAJA</span><h1>Sinu idee. Meie korraldus.</h1><p className="page-lead">Pane oma reisiidee kirja ja kutsu seltskond kaasa.</p><TripForm/></div>;}

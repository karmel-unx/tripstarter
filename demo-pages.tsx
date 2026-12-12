import {Link,useParams} from '@tanstack/react-router';
import {allTrips} from './lib/trips.functions';
import {TripCard} from './components/trip-ui';
export function DemoMine(){return <div className="container page-content"><h1>Minu reisid</h1><p>Ainult selles brauseris loodud reisid.</p><div className="trip-grid">{allTrips().filter(t=>!t.is_demo).map(t=><TripCard key={t.id} trip={t}/>)}</div><Link to="/loo-reis" className="btn btn-yellow">Algata reis</Link></div>}
export function DemoInvite(){const {id}=useParams({strict:false}) as {id:string};const t=allTrips().find(t=>t.id===id);return <div className="container page-content"><h1>Reisikutse</h1><p>{t?.name??'Reis puudub'}</p><p>Uued reisid on nähtavad ainult selles brauseris. Jagamine eri seadmete vahel pole veel ühendatud.</p><button className="btn btn-blue" onClick={()=>navigator.clipboard.writeText(`${location.origin}${location.pathname}#/reis/${id}`)}>Kopeeri näidislink</button></div>}
export function DemoAdmin(){return <div className="container page-content"><h1>Haldusvaade</h1><p>Haldusõigused ja ühine andmebaas pole veel ühendatud.</p></div>}

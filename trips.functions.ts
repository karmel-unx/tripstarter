import {tripSchema,interestSchema,type Trip} from './trips';
const seeds:Trip[] = [
 ...[['11111111-1111-4111-8111-111111111111','Madeira, Portugal','Madeira mägede kutse','2027-05-15','2027-05-22',890,12,'Matkamine','madeira',8],['22222222-2222-4222-8222-222222222222','Toscana, Itaalia','Toscana maitsed ja päike','2027-06-08','2027-06-13',1150,10,'Gurmee','tuscany',6],['33333333-3333-4333-8333-333333333333','Pariis, Prantsusmaa','Pariis kunsti ja kultuuri rütmis','2027-04-22','2027-04-26',690,8,'Kultuur','paris',5]].map(([id,destination,name,start_date,end_date,budget,group_size,category,image_key,interest])=>({id,destination,name,start_date,end_date,budget,group_size,category,image_key,interest,demo_interest:interest,is_demo:true,owner_id:null,visibility:'public',status:'approved',description:'Avasta sihtkohta koos toreda seltskonnaga. Väljamõeldud näidisreis.',created_at:'2026-12-12'} as Trip))];
const key='tripstarter-pages-v1';
export function allTrips():Trip[]{try{return JSON.parse(localStorage.getItem(key)??'null')??seeds;}catch{return seeds;}}
function save(t:Trip[]){localStorage.setItem(key,JSON.stringify(t));}
export async function listTrips(){return allTrips().filter(t=>t.visibility==='public');}
export async function getTrip({data}:{data:{id:string}}){return allTrips().find(t=>t.id===data.id)??null;}
export async function registerInterest({data}:{data:unknown}){const d=interestSchema.parse(data);const t=allTrips();const row=t.find(x=>x.id===d.trip_id);if(!row||row.interest>=row.group_size)throw Error('Grupp täis');row.interest++;save(t);return {success:true};}
export async function createTrip({data}:{data:unknown}){const d=tripSchema.parse(data);const row:Trip={...d,id:crypto.randomUUID(),owner_id:null,created_at:new Date().toISOString(),status:'approved',image_key:d.category==='Gurmee'?'tuscany':d.category==='Kultuur'?'paris':'madeira',demo_interest:0,interest:1,is_demo:false};save([...allTrips(),row]);return row;}
export async function editTrip({data}:{data:{id:string,trip:unknown}}){const t=allTrips();const row=t.find(x=>x.id===data.id);if(!row)throw Error('Puudub');Object.assign(row,tripSchema.parse(data.trip));save(t);return row;}

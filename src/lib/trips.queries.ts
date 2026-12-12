import { queryOptions } from '@tanstack/react-query';
import { listTrips,getTrip } from './trips.functions';
import { notFound } from '@tanstack/react-router';
export const tripsQuery = () => queryOptions({queryKey:['trips'],queryFn:()=>listTrips(),staleTime:30000});
export const tripQuery = (id:string) => queryOptions({queryKey:['trips',id],queryFn:async()=>{const trip=await getTrip({data:{id}});if(!trip)throw notFound();return trip;},staleTime:10000});

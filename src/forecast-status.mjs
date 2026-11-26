export function forecastStatus({phase,data,currentStatus}){
 if(phase==='loading')return 'loading';
 if(phase==='error')return 'unavailable';
 if(phase!=='ready'||!data)return 'loadRequired';
 if(currentStatus==='unavailable')return 'unavailable';
 if(currentStatus==='cached-old')return 'old';
 if(currentStatus==='partial')return 'partial';
 return data.fromCache?'cached':'connected';
}

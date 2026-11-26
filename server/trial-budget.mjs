// Proposed finite trial budget. Not wired into production until explicitly approved.
// One immutable global slot per permitted request, shared across all instances.
// Never delete/release a claimed slot: timeouts and rejected outputs still spend a request.
// Single validation used by both the function entry point and the budget, so an invalid config can never look enabled.
export function isValidTrialConfig({campaign,limit,expiresAt,allowedUserId},now=Date.now()){return /^trial-[a-z0-9-]{6,60}$/.test(campaign||'')&&Number.isInteger(limit)&&limit>=1&&limit<=10&&Number.isFinite(expiresAt)&&expiresAt>now&&typeof allowedUserId==='string'&&allowedUserId.length>0}
export function createTrialBudget({store,campaign,limit,expiresAt,allowedUserId,now=()=>Date.now()}){
 if(!store||typeof store.setJSON!=='function'||!/^trial-[a-z0-9-]{6,60}$/.test(campaign)||!Number.isInteger(limit)||limit<1||limit>10||!Number.isFinite(expiresAt)||!allowedUserId)throw Error('Invalid approved trial configuration');
 return async identity=>{
  if(identity?.id!==allowedUserId||now()>=expiresAt)return {allowed:false,reason:'not-approved'};
  try{
   for(let i=0;i<limit;i++){
    // Contains no email, routine, location, generated text or credential.
    const result=await store.setJSON(`${campaign}/slot-${i}`,{claimedAt:now()},{onlyIfNew:true});
    if(result?.modified===true)return {allowed:true,slot:i};
    if(result?.modified!==false)return {allowed:false,reason:'budget-unavailable'};
   }
   return {allowed:false,reason:'budget-exhausted'};
  }catch{return {allowed:false,reason:'budget-unavailable'}}
 };
}

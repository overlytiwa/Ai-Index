const url = 'https://huggingface.co/OpenMOSS-Team/';
const make = (id,title,model,score,count,detail,scope) => ({
  id,title,categories:['robotics'],metric:'Success rate (%)',lower:false,
  scope:scope+' These are publisher-reported simulator results, not separate independent replications or proof of performance on physical robots.',
  source:url+model,sources:[],kind:'Publisher-reported simulation evaluation',checked:'2026-12-28',snapshot:null,
  rows:[[model,'openmoss-team-'+model.toLowerCase(),score,null,detail,url+model,'Publisher-reported','2026-12-28',null,count]]
});
export default [
  make('openmoss-eta-rl-clean-mcp','ETA-RL-27B — Clean MCP simulation aggregate','ETA-RL-27B',79.27,2190,'1,736 of 2,190 successful trials; BF16 step 436','Aggregate across six test environments with the publisher’s Clean MCP setup.'),
  make('openmoss-eta-rl-vlabench','ETA-RL-27B — unseen VLABench','ETA-RL-27B',76,250,'190 of 250 successful trials','Held-out VLABench simulation; distinct task set from the Clean MCP aggregate.'),
  make('openmoss-eta0-simulation','ETA0-27B — simulation aggregate','ETA0-27B',79.79,1638,'1,307 of 1,638 successful trials','Aggregate across the publisher’s LIBERO, LIBERO-Pro and RoboCasa tasks. This suite differs from the ETA-RL Clean MCP aggregate, so the numbers are not directly comparable.'),
];

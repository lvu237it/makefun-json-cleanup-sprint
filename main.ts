import fs from 'node:fs';

const code = `const fs=require('fs');
// Read JSON array from stdin, keep first record per id, sort by numeric id.
const records=JSON.parse(fs.readFileSync(0,'utf8'));
const firstById=new Map();
for(const record of records){
  if(!firstById.has(record.id)) firstById.set(record.id,record);
}
const cleaned=[...firstById.values()].sort((a,b)=>a.id-b.id); // keep first per id, numeric sort
process.stdout.write(JSON.stringify(cleaned));
`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', code, 'utf8');

a=require('fs');[b]=a.globSync('/input/*');a.writeFileSync(`/output/${b.slice(7,-3)}.out`,a.readFileSync(b).map(c=>c^((c|32)-97>>>0<26)<<5))

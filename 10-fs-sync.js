//synchronus
const { log } = require('console');
const {readFileSync, writeFileSync}= require('fs');
console.log('start');

const first= readFileSync('./content/first.txt', 'utf8');
const second= readFileSync('./content/second.txt', 'utf8');

writeFileSync('./content/result-sy.txt', `Here is the result : ${first}, ${second}`, 
    {flag :'a'}
);

console.log('done with this task');
log('starting the next one');

/* ALL SITE CONTENT LIVES HERE.
title: 3-5 words.   about: one short sentence (shows on hover).
docs:  ["Button label","normal Google Docs link"]  -> becomes force-copy automatically.
links: ["Button label","video or website link"]    -> opens normally.
pick:  optional instruction such as "Choose ONE story."
required: true turns the card yellow with a REQUIRED label.
No docs and no links = "Coming soon".
*/
const UNITS = {0:"Utah's Geography",1:"The Five Tribes of Utah",2:"Utah's Diverse Peoples",3:"Utah in the Union (ca. 1896–1945)",4:"Utah in the World (ca. 1945–2002)",5:"Utah's Future (ca. 2003–present)"};
const ACTIVITIES = [
{unit:2, std:"2.7", title:"Statehood and Polygamy Hurdle",
 about:"Use historical documents to judge how polygamy delayed statehood.",
 docs:[["Activity packet","https://docs.google.com/document/d/1-fvGZqKDdZSZsu78TD91lIGwXdbXOjP6HcCcCyNRHQc/edit"]], links:[], required:false},
{unit:3, std:"3.1", title:"Utah's Own Constitution",
 about:"Compare features of Utah's constitution and decide what makes it distinctive.",
 docs:[["Activity packet","https://docs.google.com/document/d/16KMZquTUiSxL0PMEBNP-QZhcDvJIGY7Gj9_HPeVpT-8/edit"]], links:[], required:false},
{unit:3, std:"3.2", title:"One Utahn, World Event",
 about:"See how a national or global event touched one Utah life.",
 docs:[["WWI ambulance driver","https://docs.google.com/document/d/1vMuf-gBeNblWJ9cOch12JaR-UO_g0Ex1O-nFATzSMnE/edit"],
       ["Depression in Hooper","https://docs.google.com/document/d/1xlq12UGwefaAi0jXZwr-wcpWk6iISiQGQMJgZ-TBch0/edit"],
       ["Teaching at Topaz","https://docs.google.com/document/d/110Y3V9OifYo_Nz5SnIfzFvMbUyHlqNSSIv032ZPNEHk/edit"]], links:[], pick:"Choose ONE story.", required:false},
{unit:3, std:"3.3", title:"Work, War, Hard Times",
 about:"Trace what changed Utah's economy.",
 docs:[], links:[], required:false},
{unit:3, std:"3.4", title:"Progressive Era Child Labor",
 about:"Explore causes and effects of reform in Utah.",
 docs:[], links:[], required:false},
{unit:4, std:"4.1", title:"Cold War Utah",
 about:"Weigh how the Cold War affected Utah.",
 docs:[], links:[], required:false},
{unit:4, std:"4.2", title:"Who Should Decide This?",
 about:"Argue which level of government should act.",
 docs:[], links:[], required:false},
{unit:4, std:"4.3", title:"Utah's Global Economic Ties",
 about:"Connect Utah communities to the nation and world.",
 docs:[], links:[], required:false},
{unit:4, std:"4.4", title:"Communities Past and Present",
 about:"Use evidence to study a Utah community.",
 docs:[], links:[], required:false},
{unit:4, std:"4.5", title:"Managing Utah's Natural Resources",
 about:"Study past choices and recommend future ones.",
 docs:[], links:[], required:false},
{unit:4, std:"4.6", title:"Tourism, Parks, and Olympics",
 about:"Judge how tourism changed Utah.",
 docs:[], links:[], required:false},
{unit:5, std:"5.1", title:"What Will History Remember?",
 about:"Argue why a recent event matters.",
 docs:[], links:[], required:false},
{unit:5, std:"5.2", title:"Mapping a Current Issue",
 about:"Use maps to propose a solution.",
 docs:[], links:[], required:false},
{unit:5, std:"5.3", title:"Planning Sustainable Utah Growth",
 about:"Use economic data to recommend development.",
 docs:[], links:[], required:false},
{unit:5, std:"5.4", title:"Predicting Utah's Population Future",
 about:"Use population trends to defend a policy.",
 docs:[], links:[], required:false},
{unit:5, std:"5.5", title:"My Utah Policy Proposal",
 about:"Send an evidence-based idea to a government body.",
 docs:[], links:[], required:false}
];

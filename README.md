# HackaMeter
HackaMeter is a HackaTime extension which mainly focuses on extra stats, more info, and optional journaling. This is going to be THE custom HackaTime dashboard.

> **WARNING!** HACKAMETER IS NOT COMPLETE!!!!!
## Features:
- [x] Simple Overview
- [x] Big Goals
- [ ] Leaderboard
- [ ] XP System
- [ ] Daily Quests
- [ ] Friends
- [ ] Friend Leaderboards
- [ ] Native Mobile Apps


## nerd stuff
HackaMeter is truly not a HackaTime extension, but actually is simply a custom dashboard using HackaTime's api to gather information. Information gathering is key to a good dashboard. It uses sveltekit, and nodejs as it's tech stack. A little bit weird one may say, and you'd be right! For the backend, there are two servers, one in Canada, the other one in Finland. The one in Finland is from https://hackclub.app, a great place to host your own servers!


## how to run it locally
No docker required
(partially cuz idk how to use it lol)
### prerequisites
 node.js https://nodejs.org/en/download

### step 1: clone it
```bash
git clone https://github.com/BlxCode/Hackameter.git
```

### step 2: enter the ~~matrix~~ folder
``` bash
cd Hackameter
```

### step 3: install dependancies
``` bash
npm install
```
> ### Important info regarding package.json in ```backend``` folder
> That package.json is **ONLY** intended for use **IF** you are intending to host the backend by itself. If you **DO NOT** own the **OFFICIAL HACKAMETER SERVERS** which is anyone not @blxcode (@blxm) then **PLEASE IGNORE** that package.json.

> ### Important backend files not in source
> Wait! before you continue, there are lots of backend files not in source. Make sure you make them in the ```backend``` folder **BEFORE** you run ```
npm run dev```
The files are:
> - .env
> - tokens.json
> - hkmData.json
>
> #### What do you put in those files???
>
> ##### For .env:
> ``` env
>HACKATIME_SECRET = <YOUR HACKATIME SECRET>
>HACKATIME_UID = <YOUR HACKATIME UID>
>CURRENT_SERVER = NA
>```
>> Why make ```CURRENT_SERVER``` NA?? Because the NA server for the **HackaMeter** is the **MAIN** server. The EU server, meanwhile is only used so that api calls to HackaTime will be faster.
>  ##### For the JSON files:
> Put
>```json
>{}
>```
### step 4: run the classic command:
``` bash
npm run dev
```
### step 5: open your browser and go to
``` 
 http://localhost:5173 
 ```


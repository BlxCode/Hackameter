# HackaMeter
HackaMeter is a HackaTime extension which mainly focuses on extra stats, more info, and optional journaling. This is going to be THE custom HackaTime dashboard.

> **WARNING!** HACKAMETER IS NOT COMPLETE!!!!!
## Features:
- [x] Simple Overview
- [x] Big Goals [issue](https://github.com/BlxCode/Hackameter/issues/1)
- [x] Leaderboard [issue](https://github.com/BlxCode/Hackameter/issues/2)
- [x] XP System [issue](https://github.com/BlxCode/Hackameter/issues/3)
- [ ] Daily Chest [issue](https://github.com/BlxCode/Hackameter/issues/5)
- [ ] Daily Quests [issue](https://github.com/BlxCode/Hackameter/issues/4)
- [ ] Settings Page
- [x] Achievements (Badges)
- [ ] Char customization shop
- [ ] Pets
- [ ] Friends
- [ ] Friend Leaderboards
- [ ] Native Mobile Apps


## nerd stuff
HackaMeter is truly not a HackaTime extension, but actually is simply a custom dashboard using HackaTime's api to gather information. Information gathering is key to a good dashboard. It uses sveltekit, and nodejs as it's tech stack. For the Backend (using nodejs), it's running on my 5 year old chromebook.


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
> - hkmData.json
> #### What do you put in those files???
>
> ##### For .env:
> ``` env
>HACKATIME_SECRET = <YOUR HACKATIME SECRET>
>HACKATIME_UID = <YOUR HACKATIME UID>
>CURRENT_SERVER = NA
>```
>> Why make ```CURRENT_SERVER``` NA?? Because it's complicated.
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
## Contact Info:
***THE ONLY WAY TO CONTACT ME: DM me on slack (@blxm)***

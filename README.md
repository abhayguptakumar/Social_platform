# CircleSpace

CircleSpace ek chhota social media learning project hai. Isme users account bana kar posts share kar sakte hain, doosron ko follow kar sakte hain aur chat kar sakte hain. Frontend plain HTML, CSS aur JavaScript se bana hai; Express sirf `public` folder ko browser tak serve karta hai.

## Kya kar sakte hain

- Account register, login aur logout (email aur password ke saath)
- Profile ka naam aur bio edit karna
- Community feed, Following feed aur My posts dekhna
- Post publish karna, apne post delete karna, doosron ke posts like/unlike karna aur comments likhna
- Users dekhna, unki profile/posts kholna, follow/unfollow karna
- Alag Profile screen mein apne posts, followers aur following dekhna; follower/following counts kholkar names dekhna
- Private chat aur group chat banana (group names automatically `GROUP A` se `GROUP Z` tak assign hote hain), messages bhejna
- Group chat ke Project board mein task add karna, member ko assign karna, due date dena aur status update karna
- Private chats aur apne banaye groups ko checkbox se select karke delete karna
- Light/dark theme badalna
- Meera local helper se app ke baare mein poochna, text ya supported browser voice se baat karna; Quick guide popup se basic instructions dekhna
- Mobile-friendly layout mein app chalana

## Zaroori baat: data kahan save hota hai

Accounts, posts, comments, likes, follows, chats, messages aur group tasks sab browser ke `localStorage` mein rehte hain. Naye account/login par kuch demo profiles, follows aur posts add hote hain. Server par database ya login API nahi hai: `public/script.js` ka `api()` helper `/api/...` routes ko browser mein hi process karta hai. Isliye yeh demo ek hi browser profile aur isi site origin ke andar kaam karta hai; doosre device ya browser ke users se data share nahi hota. Browser storage clear karne se app ka data mit jayega. Password bhi isi local browser storage mein rakha jata hai, isliye asli/private account ke liye is demo ka istemal na karein.

## Chalana

Node.js 22.13 ya usse naya version chahiye. Project folder mein terminal kholkar:

```bash
npm install
npm start
```

Phir browser mein <http://localhost:3001> kholen. Server rokne ke liye terminal mein `Ctrl+C` dabayen. `npm start` asal mein `node index.js` chalata hai. `index.js` port 3001 par Express server shuru karta hai (agar `PORT` environment variable diya ho to us port par), aur `server.js` `public` folder serve karta hai. `index.html` ko seedha double-click karne se app ka local server flow nahi chalega.

## Do accounts se dekhna

1. App chala kar pehla account register karein aur post likhein.
2. Logout karke doosra account register karein.
3. People section mein pehle account ko follow karein; Following feed mein uski post dikhegi.
4. Post like/comment karein, phir Chats mein private chat ya group chat try karein.

Dono accounts isi browser profile ke local data mein bante hain; yeh real multi-user server test nahi hai.

## Project files

| File | Kaam |
| --- | --- |
| `index.js` | Express app ko start karta hai aur port set karta hai. |
| `server.js` | Express configure karke `public` directory ki static files serve karta hai. |
| `public/index.html` | Page ka structure: login/register, feed, profile dialogs, people aur chats. |
| `public/style.css` | Layout, colors, theme aur responsive/mobile styling. |
| `public/script.js` | UI interactions, validation, localStorage data, feeds, profiles aur chats. |
| `public/chatbot/meera.js` | Meera chatbot ke replies, chat UI, emoji/avatar, mic input aur speech output. |
| `package.json` | Project metadata, Node version requirement, dependency aur `npm start` command. |
| `package-lock.json` | Installed npm dependencies ke exact resolved versions. |

## JavaScript ka basic flow

1. `readData()` aur `saveData()` `circlespace-data` key se app data load/save karte hain. Current login `circlespace-user` aur theme `circlespace-theme` mein rehta hai.
2. `api()` browser ke andar route aur action ke mutabik local data update ya return karta hai; yeh network request nahi bhejta.
3. Successful login/register ke baad `openApp()` profile, feed, people aur chats render karwata hai.
4. `changeView()` aur `loadPosts()` feed filter chunte aur posts dikhate hain; `makePost()` post card aur actions banata hai.
5. Chat functions private/group chats aur message list ko local data se render/update karte hain.

## Meera chatbot ka kaam

Meera app ke kone mein diya gaya chhota helper chatbot hai. Uska launcher kholkar message type kar sakte hain. Woh kuch pehchane hue shabdon ke aadhar par tayyar jawab deti hai: `feed`/`post` par feed ka hint, `chat`/`group` par chats kholne ka tareeqa, aur `help` par basic madad. `hi`/`hello` jaise greeting aur `happy`/`sad` jaise mood words par bhi simple friendly response milta hai. Baaki messages par woh general fallback jawab deti hai.

Meera AI service ya internet se connected nahi hai. Jawab `public/chatbot/meera.js` ke `meeraReply()` function mein likhe fixed rules se bante hain, isliye woh har sawaal samajh nahi sakti aur expert advice nahi deti. Uski chat baatein `localStorage` mein save nahi hoti; page reload par chat history reset ho jaati hai. `index.html` pehle `script.js`, phir `/chatbot/meera.js` load karta hai; `server.js` is folder ko `/chatbot` path par serve karta hai.

Naye account ke first login par Quick guide khulta hai. Side menu se ise baad mein dobara khol sakte hain. Meera bhi Profile, chat delete aur Project board ke basic steps bata sakti hai.

- **Voice on/off:** Voice on karne par browser ka text-to-speech feature Meera ka jawab padhta hai. Code English voice list mein female-sounding naam wali voice ko pehle dhoondhta hai, phir Indian English ya doosri English voice leta hai. Available voice browser/device par depend karti hai, isliye female voice har system par guarantee nahi ki ja sakti.
- **Microphone:** Mic button browser speech recognition se boli hui baat text mein badal kar bhejta hai. Yeh feature sirf supported browsers mein chalega aur mic permission maang sakta hai.
- **Emoji/avatar:** Launcher ka emoji aur Meera ke face expression thodi der baad badalte hain; yeh visual effect hai.
## Project ki seema

Yeh practice/demo app hai, production social network nahi. Isme backend database, server-side authentication, password hashing, cross-device sync ya real-time messaging nahi hai. Data sirf local browser storage mein hai.


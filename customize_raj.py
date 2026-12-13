from pathlib import Path
import shutil

html = Path("index.html")
js = Path("script.js")

for f in [html, js]:
    shutil.copy2(f, str(f) + ".backup")

h = html.read_text()
j = js.read_text()

replacements = {
    "<title>A Birthday Surprise 🎂</title>":
    "<title>Happy Birthday Rajhnish! 🎂</title>",

    "A little birthday surprise made with friendship and love.":
    "A special birthday surprise for Rajhnish Sharma, lovingly called Raj.",

    "A LITTLE SURPRISE":
    "A SURPRISE FOR RAJ",

    "Some special things are meant to be unlocked.<br>Enter the birthday to discover yours.":
    "Hey Raj! Something special is waiting for you.<br>Enter your birthday to unlock your surprise.",

    "TODAY IS ALL ABOUT YOU":
    "TODAY IS ALL ABOUT RAJ",

    "HAPPY<br><span>BIRTHDAY</span><br>TO YOU! 🎂":
    "HAPPY<br><span>BIRTHDAY RAJ</span><br>TO YOU! 🎂",

    "Add your 4–5 photos":
    "Add more photos with Raj",

    "Choose up to 5 photos from your phone. They stay in this browser and are not uploaded anywhere.":
    "Add up to 5 of your favourite memories. Photos stay in this browser.",

    "Kuch yaadein, jo hamesha special rahengi... ❤️":
    "Raj, teri yaadein hamesha special rahengi... ❤️",

    "Photos toh sirf 4–5 hain, lekin memories hazaaron hain! ❤️":
    "Ek photo ho ya hazaar, dosti ki memories hamesha special hain! ❤️",

    "A small surprise from your class friend.":
    "A special surprise made with friendship, just for Raj.",

    "Made with friendship, just for you. ♥":
    "Made with friendship, just for you Raj. ♥"
}

for old, new in replacements.items():
    if old in h:
        h = h.replace(old, new)
        print("HTML UPDATED:", old[:55])
    else:
        print("HTML NOT FOUND:", old[:55])

old_date = 'birthday: "2005-01-10"'
new_date = 'birthday: "2010-12-13"'

if old_date in j:
    j = j.replace(old_date, new_date)
    print("BIRTHDAY UPDATED: 13 December 2010")
else:
    print("WARNING: Original birthday setting not found")

html.write_text(h)
js.write_text(j)

print("\nMODULE 1: RAJ PERSONALIZATION COMPLETE")

# Boykisserify-Youtube
A browser extension that makes funny gay furry boykisser appear on YouTube thumbnails :3
---
Boykisserify aims to introduce boykisser to every thumbnail!
basically I randomly came across a short of SCHLATT reacting to a reveal of the YouTube Jambofy extension which added Jambo to every thumbnail, and I got inspired and wanted to make it boykisser.
this is also just for me to learn how to make an extension :p 
---
how to use - so far its not published on any website, so that means you have to do it yourself. Download the source code as a zip, unpack it, go to about:debugging#/runtime/this-firefox, press Load Temporary Addon, find the manifest.json file in the code and double click it. if it doesn't work, that means firefox doesn't have permission to add it - instead move the source code files to the mozilla extensions directory - for example /home/.var/app/org.mozilla.firefox/data/Boykisserify and then reselect the manifest.json. this should work, if it doesn't then idk lmao.

checklist
- make the actual extension
- Done - work out how to modify yt thumbnails
- Done - work out how to put an image on the thumbnail using CSS
- Done - make sure it works, and also make sure it does it for thumbnails generated after initial page load
- make the popup for the extension
- make sure everything works and there are no bugs
- publish to Firefox add-ons store (primary audience because of the Linux foss tech nerd femboys out there :3)
- port to chrome
---
anyone can use this when it is done to make their own extensions that do the same thing - add random images from a selection of images and make them appear on YouTube thumbnails. for example you may want to do it with something you like!!!
---
# change the images
It is planned for each image file to be named image1.png, image2.png etc. so that you can just replace the files in the assets folder without having to also change the code. if you're going to do that, remember to make sure each image has a transparent background and is preferably a PNG or webp. I may also introduce animated stuff like gifs as well!
---
disclaimer - AI was used to help me learn how to make an extension and to debug.  in this project it is planned for almost **_no_** code to be AI generated. 

/* console.log("boykisserify is running :3")
const thumbnails = document.querySelectorAll("yt-thumbnail-view-model");
console.log(thumbnails.length)
 Leaving this here in case i want to use it sometime
 for (const thumbnail of thumbnails) {
    console.log(thumbnail.src)
    console.log(thumbnail.width, thumbnail.height)
} */
// process thumbnail function [creation]
function processThumbnail(thumbnail) {
    if (processedThumbnails.has(thumbnail)) {
        return;
    }

    const thumbContainer = thumbnail.querySelector(".ytThumbnailViewModelImage");

    const overlay = document.createElement("img");

    overlay.style.position = "absolute";
    overlay.style.bottom = "5px";
    overlay.style.right = "5px";
    overlay.style.width = "30%";
    overlay.style.height = "auto";
    overlay.style.zIndex = "10";
    overlay.style.pointerEvents = "none";
    overlay.src = browser.runtime.getURL("assets/thumbnail/image1.png");

    overlay.onload = () => {
        console.log("image1 loaded :3", overlay.naturalWidth, overlay.naturalHeight);
    };

    overlay.onerror = () => {
        console.log("OH NO!!!! THE IMAGE DIDNT LOAD????");
    };

    thumbContainer.appendChild(overlay);
    processedThumbnails.add(thumbnail);

    console.log("processing thumbnaily...!", thumbnail);
}




// observer to watch for page updates [e.g scrolling, loading thumbnails]
const processedThumbnails = new WeakSet();
const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {

            if (node.nodeType === 1) {

                if (node.matches("yt-thumbnail-view-model")) {
                    console.log("Found a thumbnail!", node);
                    processThumbnail(node);
                }

                const thumbnails = node.querySelectorAll("yt-thumbnail-view-model");

                for (const thumbnail of thumbnails) {
                    console.log("Found a thumbnail!", thumbnail);
                    processThumbnail(thumbnail);
                }
            }
        }
    }
});


observer.observe(document.body, {
    childList: true,
    subtree: true
});

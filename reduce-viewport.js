javascript:(function(){
  const imageContainer=document.getElementById("imageContainer");
  if(!imageContainer)return;

  const keep=new Set();
  imageContainer.querySelectorAll("*").forEach(el=>keep.add(el));
  keep.add(imageContainer);

  let parent=imageContainer.parentElement;
  let topParent=imageContainer;

  while(parent&&parent!==document.body){
    keep.add(parent);
    topParent=parent;
    parent=parent.parentElement;
  }

  keep.add(document.body);

  document.querySelectorAll("body *").forEach(el=>{
    if(!keep.has(el)) el.remove();
  });

  topParent.style.position="absolute";
  topParent.style.top="0";
  topParent.style.left="0";

  document.body.style.transform="scale(0.001)";
  document.body.style.transformOrigin="top left";
})();
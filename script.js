
function handleSubmit(e){
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  alert("تم استلام طلبك ✅\nسنعود إليك بعرض أسعار قريباً.");
  return false;
}

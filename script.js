<script>
// Same logic as the Java isPalindrome method
function isPalindrome(text){
  const a=text.toLowerCase().replace(/[^a-z0-9]/g,"");
  let left=0,right=a.length-1;
  while(left<right){
    if(a.charAt(left)!==a.charAt(right))return false;
    left++;right--;
  }
  return true;
}
const $=id=>document.getElementById(id);
function check(){
  const input=$("in").value;
  const res=$("result");
  res.className="";res.textContent="";
  if(input.trim()===""){res.textContent="Please type something first.";return}
  if(input.trim().toLowerCase()==="quit"){res.textContent="Goodbye!";$("in").value="";return}
  const yes=isPalindrome(input);
  res.className=yes?"yes":"no";
  const tag=document.createElement("span");tag.className="tag";
  tag.textContent=yes?"Yes. ":"No. ";
  res.append(tag,document.createTextNode("“"+input+"” is "+(yes?"a palindrome":"not a palindrome")));
  const clean=document.createElement("div");clean.className="clean";
  clean.textContent="Checked as: "+(input.toLowerCase().replace(/[^a-z0-9]/g,"")||"(nothing)");
  res.append(clean);
  const li=document.createElement("li");
  const w=document.createElement("span");w.textContent=input;
  const r=document.createElement("span");r.className=yes?"ok":"nope";r.textContent=yes?"Palindrome":"Not a palindrome";
  li.append(w,r);$("hist").prepend(li);
  $("in").value="";$("in").focus();
}
$("go").onclick=check;
$("in").addEventListener("keydown",e=>{if(e.key==="Enter")check()});
</script>

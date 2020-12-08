//cookie functions 
function setCookie(cname, cvalue) {
  var d = new Date();
  d.setTime(d.getTime() + 3153600000000); //~100 years later
  var expires = "expires="+ d.toUTCString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}
function getCookie(cname) {
  var name = cname + "=";
  var decodedCookie = decodeURIComponent(document.cookie);
  var ca = decodedCookie.split(';');
  for(var i = 0; i <ca.length; i++) {
    var c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}

function loadedInit()
{
	let theme;
	theme = getCookie('cssTheme');
	if (theme == '') //default dark theme
	{
		theme = 'dark';
		setCookie('cssTheme', 'dark')
	};

	var head = document.getElementsByTagName('HEAD')[0];  
	var link = document.createElement('link'); 
	link.rel = 'stylesheet';  
	link.type = 'text/css'; 
	link.href = '/assets/styles/' + theme + '.css';
	head.appendChild(link);  
}

function sleep(ms) //sleep function
{
  return new Promise(resolve => setTimeout(resolve, ms));
}

//execute
loadedInit();
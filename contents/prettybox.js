window.document.onkeydown = function (e)
{
	if (!e){
		e = event;
	}
	if (e.keyCode == 27){
		lightbox_close();
	}
}
function lightbox_open(light, fade){
	document.getElementById(light).style.display='block';
	document.getElementById(fade).style.display='block';
}
function lightbox_close(){
	var list = document.getElementsByClassName('light');
	for (var i = 0; i < list.length; i++)
		list[i].style.display='none';
	list = document.getElementsByClassName('fade');
	for (var i = 0; i < list.length; i++)
		list[i].style.display='none';
}


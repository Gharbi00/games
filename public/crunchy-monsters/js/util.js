// inject required js file
function addJS(path) {
    var js = document.createElement('script');
    js.src = path;
    document.head.appendChild(js);
}

// remove objects from a group and kill them
function removeFromGroup (objects, group) {
	for (var i = 0; i < objects.length; i++) {
		group.remove(objects[i]);
		objects[i].kill();
	}
}